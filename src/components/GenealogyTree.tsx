import React, { useState, useRef, useEffect, useMemo } from 'react';
import { GenealogyData, Individual, Family } from '../types';
import { Plus, Minus, RotateCcw, Heart, Calendar, MapPin, Target, Baby, ArrowLeft, ArrowRight, Sparkle } from 'lucide-react';
import { formatGedcomDate } from '../utils';

interface GenealogyTreeProps {
  data: GenealogyData;
  focusId: string;
  onSelectIndividual: (id: string) => void;
  selectedIndividualId: string | null;
  onSetPivot: (id: string) => void;
}

interface LayoutNode {
  id: string;
  x: number;
  y: number;
  gen: number;
  type: 'ancestor' | 'descendant' | 'focus' | 'spouse';
  label?: string;
  sex?: 'M' | 'F' | 'U';
  focusParentId?: string;
}

export default function GenealogyTree({
  data,
  focusId,
  onSelectIndividual,
  selectedIndividualId,
  onSetPivot,
}: GenealogyTreeProps) {
  const { individuals, families } = data;

  // Zoom & Pan state
  const [scale, setScale] = useState(0.72);
  const [scrollX, setScrollX] = useState(120);
  const [scrollY, setScrollY] = useState(40);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const prevFocusIdRef = useRef<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Constants for card & layout
  const colWidth = 395;
  const startX = 60;
  const cardWidth = 240;
  const cardHeight = 94;

  // 1. DYNAMIC RECURSIVE LAYOUT ENGINE FOR UNLIMITED GENEALOGY DEPTH
  const treeLayout = useMemo(() => {
    const layoutNodes: Record<string, LayoutNode> = {};

    const connectionLines: Array<{
      id: string;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      type: 'ancestor' | 'descendant' | 'union' | 'children-bracket';
      family?: Family | null;
    }> = [];

    const centerY = 502.5;
    // Column 1 is Focus
    const focusX = startX + 1 * colWidth;
    const focusY = centerY;

    // A. POSITION FOCUS & SPOUSE
    layoutNodes[focusId] = {
      id: focusId,
      x: focusX,
      y: focusY,
      gen: 0,
      type: 'focus',
    };

    const focusIndividual = individuals[focusId];
    const focusSpouses: Array<{
      spouseId: string;
      spouse: Individual;
      family: Family;
      children: string[];
      spouseY: number;
      unionY: number;
      minY: number;
      maxY: number;
    }> = [];

    if (focusIndividual) {
      focusIndividual.familiesAsSpouse.forEach((famId, fIndex) => {
        const fam = families[famId];
        if (!fam) return;
        const sId = fam.husbandId === focusId ? fam.wifeId : fam.husbandId;
        const spouseInd = sId ? individuals[sId] : null;
        if (spouseInd) {
          const children = fam.children.filter((cid) => individuals[cid]);
          const numChildren = children.length;

          let spouseY = 0;
          let unionY = 0;
          let minY = 0;
          let maxY = 0;

          const spacing = 110;
          const totalSpanHeight = numChildren > 0 ? (numChildren - 1) * spacing : 0;
          const groupHalfHeight = (numChildren > 0 ? totalSpanHeight / 2 : 0) + cardHeight / 2;

          if (fIndex === 0) {
            spouseY = focusY + 170;
            unionY = spouseY + cardHeight / 2;
            minY = unionY - groupHalfHeight;
            maxY = unionY + groupHalfHeight;
          } else {
            const prev = focusSpouses[fIndex - 1];
            const groupGap = 40; // spacing between consecutive spouse groups

            unionY = Math.max(
              prev.maxY + groupGap + groupHalfHeight,
              prev.spouseY + cardHeight + 50 + cardHeight / 2
            );

            spouseY = unionY - cardHeight / 2;
            minY = unionY - groupHalfHeight;
            maxY = unionY + groupHalfHeight;
          }

          focusSpouses.push({
            spouseId: sId,
            spouse: spouseInd,
            family: fam,
            children,
            spouseY,
            unionY,
            minY,
            maxY,
          });
        }
      });
    }

    // Layout the spouses
    focusSpouses.forEach((fs) => {
      layoutNodes[fs.spouseId] = {
        id: fs.spouseId,
        x: focusX,
        y: fs.spouseY,
        gen: 0,
        type: 'spouse',
      };
    });

    // Draw spousal union lines inside the clean left gap
    const trunkX = focusX - 77.5;
    if (focusSpouses.length > 0) {
      const lastSpouse = focusSpouses[focusSpouses.length - 1];
      // Continuous vertical connection line running from father to the last spouse
      connectionLines.push({
        id: `focus-marriage-trunk`,
        x1: trunkX,
        y1: focusY + cardHeight / 2,
        x2: trunkX,
        y2: lastSpouse.spouseY + cardHeight / 2,
        type: 'ancestor',
      });
    }

    focusSpouses.forEach((fs, fIndex) => {
      const trunkX = focusX - 77.5;

      // Zero-length union line to center the marriage badge exactly at the level of the spouse card
      connectionLines.push({
        id: `focus-marriage-connection-${fs.family.id}`,
        x1: trunkX,
        y1: fs.spouseY + cardHeight / 2,
        x2: trunkX,
        y2: fs.spouseY + cardHeight / 2,
        type: 'union',
        family: fs.family,
      });

      if (fIndex === 0) {
        // Horizontal connection from Focus left edge to vertical line (only needed once for the husband trunk)
        connectionLines.push({
          id: `focus-marriage-hook-${fs.family.id}`,
          x1: focusX,
          y1: focusY + cardHeight / 2,
          x2: trunkX,
          y2: focusY + cardHeight / 2,
          type: 'ancestor',
        });
      }

      // Horizontal connection from Spouse left edge to vertical line
      connectionLines.push({
        id: `spouse-marriage-hook-${fs.family.id}`,
        x1: focusX,
        y1: fs.spouseY + cardHeight / 2,
        x2: trunkX,
        y2: fs.spouseY + cardHeight / 2,
        type: 'ancestor',
      });
    });

    const spouse = focusSpouses.length > 0 ? focusSpouses[0].spouse : null;

    // B. RECURSIVELY POSITION ANCESTORS: up to 3 generations of ancestors relative to focus (G1 = parents, G2 = grandparents, G3 = great-grandparents)
    function layoutAncestor(indId: string, x: number, y: number, g: number, focusParentId: string) {
      if (!indId) return;

      layoutNodes[indId] = {
        id: indId,
        x,
        y,
        gen: g,
        type: 'ancestor',
        focusParentId,
      };

      const ind = individuals[indId];
      if (!ind) return;

      const fId = ind.fatherId && individuals[ind.fatherId] ? ind.fatherId : null;
      const mId = ind.motherId && individuals[ind.motherId] ? ind.motherId : null;

      // Only go up to generation 3 of ancestors (Great-grandparents)
      if (g < 3 && (fId || mId)) {
        const nextG = g + 1;
        const levelSpacing = g === 1 ? 110 : 55; // Tiered vertical distance to prevent overlapping at density

        const fx = x + colWidth;
        const fy = y - levelSpacing;

        const mx = x + colWidth;
        const my = y + levelSpacing;

        // Father Line
        if (fId) {
          layoutAncestor(fId, fx, fy, nextG, focusParentId);
          connectionLines.push({
            id: `line-${indId}-to-father`,
            x1: fx,
            y1: fy + cardHeight / 2,
            x2: x + cardWidth,
            y2: y + cardHeight / 2,
            type: 'ancestor',
          });
        } else {
          // Placeholder father
          const pId = `missing-father-of-${indId}`;
          layoutNodes[pId] = {
            id: pId,
            x: fx,
            y: fy,
            gen: nextG,
            type: 'ancestor',
            label: 'Père',
            sex: 'M',
            focusParentId,
          };
          connectionLines.push({
            id: `line-${indId}-to-father-placeholder`,
            x1: fx,
            y1: fy + cardHeight / 2,
            x2: x + cardWidth,
            y2: y + cardHeight / 2,
            type: 'ancestor',
          });
        }

        // Mother Line
        if (mId) {
          layoutAncestor(mId, mx, my, nextG, focusParentId);
          connectionLines.push({
            id: `line-${indId}-to-mother`,
            x1: mx,
            y1: my + cardHeight / 2,
            x2: x + cardWidth,
            y2: y + cardHeight / 2,
            type: 'ancestor',
          });
        } else {
          // Placeholder mother
          const pId = `missing-mother-of-${indId}`;
          layoutNodes[pId] = {
            id: pId,
            x: mx,
            y: my,
            gen: nextG,
            type: 'ancestor',
            label: 'Mère',
            sex: 'F',
            focusParentId,
          };
          connectionLines.push({
            id: `line-${indId}-to-mother-placeholder`,
            x1: mx,
            y1: my + cardHeight / 2,
            x2: x + cardWidth,
            y2: y + cardHeight / 2,
            type: 'ancestor',
          });
        }

        // Parents union wedding heart tag between father and mother
        const parentFamId = ind.familyAsChild;
        const parentFam = parentFamId ? families[parentFamId] : null;
        const unionY = (fy + my) / 2 + cardHeight / 2;
        const unionX = fx - 77.5; // Midpoint of the horizontal gap between generations
        connectionLines.push({
          id: `union-${indId}`,
          x1: unionX,
          y1: unionY,
          x2: unionX,
          y2: unionY,
          type: 'union',
          family: parentFam,
        });
      }
    }

    // Initialize ancestor branches for focus
    const focusFatherId = focusIndividual?.fatherId && individuals[focusIndividual.fatherId] ? focusIndividual.fatherId : null;
    const focusMotherId = focusIndividual?.motherId && individuals[focusIndividual.motherId] ? focusIndividual.motherId : null;

    const fy0 = focusY - 220; // Expanded spacing so grandparents and great-grandparents breathe
    const my0 = focusY + 220;

    // Father of Focus
    if (focusFatherId) {
      layoutAncestor(focusFatherId, focusX + colWidth, fy0, 1, focusFatherId);
      connectionLines.push({
        id: `focus-to-father`,
        x1: focusX + colWidth,
        y1: fy0 + cardHeight / 2,
        x2: focusX + cardWidth,
        y2: focusY + cardHeight / 2,
        type: 'ancestor',
      });
    } else if (focusIndividual) {
      const pId = `missing-father-of-focus`;
      layoutNodes[pId] = {
        id: pId,
        x: focusX + colWidth,
        y: fy0,
        gen: 1,
        type: 'ancestor',
        label: 'Père',
        sex: 'M',
      };
      connectionLines.push({
        id: `focus-to-father-placeholder`,
        x1: focusX + colWidth,
        y1: fy0 + cardHeight / 2,
        x2: focusX + cardWidth,
        y2: focusY + cardHeight / 2,
        type: 'ancestor',
      });
    }

    // Mother of Focus
    if (focusMotherId) {
      layoutAncestor(focusMotherId, focusX + colWidth, my0, 1, focusMotherId);
      connectionLines.push({
        id: `focus-to-mother`,
        x1: focusX + colWidth,
        y1: my0 + cardHeight / 2,
        x2: focusX + cardWidth,
        y2: focusY + cardHeight / 2,
        type: 'ancestor',
      });
    } else if (focusIndividual) {
      const pId = `missing-mother-of-focus`;
      layoutNodes[pId] = {
        id: pId,
        x: focusX + colWidth,
        y: my0,
        gen: 1,
        type: 'ancestor',
        label: 'Mère',
        sex: 'F',
      };
      connectionLines.push({
        id: `focus-to-mother-placeholder`,
        x1: focusX + colWidth,
        y1: my0 + cardHeight / 2,
        x2: focusX + cardWidth,
        y2: focusY + cardHeight / 2,
        type: 'ancestor',
      });
    }

    // Parents' union indicator for focus
    if (focusIndividual) {
      const parentFamId = focusIndividual.familyAsChild;
      const parentFam = parentFamId ? families[parentFamId] : null;
      const unionY = (fy0 + my0) / 2 + cardHeight / 2;
      const unionX = focusX + colWidth - 77.5; // Midpoint of horizontal gap for focus parents
      connectionLines.push({
        id: `union-focus`,
        x1: unionX,
        y1: unionY,
        x2: unionX,
        y2: unionY,
        type: 'union',
        family: parentFam,
      });
    }

    // C. POSITION DESCENDANTS (Children only - rendering to the left at column g = -1)
    if (focusIndividual) {
      focusSpouses.forEach((fs) => {
        const numChildren = fs.children.length;
        if (numChildren > 0) {
          const cx = focusX - colWidth;
          const spacing = 110;
          const totalSpanHeight = (numChildren - 1) * spacing;
          
          // Center the children list around this family's unionY midpoint
          const startY = fs.unionY - totalSpanHeight / 2 - cardHeight / 2;

          fs.children.forEach((cid, index) => {
            const cy = startY + index * spacing;
            
            layoutNodes[cid] = {
              id: cid,
              x: cx,
              y: cy,
              gen: -1,
              type: 'descendant',
            };

            // Horizontal line branch to children vertical trunk
            const trunkX = focusX - 115;
            connectionLines.push({
              id: `line-focus-to-child-${cid}`,
              x1: cx + cardWidth,
              y1: cy + cardHeight / 2,
              x2: trunkX,
              y2: cy + cardHeight / 2,
              type: 'descendant',
            });
          });

          // Main bracket vertical line for children
          const minY = startY + cardHeight / 2;
          const maxY = startY + (numChildren - 1) * spacing + cardHeight / 2;
          const trunkX = focusX - 115;

          connectionLines.push({
            id: `bracket-trunk-focus-${fs.family.id}`,
            x1: trunkX,
            y1: minY,
            x2: trunkX,
            y2: maxY,
            type: 'children-bracket',
          });

          // Connection from focus couple / pivot vertical connector line to children trunk
          connectionLines.push({
            id: `focus-to-main-descendants-trunk-${fs.family.id}`,
            x1: focusX - 77.5,
            y1: fs.unionY,
            x2: trunkX,
            y2: fs.unionY,
            type: 'descendant',
          });
        }
      });
    }

    return { layoutNodes, connectionLines };
  }, [focusId, individuals, families]);

  const { layoutNodes, connectionLines } = treeLayout;
  const nodesList = useMemo(() => Object.values(layoutNodes) as LayoutNode[], [layoutNodes]);

  const minDescendantGen = useMemo(() => {
    let minG = 0;
    nodesList.forEach((node) => {
      if (node.type === 'descendant' && node.gen < minG) {
        minG = node.gen;
      }
    });
    return minG;
  }, [nodesList]);

  const maxAncestorGen = useMemo(() => {
    let maxG = 0;
    nodesList.forEach((node) => {
      if (node.type === 'ancestor' && node.gen > maxG) {
        maxG = node.gen;
      }
    });
    return maxG;
  }, [nodesList]);

  // Zoom and Pan Handlers (Mouse Dragging support)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('.interactive-tree-elem')) return;

    setIsDragging(true);
    setDragStart({ x: e.clientX - scrollX, y: e.clientY - scrollY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setScrollX(e.clientX - dragStart.x);
    setScrollY(e.clientY - dragStart.y);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Wheel Zoom supporting standard trackpads
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const svgX = (mouseX - scrollX) / scale;
      const svgY = (mouseY - scrollY) / scale;

      const zoomFactor = e.deltaY < 0 ? 1.08 : 0.92;
      const nextScale = Math.min(Math.max(scale * zoomFactor, 0.25), 2.5);

      const nextScrollX = mouseX - svgX * nextScale;
      const nextScrollY = mouseY - svgY * nextScale;

      setScale(nextScale);
      setScrollX(nextScrollX);
      setScrollY(nextScrollY);
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, [scale, scrollX, scrollY]);

  const handleZoom = (factor: number) => {
    setScale((prevScale) => {
      const newScale = Math.max(0.25, Math.min(prevScale * factor, 2.5));
      if (newScale === prevScale) return prevScale;

      const w = dimensions.width || (containerRef.current ? containerRef.current.getBoundingClientRect().width : 0) || window.innerWidth;
      const h = dimensions.height || (containerRef.current ? containerRef.current.getBoundingClientRect().height : 0) || window.innerHeight;

      const centerX = w / 2;
      const centerY = h / 2;

      setScrollX((prevX) => centerX - ((centerX - prevX) / prevScale) * newScale);
      setScrollY((prevY) => centerY - ((centerY - prevY) / prevScale) * newScale);

      return newScale;
    });
  };

  const zoomIn = () => handleZoom(1.15);
  const zoomOut = () => handleZoom(0.85);

  const resetZoom = () => {
    setScale(0.72);
    const w = dimensions.width || (containerRef.current ? containerRef.current.getBoundingClientRect().width : 0) || window.innerWidth;
    const h = dimensions.height || (containerRef.current ? containerRef.current.getBoundingClientRect().height : 0) || window.innerHeight;

    // Perfectly center the focus node horizontally
    const targetScrollX = w / 2 - (startX + colWidth + cardWidth / 2) * 0.72;
    setScrollX(targetScrollX);

    // Centered vertically around focus node
    const targetScrollY = h / 2 - (502.5 + cardHeight / 2) * 0.72;
    setScrollY(targetScrollY);
  };

  // Resize Observer to handle accurate layout measurements
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });

    observer.observe(container);
    return () => {
      observer.disconnect();
    };
  }, []);

  // Auto recadrer whenever pivot node changes or when physical canvas becomes ready for the first time
  useEffect(() => {
    const focusChanged = prevFocusIdRef.current !== focusId;
    const firstLayoutReady = dimensions.width > 0 && prevFocusIdRef.current === null;
    
    if (dimensions.width > 0 && (focusChanged || firstLayoutReady)) {
      resetZoom();
      prevFocusIdRef.current = focusId;
    }
  }, [focusId, dimensions.width]);

  return (
    <div className="flex-1 relative bg-dark-bg flex flex-col overflow-hidden font-serif animate-in fade-in" id="genealogy-tree-container">
      {/* Zoom / Pan Navigation Float Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-row items-center space-x-2 bg-dark-panel/90 backdrop-blur-md p-1.5 rounded-md border border-dark-border shadow-2xl animate-in fade-in duration-300" id="tree-toolbar">
        <button
          onClick={zoomIn}
          className="p-1.5 hover:bg-dark-card rounded text-gold hover:text-white transition-colors cursor-pointer flex items-center justify-center"
          title="Zoomer (+)"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          onClick={zoomOut}
          className="p-1.5 hover:bg-dark-card rounded text-gold hover:text-white transition-colors cursor-pointer flex items-center justify-center"
          title="Dézoomer (-)"
        >
          <Minus className="h-4 w-4" />
        </button>
        <div className="h-4 w-[1px] bg-dark-border" />
        <div className="text-[10px] text-gold/80 font-bold font-mono px-1">
          {Math.round(scale * 100)}%
        </div>
      </div>

      {/* Main Drag Canvas Sandbox */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className={`flex-1 w-full h-full select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        id="interactive-canvas"
      >
        <svg width="100%" height="100%" className="absolute inset-0" id="tree-svg-canvas">
          {/* Subtle Grid Pattern linked to the current theme */}
          <defs>
            <pattern id="dot-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="var(--theme-accent)" opacity="0.1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dot-grid)" />

          {/* Scaled & Translated View Box viewport */}
          <g transform={`translate(${scrollX}, ${scrollY}) scale(${scale})`}>
            {/* 1. RENDER ALL LINES FIRST (Physical connections paths) */}
            {connectionLines.map((line) => (
              <path
                key={line.id}
                id={line.id}
                d={`M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}`}
                fill="none"
                stroke={line.type === 'children-bracket' ? 'var(--theme-accent)' : 'var(--theme-border)'}
                strokeWidth="1.8"
              />
            ))}

            {/* 2. RENDER WEDDING HEART BADGES ON TOP OF ALL LINES AND BRACKETS */}
            {connectionLines.map((line) => {
              if (line.type !== 'union') return null;
              return (
                <foreignObject
                  key={`badge-${line.id}`}
                  x={(line.x1 + line.x2) / 2 - 120}
                  y={(line.y1 + line.y2) / 2 - 21}
                  width={240}
                  height={42}
                  className="overflow-visible pointer-events-none"
                >
                  <div
                    xmlns="http://www.w3.org/1999/xhtml"
                    className="w-full h-full flex justify-center items-center"
                    style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}
                  >
                    <div className="flex items-center space-x-1.5 bg-dark-panel border border-gold/45 rounded-full py-1 px-3 shadow-xl text-[10.5px] w-max whitespace-nowrap font-sans font-semibold">
                      <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 shrink-0" />
                      {line.family?.marriageDate ? (
                        <div className="flex flex-col text-[8.5px] leading-tight text-muted-text max-w-[130px]">
                          {/* Complete marriage date displayed and formatted */}
                          <span className="font-bold text-gray-200">{formatGedcomDate(line.family.marriageDate)}</span>
                          {line.family.marriagePlace && (
                            <span className="truncate max-w-[110px] text-dim-text" title={line.family.marriagePlace}>
                              {line.family.marriagePlace.split(',')[0]}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-dim-text text-[9.5px] italic font-normal">date inconnue</span>
                      )}
                    </div>
                  </div>
                </foreignObject>
              );
            })}

            {/* 2. RENDER CARDS AND PLACEHOLDERS (Recursive limitless flow) */}
            {nodesList.map((node) => {
              const personalId = node.id;
              const { x, y } = node;

              // Render empty ancestor placeholders
              if (node.label) {
                return (
                  <g key={personalId}>
                    <rect
                      x={x}
                      y={y}
                      width={cardWidth}
                      height={cardHeight}
                      rx={6}
                      fill="var(--theme-subcard)"
                      stroke="var(--theme-border)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={x + cardWidth / 2}
                      y={y + cardHeight / 2}
                      textAnchor="middle"
                      alignmentBaseline="middle"
                      fill="var(--theme-dim)"
                      className="font-sans font-medium text-[10px] uppercase tracking-[0.2em]"
                    >
                      {node.label} {node.sex === 'M' ? '♂' : '♀'}
                    </text>
                  </g>
                );
              }

              const ind = individuals[personalId];
              if (!ind) return null;

              const isSelected = selectedIndividualId === personalId;
              const isFocusNode = node.type === 'focus';
              const isDescendantNode = node.type === 'descendant';

              const bDate = formatGedcomDate(ind.birthDate);
              const dDate = formatGedcomDate(ind.deathDate);

              const hasDescendants = ind.familiesAsSpouse.some((famId) => {
                const fam = families[famId];
                return fam && fam.children && fam.children.length > 0;
              });

              const hasAncestors = !!(
                (ind.fatherId && individuals[ind.fatherId]) ||
                (ind.motherId && individuals[ind.motherId])
              );

              return (
                <g key={personalId} id={`card-g-${personalId}`}>
                  <foreignObject x={x} y={y} width={cardWidth} height={cardHeight} className="overflow-visible">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        // Selecting centers automatically and highlights inside bottom detailed modal!
                        onSelectIndividual(personalId);
                      }}
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        onSetPivot(personalId);
                      }}
                      className={`relative w-full h-full flex flex-col justify-between p-3 rounded border border-l-4 shadow-xl select-none transition-all duration-150 cursor-pointer text-sans text-left interactive-tree-elem ${
                        isSelected
                          ? 'bg-dark-card border-gold border-l-gold scale-102 ring-1 ring-gold/40 shadow-2xl'
                          : ind.sex === 'M'
                          ? 'bg-dark-subcard hover:bg-dark-card border-dark-border border-l-sky-500 hover:border-gold/30'
                          : ind.sex === 'F'
                          ? 'bg-dark-subcard hover:bg-dark-card border-dark-border border-l-rose-500 hover:border-gold/30'
                          : 'bg-dark-subcard hover:bg-dark-card border-dark-border border-l-zinc-500 hover:border-gold/30'
                      }`}
                    >
                      {/* Left navigation arrow for far-left descendants */}
                      {node.type === 'descendant' && node.gen === minDescendantGen && hasDescendants && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSetPivot(personalId);
                          }}
                          className="absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 bg-gold hover:bg-amber-400 text-dark-bg border border-gold rounded-full flex items-center justify-center cursor-pointer shadow-[0_4px_12px_rgba(194,163,120,0.5)] hover:scale-115 active:scale-95 transition-all duration-150 z-30 group"
                          title="Déplacer l'arbre d'une génération vers ce descendant direct"
                        >
                          <ArrowLeft className="h-4 w-4 stroke-[2.5]" />
                        </button>
                      )}

                      {/* Right navigation arrow for ancestors */}
                      {node.type === 'ancestor' && node.gen === maxAncestorGen && hasAncestors && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (node.focusParentId) {
                              onSetPivot(node.focusParentId);
                            } else {
                              onSetPivot(personalId);
                            }
                          }}
                          className="absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 bg-gold hover:bg-amber-400 text-dark-bg border border-gold rounded-full flex items-center justify-center cursor-pointer shadow-[0_4px_12px_rgba(194,163,120,0.5)] hover:scale-115 active:scale-95 transition-all duration-150 z-30 group"
                          title="Déplacer l'arbre d'une génération vers cet ancêtre direct"
                        >
                          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                        </button>
                      )}

                      {/* Interactive Controls & Type badging on cards */}
                      <div className="absolute top-1.5 right-1.5 flex items-center space-x-1.5">
                        {isFocusNode && (
                          <span className="inline-flex px-1.5 py-0.5 rounded bg-dark-panel text-[8px] font-mono font-medium text-gold border border-gold/30 uppercase tracking-widest leading-none">
                            Pivot G1
                          </span>
                        )}

                        {isDescendantNode && (
                          <span className="inline-flex px-1.5 py-0.5 rounded bg-dark-panel text-[7px] font-mono font-medium text-gold border border-gold/30 uppercase tracking-widest leading-none flex items-center space-x-0.5">
                            <Baby className="h-2 w-2 text-gold shrink-0" />
                            <span>Enfant</span>
                          </span>
                        )}

                        {!isFocusNode && !isDescendantNode && node.type === 'spouse' && (
                          <span className="inline-flex px-1.5 py-0.5 rounded bg-dark-panel text-[7.5px] font-mono font-medium text-muted-text border border-dark-border uppercase leading-none">
                            Conjoint
                          </span>
                        )}

                        {!isFocusNode && !isDescendantNode && node.type === 'ancestor' && (
                          <span className="inline-flex px-1.5 py-0.5 rounded bg-dark-panel text-[7.5px] font-mono font-medium text-muted-text border border-dark-border uppercase leading-none">
                            G{node.gen + 1}
                          </span>
                        )}
                      </div>

                      {/* Header details with inline name and sex symbol */}
                      <div className="pr-10 min-w-0 flex items-center space-x-2">
                        <span className={`text-[13px] font-sans font-extrabold leading-none shrink-0 ${
                          ind.sex === 'M' ? 'text-blue-300' : ind.sex === 'F' ? 'text-pink-300' : 'text-slate-400'
                        }`}>
                          {ind.sex === 'M' ? '♂' : ind.sex === 'F' ? '♀' : '•'}
                        </span>
                        <h4 className="font-serif font-light text-sm text-gray-100 leading-none truncate mt-0.5">
                          {ind.givenName} <span className="uppercase font-medium text-gold">{ind.surname}</span>
                        </h4>
                      </div>

                      {/* Dates */}
                      <div className="space-y-0.5 text-[10px] text-muted-text font-serif">
                        {(bDate || ind.birthPlace) && (
                          <div className="flex items-center space-x-1.5 truncate max-w-full">
                            <Sparkle className="h-3 w-3 text-gold shrink-0" />
                            <span className="text-gray-250 whitespace-nowrap px-1 rounded-sm text-gray-200">
                              {bDate || 'Inconnue'}
                            </span>
                            {ind.birthPlace && (
                              <span title={ind.birthPlace} className="text-muted-text font-sans text-[9px] truncate tracking-wide bg-dark-panel px-1 py-0.5 rounded border border-dark-border/40 cursor-help">
                                {ind.birthPlace.split(',')[0]}
                              </span>
                            )}
                          </div>
                        )}

                        {(dDate || ind.deathPlace) && (
                          <div className="flex items-center space-x-1.5 truncate max-w-full">
                            <svg className="h-3 w-3 text-gold shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                              <line x1="12" y1="2" x2="12" y2="22" />
                              <line x1="5" y1="9" x2="19" y2="9" />
                            </svg>
                            <span className="text-gray-250 whitespace-nowrap px-1 rounded-sm text-gray-200">
                              {dDate || 'Inconnu'}
                            </span>
                            {ind.deathPlace && (
                              <span title={ind.deathPlace} className="text-muted-text font-sans text-[9px] truncate tracking-wide bg-dark-panel px-1 py-0.5 rounded border border-dark-border/40 cursor-help">
                                {ind.deathPlace.split(',')[0]}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
}
