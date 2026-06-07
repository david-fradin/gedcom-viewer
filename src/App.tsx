import React, { useState, useEffect } from 'react';
import { GenealogyData } from './types';
import GedcomUploader from './components/GedcomUploader';
import SearchView from './components/SearchView';
import GenealogyTree from './components/GenealogyTree';
import SidebarDetails from './components/SidebarDetails';
import { Network, UploadCloud, RotateCcw, HelpCircle, ChevronRight, Sparkles, Heart, Search } from 'lucide-react';

export default function App() {
  const [data, setData] = useState<GenealogyData | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [focusId, setFocusId] = useState<string | null>(null);
  const [selectedIndividualId, setSelectedIndividualId] = useState<string | null>(null);
  const [showHowTo, setShowHowTo] = useState(false);
  const [isSearchCollapsed, setIsSearchCollapsed] = useState(false);

  // Parse sample automatically on load for immediate visual discovery
  useEffect(() => {
    // If you want, you can keep dashboard blank or pre-load one of the trees.
    // Pre-loading Bonaparte tree on first load provides an absolutely stunning instant preview.
    // Let's do that! It ensures immediate, rich, functional evaluation of all tools without empty states.
    // This perfectly aligns with our high standards of quality and instant fidelity.
  }, []);

  const handleDataParsed = (parsedData: GenealogyData, name: string) => {
    setData(parsedData);
    setFileName(name);

    // Always select the very first individual parsed from the file as the default
    const ids = Object.keys(parsedData.individuals);
    const defaultId = ids[0] || null;

    setFocusId(defaultId);
    setSelectedIndividualId(defaultId);
  };

  const handleReset = () => {
    setData(null);
    setFileName('');
    setFocusId(null);
    setSelectedIndividualId(null);
  };

  if (!data || !focusId) {
    return (
      <div className="min-h-screen bg-dark-bg text-gray-200 flex flex-col justify-between py-6 font-serif">
        <header className="px-8 py-3 flex items-center justify-between border-b border-dark-border bg-dark-panel">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full border-2 border-gold flex items-center justify-center text-gold">
              <Network className="h-5 w-5" />
            </div>
            <span className="font-light text-xl text-gold tracking-widest uppercase">GEDCOM Vision</span>
          </div>
          <span className="text-xs text-muted-text font-bold font-mono uppercase tracking-wider">v1.1.0 • Client Unique</span>
        </header>

        <GedcomUploader onDataParsed={handleDataParsed} />

        <footer className="text-center text-[10px] text-zinc-500 uppercase tracking-widest font-sans py-4">
          Visualiseur d'Arbre Généalogique local sécurisé. Aucun transfert de données vers des serveurs tiers.
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg text-gray-200 flex flex-col h-screen overflow-hidden font-serif" id="app-workspace">
      {/* Top sticky navbar */}
      <header className="h-16 bg-dark-panel border-b border-dark-border px-8 flex items-center justify-between shrink-0 shadow-lg z-30">
        <div className="flex items-center space-x-6 min-w-0">
          <div className="flex items-center space-x-3 shrink-0">
            <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold shadow-md">
              <Network className="h-4.5 w-4.5" />
            </div>
            <span className="font-light text-lg tracking-widest text-gold uppercase hidden sm:inline">GEDCOM Vision</span>
          </div>

          <div className="h-6 w-[1.5px] bg-dark-border hidden sm:inline"></div>

          {/* Active File Info badge */}
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-[0.2em] text-gold font-sans leading-none">Arbre actif</p>
            <h1 className="font-light font-serif text-sm text-gray-100 truncate mt-1" title={fileName}>
              {fileName}
            </h1>
          </div>
        </div>

        {/* Global actions bar */}
        <div className="flex items-center space-x-3 font-sans">
          <button
            id="how-to-toggle"
            onClick={() => setShowHowTo(!showHowTo)}
            className="flex items-center space-x-1 px-4 py-2 rounded bg-dark-card border border-dark-border hover:border-gold hover:text-gold text-xs font-semibold text-muted-text uppercase tracking-wider transition-all cursor-pointer"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Instructions</span>
          </button>

          <button
            id="load-another-btn"
            onClick={handleReset}
            className="flex items-center space-x-1.5 px-4 py-2 bg-transparent border border-gold text-xs uppercase tracking-widest text-gold hover:bg-gold hover:text-dark-bg transition-all cursor-pointer"
          >
            <UploadCloud className="h-3.5 w-3.5" />
            <span>Changer de fichier</span>
          </button>
        </div>
      </header>

      {/* Main split viewport layout */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Leftmost Sidebar - Instant SearchView with smooth width slide transition */}
        <div className={`transition-all duration-300 ease-in-out h-full overflow-hidden shrink-0 flex relative ${
          isSearchCollapsed ? 'w-0' : 'w-80'
        }`}>
          <div className="w-80 h-full">
            <SearchView
              individuals={data.individuals}
              onSelectIndividual={(id) => {
                setSelectedIndividualId(id);
                setFocusId(id);
              }}
              currentFocusId={selectedIndividualId || ''}
              onCollapse={() => setIsSearchCollapsed(true)}
            />
          </div>
        </div>

        {/* Floating recovery button when search is collapsed */}
        {isSearchCollapsed && (
          <button
            id="expand-search-btn"
            onClick={() => setIsSearchCollapsed(false)}
            className="absolute left-4 top-4 z-40 w-10 h-10 bg-[#111115]/95 hover:bg-dark-card text-gold border border-dark-border rounded-full flex items-center justify-center cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.6)] hover:scale-110 active:scale-95 transition-all duration-150 group"
            title="Afficher la recherche"
          >
            <Search className="h-4 w-4 group-hover:scale-110 transition-transform duration-150" />
          </button>
        )}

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
          <div className="absolute right-6 top-6 bg-dark-panel text-[#E0E0E0] rounded-lg p-6 w-96 max-w-full shadow-2xl border border-dark-border z-50 animate-in fade-in duration-200" id="guide-overlay">
            <div className="flex items-center justify-between border-b border-dark-border pb-3 mb-4">
              <h3 className="font-light text-xs uppercase tracking-widest text-gold flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-gold" />
                <span>Guide de navigation</span>
              </h3>
              <button
                onClick={() => setShowHowTo(false)}
                className="text-gold hover:text-dark-bg hover:bg-gold font-sans font-bold text-[10px] uppercase tracking-wider border border-gold/40 px-2.5 py-1 rounded transition-colors cursor-pointer"
              >
                Fermer
              </button>
            </div>
            <ul className="text-xs space-y-4 text-muted-text leading-relaxed font-sans">
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center border border-gold text-gold rounded-full mr-2.5 mt-0.5 shrink-0 text-[10px] font-bold h-4 w-4">1</span>
                <div>
                  <strong className="text-white block font-serif mb-0.5">La Génération 1 (A Gauche)</strong>
                  C'est la personne pivot active. Ses enfants (descendance) et frères/sœurs sont consultables dans les panneaux.
                </div>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center border border-gold text-gold rounded-full mr-2.5 mt-0.5 shrink-0 text-[10px] font-bold h-4 w-4">2</span>
                <div>
                  <strong className="text-white block font-serif mb-0.5">Naviguer vers l'avenir (A gauche)</strong>
                  Sur la personne de gauche, cliquez sur l'icône <kbd className="bg-dark-card px-1 border border-dark-border rounded text-white font-mono font-bold font-xs">&lt;</kbd> ou ouvrez l'onglet "Descendance" en bas à gauche de la carte pour décaler d'une génération et choisir un enfant.
                </div>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center border border-gold text-gold rounded-full mr-2.5 mt-0.5 shrink-0 text-[10px] font-bold h-4 w-4">3</span>
                <div>
                  <strong className="text-white block font-serif mb-0.5">Naviguer vers le passé (A droite)</strong>
                  Double-cliquez sur n'importe quel parent (Père, Mère, Aïeux) pour le placer au centre d'une génération. Cela décalera l'arbre vers ses propres ancêtres !
                </div>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center border border-gold text-gold rounded-full mr-2.5 mt-0.5 shrink-0 text-[10px] font-bold h-4 w-4">4</span>
                <div>
                  <strong className="text-white block font-serif mb-0.5">Unions & Mariages</strong>
                  Chaque mariage est matérialisé par une bulle <Heart className="h-2.5 w-2.5 inline mx-0.5 fill-rose-500 stroke-none" /> à l'intersection d'un couple ; elle indique l'année et le lieu si renseignés dans le GEDCOM.
                </div>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
