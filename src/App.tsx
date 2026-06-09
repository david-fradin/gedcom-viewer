import React, { useState, useEffect, useMemo } from 'react';
import { GenealogyData, Individual } from './types';
import GenealogyTree from './components/GenealogyTree';
import SidebarDetails from './components/SidebarDetails';
import PresentationLanding from './components/PresentationLanding';
import { parseGEDCOM } from './gedcomParser';
import { GEDCOM_SAMPLES } from './data/samples';
import { Network, UploadCloud, HelpCircle, ChevronRight, Sparkle, Sparkles, Heart, Search, Share2, Menu, X } from 'lucide-react';

export default function App() {
  const [data, setData] = useState<GenealogyData | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [focusId, setFocusId] = useState<string | null>(null);
  const [selectedIndividualId, setSelectedIndividualId] = useState<string | null>(null);
  const [showHowTo, setShowHowTo] = useState(false);
  const [isStaticMode, setIsStaticMode] = useState(false);
  const [viewMode, setViewMode] = useState<'presentation' | 'uploader' | 'viewer'>('presentation');
  const [currentTheme, setCurrentTheme] = useState<'cosmic' | 'forest' | 'classic'>('cosmic');
  const [isBurgerMenuOpen, setIsBurgerMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Compute search results for the unified top-bar search dropdown
  const searchResults = useMemo(() => {
    if (!data) return [];
    const trimmed = searchQuery.trim().toLowerCase();
    const list = Object.values(data.individuals) as Individual[];
    if (!trimmed) return list.slice(0, 10);

    return list.filter((ind) => {
      const nameMatch = ind.name.toLowerCase().includes(trimmed);
      const birthPlaceMatch = ind.birthPlace?.toLowerCase().includes(trimmed) || false;
      const deathPlaceMatch = ind.deathPlace?.toLowerCase().includes(trimmed) || false;
      const birthDateMatch = ind.birthDate?.toLowerCase().includes(trimmed) || false;
      const deathDateMatch = ind.deathDate?.toLowerCase().includes(trimmed) || false;
      return nameMatch || birthPlaceMatch || deathPlaceMatch || birthDateMatch || deathDateMatch;
    }).slice(0, 30);
  }, [data, searchQuery]);

  // Synchronize document-level themes with selected currentTheme
  useEffect(() => {
    document.documentElement.className = `theme-${currentTheme}`;
  }, [currentTheme]);

  // Parse sample automatically or fetch config.json on load for static/dynamic detection
  useEffect(() => {
    // Attempt automatic scan for config.json at root
    fetch('./config.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error('config.json not found');
        }
        return res.json();
      })
      .then((config) => {
        if (config && config.staticMode) {
          // Extract default theme setting
          if (config.theme && ['cosmic', 'forest', 'classic'].includes(config.theme)) {
            setCurrentTheme(config.theme as 'cosmic' | 'forest' | 'classic');
          }
          
          const path = config.gedcomPath || './genealogie.ged';
          return fetch(path)
            .then((response) => {
              if (!response.ok) {
                throw new Error(`No gedcom file found at ${path}`);
              }
              return response.text();
            })
            .then((content) => {
              if (!content || content.trim().length === 0) {
                throw new Error('Gedcom is empty');
              }
              const parsed = parseGEDCOM(content);
              if (Object.keys(parsed.individuals).length > 0) {
                setData(parsed);
                setFileName(config.fileName || 'Généalogie active (genealogie.ged)');
                setIsStaticMode(true);
                setViewMode('viewer');
                
                const ids = Object.keys(parsed.individuals);
                const firstId = ids[0] || null;
                setFocusId(firstId);
                setSelectedIndividualId(null);
              } else {
                throw new Error('Parsed data is empty');
              }
            });
        } else {
          throw new Error('Static mode disabled in config');
        }
      })
      .catch((err) => {
        // Fallback or dynamic mode
        console.log('Dynamic mode / Default landing page active:', err.message);
        setIsStaticMode(false);
        setViewMode('presentation');
      });
  }, []);

  const handleDataParsed = (parsedData: GenealogyData, name: string) => {
    setData(parsedData);
    setFileName(name);
    setIsStaticMode(false);
    setViewMode('viewer');

    // We set the focus pivot, but do not choose a default selected sidebar individual
    const ids = Object.keys(parsedData.individuals);
    const defaultId = ids[0] || null;

    setFocusId(defaultId);
    setSelectedIndividualId(null);
  };

  const handleTrySample = (sampleId: string) => {
    const sample = GEDCOM_SAMPLES.find(s => s.id === sampleId);
    if (sample) {
      try {
        const parsed = parseGEDCOM(sample.content);
        setData(parsed);
        setFileName(sample.name);
        setIsStaticMode(false);
        setViewMode('viewer');
        const ids = Object.keys(parsed.individuals);
        const firstId = ids[0] || null;
        setFocusId(firstId);
        setSelectedIndividualId(null);
      } catch (e) {
        console.error('Error loading sample', e);
      }
    }
  };

  const handleReset = () => {
    setData(null);
    setFileName('');
    setFocusId(null);
    setSelectedIndividualId(null);
    setViewMode('presentation');
  };

  if (viewMode === 'presentation' || !data || !focusId) {
    return (
      <PresentationLanding
        onDataParsed={handleDataParsed}
        onTrySample={handleTrySample}
      />
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg text-gray-200 flex flex-col h-screen overflow-hidden font-serif" id="app-workspace">
      {/* Top sticky navbar */}
      <header className="h-16 bg-dark-panel border-b border-dark-border px-3 sm:px-4 md:px-8 flex items-center justify-between shrink-0 shadow-lg z-30 relative">
        {/* Left Side: Logo/Home & Active File Info */}
        <div className="flex items-center space-x-2 sm:space-x-4 min-w-0">
          <button
            onClick={() => setViewMode('presentation')}
            className="flex items-center space-x-2 shrink-0 hover:opacity-85 transition-all text-left cursor-pointer group"
          >
            <div className="w-8.5 h-8.5 rounded-full border border-gold flex items-center justify-center text-gold shadow-md group-hover:scale-105 transition-transform">
              <Network className="h-4 w-4" />
            </div>
            <span className="font-light text-sm tracking-widest text-gold uppercase hidden lg:inline">GEDCOM Viewer</span>
          </button>

          <div className="h-6 w-[1.5px] bg-dark-border hidden sm:inline"></div>

          <div className="min-w-0 max-w-[80px] xs:max-w-[120px] sm:max-w-[150px] md:max-w-[180px]">
            <p className="text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#C2A378] leading-none">Arbre actif</p>
            <h1 className="font-light font-serif text-xs sm:text-sm text-gray-100 truncate mt-1.5 animate-fade-in" title={fileName}>
              {fileName}
            </h1>
          </div>
        </div>

        {/* Center Search Bar: standard-looking input field with elegant results dropdown overlay */}
        <div className="flex-1 max-w-[130px] xs:max-w-[180px] sm:max-w-[240px] md:max-w-md mx-1 xs:mx-2 sm:mx-4 relative" id="header-search-container">
          <div className="relative font-sans">
            <input
              id="navbar-search-input"
              type="text"
              placeholder="Rechercher (nom, date, lieu...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              className="w-full pl-8 sm:pl-9 pr-7 py-1.5 border border-dark-border rounded-md bg-dark-subcard text-[11px] sm:text-xs text-gray-100 focus:outline-[#C2A378] focus:border-[#C2A378] placeholder:text-dim-text transition-all"
            />
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-dim-text" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-dim-text hover:text-white cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          {/* Search Results Dropdown floating menu */}
          {isSearchFocused && (searchQuery.trim() || searchResults.length > 0) && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsSearchFocused(false)} />
              <div className="absolute top-full right-0 xs:left-0 mt-1 w-[75vw] xs:w-full max-h-72 overflow-y-auto bg-dark-panel border border-[#C2A378]/30 rounded-lg shadow-2xl z-50 p-2 space-y-1 font-sans animate-in fade-in duration-100">
                <p className="px-2 py-1 text-[8px] uppercase tracking-[0.2em] text-dim-text font-bold border-b border-dark-border/40 pb-1 mb-1">
                  {searchResults.length} {searchResults.length > 1 ? 'résultats' : 'résultat'}
                </p>
                {searchResults.length === 0 ? (
                  <div className="text-center py-4 text-dim-text text-xs uppercase tracking-widest">
                    Aucun résultat correspondant
                  </div>
                ) : (
                  searchResults.map((ind) => (
                    <button
                      key={ind.id}
                      onClick={() => {
                        setSelectedIndividualId(ind.id);
                        setFocusId(ind.id);
                        setIsSearchFocused(false);
                        setSearchQuery('');
                      }}
                      className={`w-full text-left p-2 rounded transition-all border border-transparent hover:border-gold/30 flex items-center space-x-2.5 ${
                        ind.id === selectedIndividualId ? 'bg-gold/10 text-gold font-bold' : 'bg-dark-subcard hover:bg-dark-card text-gray-200'
                      }`}
                    >
                      <span className={`text-[10px] font-mono font-bold px-1.5 py-1 rounded border leading-none shrink-0 ${
                        ind.sex === 'M' ? 'sex-badge-m border-sky-400/30' : ind.sex === 'F' ? 'sex-badge-f border-rose-400/30' : 'sex-badge-other border-zinc-400/30'
                      }`}>
                        {ind.sex === 'M' ? '♂' : ind.sex === 'F' ? '♀' : '•'}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-serif font-light truncate">
                          {ind.givenName} <span className="uppercase font-medium text-gold">{ind.surname}</span>
                        </p>
                        {(ind.birthDate || ind.birthPlace) && (
                          <p className="text-[9px] text-[#A0A0A8] font-mono mt-0.5 truncate">
                            ★ {ind.birthDate || 'Date inconnue'} {ind.birthPlace ? `• ${ind.birthPlace}` : ''}
                          </p>
                        )}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </>
          )}
        </div>

        {/* Right Side: Burger Menu wrapper */}
        <div className="flex items-center space-x-2 z-30 font-sans relative">
          <button
            onClick={() => setIsBurgerMenuOpen(!isBurgerMenuOpen)}
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-dark-card border border-dark-border hover:border-gold/60 text-gold hover:bg-gold/5 transition-all cursor-pointer"
            title="Options de l'application"
            id="burger-menu-btn"
          >
            {isBurgerMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {isBurgerMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsBurgerMenuOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-64 bg-dark-panel border border-dark-border rounded-lg shadow-2xl z-50 p-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-150" id="burger-dropdown">
                {/* File Upload / Reset (Ouvrir mon arbre) */}
                <div className="space-y-2">
                  {!isStaticMode && (
                    <button
                      key="menu-open-file"
                      onClick={() => {
                        handleReset();
                        setIsBurgerMenuOpen(false);
                      }}
                      className="w-full inline-flex items-center justify-center space-x-2 px-3 py-2 bg-dark-card hover:bg-[#C2A378]/10 text-gold border border-[#C2A378]/45 hover:border-[#C2A378] text-xs font-bold rounded-md transition-all cursor-pointer"
                    >
                      <UploadCloud className="h-4 w-4" />
                      <span>Ouvrir un autre fichier</span>
                    </button>
                  )}

                  <a
                    href="https://github.com/david-fradin/gedcom-viewer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 px-3 py-2 bg-gold text-dark-bg hover:bg-transparent hover:text-gold border border-gold text-xs font-bold rounded-md transition-all shadow-md cursor-pointer"
                    onClick={() => setIsBurgerMenuOpen(false)}
                  >
                    <Share2 className="h-4 w-4" />
                    <span>Héberger mon arbre</span>
                  </a>
                </div>

                <hr className="border-dark-border/60" />

                {/* Theme Selector inside menu */}
                <div className="space-y-1.5">
                  <p className="text-[9px] uppercase tracking-widest text-[#E0E0E0] font-bold">Thème visuel</p>
                  <div className="flex flex-col space-y-1">
                    <button
                      onClick={() => {
                        setCurrentTheme('cosmic');
                        setIsBurgerMenuOpen(false);
                      }}
                      className={`w-full py-1.5 px-3 text-left text-[11px] rounded border transition-all cursor-pointer flex items-center justify-between ${
                        currentTheme === 'cosmic' ? 'bg-gold/10 border-gold text-gold font-bold' : 'bg-dark-card border-dark-border text-muted-text hover:text-white'
                      }`}
                    >
                      <span>🪐 Sombre</span>
                      {currentTheme === 'cosmic' && <span className="text-[9px] text-gold">★</span>}
                    </button>
                    <button
                      onClick={() => {
                        setCurrentTheme('forest');
                        setIsBurgerMenuOpen(false);
                      }}
                      className={`w-full py-1.5 px-3 text-left text-[11px] rounded border transition-all cursor-pointer flex items-center justify-between ${
                        currentTheme === 'forest' ? 'bg-gold/10 border-gold text-gold font-bold' : 'bg-dark-card border-dark-border text-muted-text hover:text-white'
                      }`}
                    >
                      <span>🌲 Tendre</span>
                      {currentTheme === 'forest' && <span className="text-[9px] text-gold">★</span>}
                    </button>
                    <button
                      onClick={() => {
                        setCurrentTheme('classic');
                        setIsBurgerMenuOpen(false);
                      }}
                      className={`w-full py-1.5 px-3 text-left text-[11px] rounded border transition-all cursor-pointer flex items-center justify-between ${
                        currentTheme === 'classic' ? 'bg-gold/10 border-gold text-gold font-bold' : 'bg-dark-card border-dark-border text-muted-text hover:text-white'
                      }`}
                    >
                      <span>⚪ Blanc</span>
                      {currentTheme === 'classic' && <span className="text-[9px] text-gold">★</span>}
                    </button>
                  </div>
                </div>

                <hr className="border-dark-border/60" />

                {/* Help Action inside menu */}
                <button
                  onClick={() => {
                    setShowHowTo(true);
                    setIsBurgerMenuOpen(false);
                  }}
                  className="w-full flex items-center p-2.5 rounded bg-dark-card hover:bg-dark-subcard border border-dark-border text-xs text-gray-200 hover:text-gold transition-all cursor-pointer"
                >
                  <span className="flex items-center space-x-2">
                    <HelpCircle className="h-4 w-4 text-gold" />
                    <span className="font-serif text-xs text-gold">Aide</span>
                  </span>
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Main split viewport layout */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Mid Container - Genealogy SVG Tree Workspace & Right Details Drawer */}
        <div className="flex-1 flex h-full overflow-hidden relative" id="tree-and-details-workspace">
          <div className="flex-1 h-full relative flex flex-col overflow-hidden">
            <GenealogyTree
              data={data}
              focusId={focusId}
              onSelectIndividual={(id) => {
                setSelectedIndividualId(id);
              }}
              selectedIndividualId={selectedIndividualId}
              onSetPivot={(id) => {
                setFocusId(id);
                setSelectedIndividualId(null);
              }}
            />
          </div>

          {/* Right-docked Details Sheet */}
          {selectedIndividualId && (
            <SidebarDetails
              individualId={selectedIndividualId}
              data={data}
              onSelectIndividual={(id) => {
                setSelectedIndividualId(id);
              }}
              onClose={() => setSelectedIndividualId(null)}
              onSetPivot={(id) => {
                setFocusId(id);
                setSelectedIndividualId(null);
              }}
            />
          )}
        </div>

        {/* Floating Instruction Panel Overlay */}
        {showHowTo && (
          <div className="absolute right-4 left-4 sm:left-auto sm:right-6 top-6 bg-dark-panel text-[#E0E0E0] rounded-lg p-5 sm:w-96 shadow-2xl border border-dark-border z-50 animate-in fade-in duration-200" id="guide-overlay">
            <div className="flex items-center justify-between border-b border-dark-border pb-2.5 mb-4">
              <h3 className="font-light text-xs uppercase tracking-widest text-gold flex items-center space-x-2">
                <HelpCircle className="h-4 w-4 text-gold" />
                <span className="font-serif">Aide</span>
              </h3>
              <button
                onClick={() => setShowHowTo(false)}
                className="p-1.5 rounded bg-dark-card text-dim-text hover:text-gold border border-dark-border hover:border-gold transition-colors cursor-pointer flex items-center justify-center shrink-0"
                title="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <div className="text-xs space-y-4 text-muted-text leading-relaxed font-sans animate-fade-in" id="help-content">
              <div>
                <h4 className="text-white font-serif font-medium mb-1 text-xs">Lecture de l'arbre</h4>
                <p>
                  L'arbre généalogique se lit de gauche à droite : la personne principale (le pivot) est positionnée à gauche, ses parents sont au centre, et ses grands-parents sont affichés à droite.
                </p>
              </div>

              <div>
                <h4 className="text-white font-serif font-medium mb-1 text-xs">Navigation</h4>
                <p>
                  Chaque personne est interactive. <strong className="text-gold font-medium">Double-cliquez</strong> sur n'importe quel parent (père, mère, grands-parents) ou cliquez sur un enfant pour reconstruire instantanément l'arbre complet autour de cette personne.
                </p>
              </div>

              <div className="border-t border-dark-border/60 pt-3.5 space-y-2.5">
                <h4 className="text-white font-serif font-medium text-xs">Légende & Repères</h4>
                
                <div className="grid grid-cols-2 gap-2 text-[11px] font-sans">
                  <div className="flex items-center space-x-2 bg-dark-subcard p-1.5 rounded border border-dark-border/40">
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-sky-450/15 border border-sky-400/30 text-sky-300 font-bold leading-none font-mono">♂</span>
                    <span className="text-gray-300">Homme / Masculin</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-dark-subcard p-1.5 rounded border border-dark-border/40">
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-rose-450/15 border border-rose-400/30 text-rose-300 font-bold leading-none font-mono">♀</span>
                    <span className="text-gray-300">Femme / Féminin</span>
                  </div>
                </div>

                <div className="space-y-1.5 mt-2 text-[11px]">
                  <div className="flex items-center space-x-2.5">
                    <Sparkle className="h-3.5 w-3.5 text-gold shrink-0" />
                    <span><strong className="text-gray-200 font-serif font-normal">Naissance :</strong> Étoile dorée (date et lieu)</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <span className="text-gold font-sans font-bold w-3.5 text-center leading-none text-xs">✝</span>
                    <span><strong className="text-gray-200 font-serif font-normal">Décès :</strong> Croix latine (date et lieu)</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500 shrink-0" />
                    <span><strong className="text-gray-200 font-serif font-normal">Mariage :</strong> Cœur de l'union (avec année et lieu)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
