import React, { useState, useEffect, useRef } from 'react';
import { parseGEDCOM } from '../gedcomParser';
import { GenealogyData } from '../types';
import { Network, ArrowLeft, ArrowRight, Sparkles, Heart, Search, User, FileText, ChevronRight, Share2, BookOpen, Clock, Upload, Crown, Shield, Users } from 'lucide-react';

interface PresentationLandingProps {
  onDataParsed: (data: GenealogyData, fileName: string) => void;
  onTrySample: (sampleId: string) => void;
}

export default function PresentationLanding({ onDataParsed, onTrySample }: PresentationLandingProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setErrorMessage(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      try {
        const parsed = parseGEDCOM(text);
        if (Object.keys(parsed.individuals).length === 0) {
          setErrorMessage("Aucun individu trouvé dans ce GEDCOM.");
          return;
        }
        onDataParsed(parsed, file.name);
      } catch (err) {
        setErrorMessage("Erreur de lecture du fichier GEDCOM.");
        console.error(err);
      }
    };
    reader.onerror = () => {
      setErrorMessage("Impossible de lire ce fichier.");
    };
    reader.readAsText(file, 'UTF-8');
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const slides = [
    {
      title: "Arbre Généalogique Moderne",
      description: "Une représentation moderne et fluide. Visualisez les ancêtres à droite et la descendance à gauche.",
      features: [
        "Unions marquées par des badges de mariage détaillés",
        "Calcul d'alignement intelligent et anti-chevauchement",
        "Navigation bidirectionnelle fluide par double-clic"
      ],
      badge: "Visualisation",
      // Render simulated vector UI showing the pedigree tree
      renderMockup: () => (
        <div className="w-full h-full bg-[#111115] border border-dark-border rounded-lg p-3 sm:p-5 flex flex-col justify-between overflow-hidden shadow-inner relative group select-none">
          <span className="text-[10px] text-gold/80 font-mono tracking-widest uppercase mb-1.5 block">Aperçu interactif : L'Arbre</span>
          
          <div className="flex-1 flex items-center justify-center relative w-full h-full">
            {/* Grid background */}
            <div className="absolute inset-0 bg-[radial-gradient(#2D2D38_1.2px,transparent_1.2px)] [background-size:12px_12px] opacity-20 pointer-events-none" />

            {/* Seamless Scalable SVG Tree */}
            <svg viewBox="0 0 390 180" className="w-full h-auto max-h-full" style={{ aspectRatio: '390 / 180' }}>
              {/* Connected paths */}
              <g stroke="#C2A378" strokeWidth="1" opacity="0.35" fill="none">
                {/* Gen 1 to Gen 2 */}
                <path d="M 110 89 H 125 V 39 H 140" strokeWidth="1.2" opacity="0.8" />
                <path d="M 110 89 H 125 V 129 H 140" strokeWidth="1.2" opacity="0.8" />

                {/* Gen 2 Father to Gen 3 */}
                <path d="M 240 39 H 255 V 21 H 270" strokeWidth="1" />
                <path d="M 240 39 H 255 V 61 H 270" strokeWidth="1" />

                {/* Gen 2 Mother to Gen 3 */}
                <path d="M 240 129 H 255 V 111 H 270" strokeWidth="1" />
                <path d="M 240 129 H 255 V 151 H 270" strokeWidth="1" />
              </g>

              {/* Marriage heart badge */}
              <g transform="translate(125, 84)">
                <rect x="-6" y="-5" width="12" height="10" rx="2" fill="#111115" stroke="#C2A378" strokeWidth="0.8" opacity="0.9" />
                <text x="0" y="2.5" fill="#EF4444" fontSize="6.5" textAnchor="middle">♥</text>
              </g>

              {/* Gen 1 Pivot: Napoléon Ier */}
              <g transform="translate(10, 70)">
                <rect width="100" height="38" rx="4" fill="#15151b" stroke="#C2A378" strokeWidth="1.5" />
                <line x1="0" y1="0" x2="0" y2="38" stroke="#C2A378" strokeWidth="2.5" />
                <text x="8" y="15" fill="#C2A378" fontSize="8" fontWeight="bold" fontFamily="serif">Napoléon Ier</text>
                <text x="8" y="27" fill="#8E9196" fontSize="6" fontFamily="monospace">1769 - 1821</text>
                <text x="88" y="13" fill="#C2A378" fontSize="6" fontWeight="bold" fontFamily="serif">♂</text>
              </g>

              {/* Gen 2: Father: Carlo */}
              <g transform="translate(140, 20)">
                <rect width="100" height="38" rx="4" fill="#111115" stroke="#2D2D38" strokeWidth="1" />
                <line x1="0" y1="0" x2="0" y2="38" stroke="#2D2D38" strokeWidth="2" />
                <text x="8" y="15" fill="#E2E8F0" fontSize="8" fontWeight="medium" fontFamily="serif">Carlo Bonaparte</text>
                <text x="8" y="27" fill="#8E9196" fontSize="6" fontFamily="monospace">1746 - 1785</text>
                <text x="88" y="13" fill="#A0A0A8" fontSize="6" fontWeight="bold" fontFamily="serif">♂</text>
              </g>

              {/* Gen 2: Mother: Letizia */}
              <g transform="translate(140, 110)">
                <rect width="100" height="38" rx="4" fill="#111115" stroke="#2D2D38" strokeWidth="1" />
                <line x1="0" y1="0" x2="0" y2="38" stroke="#2D2D38" strokeWidth="2" />
                <text x="8" y="15" fill="#E2E8F0" fontSize="8" fontWeight="medium" fontFamily="serif">Letizia Ramolino</text>
                <text x="8" y="27" fill="#8E9196" fontSize="6" fontFamily="monospace">1750 - 1836</text>
                <text x="88" y="13" fill="#A0A0A8" fontSize="6" fontWeight="bold" fontFamily="serif">♀</text>
              </g>

              {/* Gen 3: Grandparents */}
              {/* Paternal Grandfather */}
              <g transform="translate(270, 5)">
                <rect width="112" height="32" rx="3" fill="#111115" stroke="#2D2D38" strokeWidth="0.8" opacity="0.8" />
                <text x="6" y="13" fill="#CBD5E1" fontSize="7" fontWeight="medium" fontFamily="serif">Giuseppe Bonaparte</text>
                <text x="6" y="23" fill="#8E9196" fontSize="5.5" fontFamily="monospace">1713 - 1763</text>
                <text x="102" y="11" fill="#8E9196" fontSize="5.5" fontFamily="serif">♂</text>
              </g>

              {/* Paternal Grandmother */}
              <g transform="translate(270, 45)">
                <rect width="112" height="32" rx="3" fill="#111115" stroke="#2D2D38" strokeWidth="0.8" opacity="0.8" />
                <text x="6" y="13" fill="#CBD5E1" fontSize="7" fontWeight="medium" fontFamily="serif">M. Saveria Paravicini</text>
                <text x="6" y="23" fill="#8E9196" fontSize="5.5" fontFamily="monospace">1715 - 1750</text>
                <text x="102" y="11" fill="#8E9196" fontSize="5.5" fontFamily="serif">♀</text>
              </g>

              {/* Maternal Grandfather */}
              <g transform="translate(270, 95)">
                <rect width="112" height="32" rx="3" fill="#111115" stroke="#2D2D38" strokeWidth="0.8" opacity="0.8" />
                <text x="6" y="13" fill="#CBD5E1" fontSize="7" fontWeight="medium" fontFamily="serif">G. M. Ramolino</text>
                <text x="6" y="23" fill="#8E9196" fontSize="5.5" fontFamily="monospace">1718 - 1755</text>
                <text x="102" y="11" fill="#8E9196" fontSize="5.5" fontFamily="serif">♂</text>
              </g>

              {/* Maternal Grandmother */}
              <g transform="translate(270, 135)">
                <rect width="112" height="32" rx="3" fill="#111115" stroke="#2D2D38" strokeWidth="0.8" opacity="0.8" />
                <text x="6" y="13" fill="#CBD5E1" fontSize="7" fontWeight="medium" fontFamily="serif">Angela Pietrasanta</text>
                <text x="6" y="23" fill="#8E9196" fontSize="5.5" fontFamily="monospace">1725 - 1790</text>
                <text x="102" y="11" fill="#8E9196" fontSize="5.5" fontFamily="serif">♀</text>
              </g>
            </svg>
          </div>

          <div className="border-t border-dark-border pt-1.5 flex justify-between text-[8px] text-muted-text font-mono uppercase tracking-wider">
            <span>✨ Rendu multi-générationnel</span>
            <span>Génération automatique</span>
          </div>
        </div>
      )
    },
    {
      title: "Recherche Intelligente & Indexation",
      description: "Retrouvez n'importe quel individu en un clin d'œil. Filtrez instantanément par nom, prénom ou année avec une mise à jour fluide de la liste.",
      features: [
        "Classification alphabétique groupée par lettre",
        "Indicateurs de naissance élégants (avec l'icône étoile dorée)",
        "Affichage des lieux de naissance tronqués intelligemment"
      ],
      badge: "Indexation",
      renderMockup: () => (
        <div className="w-full h-full bg-[#111115] border border-dark-border rounded-lg p-5 flex flex-col justify-between overflow-hidden shadow-inner relative select-none">
          <span className="text-[10px] text-gold/80 font-mono tracking-widest uppercase mb-2 block">Aperçu interactif : Index</span>

          <div className="flex-1 flex flex-col space-y-3 mt-1">
            {/* Search Input Simulation */}
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-muted-text">
                <Search className="h-3 w-3" />
              </div>
              <div className="w-full bg-[#15151d] text-[10px] text-gray-300 pl-8 pr-3 py-1.5 rounded border border-dark-border flex items-center justify-between font-sans">
                <span>Bona</span>
                <span className="w-1.5 h-3.5 bg-gold animate-pulse">|</span>
              </div>
            </div>

            {/* Listed individuals simulation */}
            <div className="space-y-1.5 max-h-[120px] overflow-hidden">
              <div className="p-2 bg-dark-card border border-gold/35 rounded flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-gray-100 font-serif leading-none">Napoléon BONAPARTE</p>
                  <p className="text-[7.5px] text-muted-text font-mono mt-0.5 flex items-center space-x-1">
                    <Sparkles className="h-2 w-2 text-gold shrink-0 opacity-80" />
                    <span>15 AOÛ 1769 • Ajaccio, Corse</span>
                  </p>
                </div>
                <ChevronRight className="h-3 w-3 text-gold/70" />
              </div>

              <div className="p-2 bg-dark-panel/60 border border-dark-border rounded flex items-center justify-between opacity-70">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-gray-300 font-serif leading-none">Charles BONAPARTE</p>
                  <p className="text-[7.5px] text-muted-text font-mono mt-0.5 flex items-center space-x-1">
                    <Sparkles className="h-2 w-2 text-gold shrink-0 opacity-80" />
                    <span>27 MAR 1746 • Ajaccio, Corse</span>
                  </p>
                </div>
                <ChevronRight className="h-3 w-3 text-muted-text" />
              </div>
            </div>
          </div>

          <div className="border-t border-dark-border pt-2 flex justify-between text-[8px] text-muted-text font-mono uppercase tracking-wider mt-2">
            <span>🔍 Index instantané</span>
            <span>Support de fichiers de 10 000+ personnes</span>
          </div>
        </div>
      )
    },
    {
      title: "Biographies & Lignées Détaillées",
      description: "Accédez à l'ensemble des données généalogiques d'un individu dans un panneau latéral sophistiqué. Consultez les dates complètes, sa lignée proche et d'autres données structurées.",
      features: [
        "Chronologies et événements de vie (naissance / décès)",
        "Liste exhaustive des conjoint(e)s avec date d'union",
        "Raccourcis rapides pour propulser n'importe quel parent comme pivot"
      ],
      badge: "Détails",
      renderMockup: () => (
        <div className="w-full h-full bg-[#111115] border border-dark-border rounded-lg p-5 flex flex-col justify-between overflow-hidden shadow-inner relative select-none">
          <span className="text-[10px] text-gold/80 font-mono tracking-widest uppercase mb-2 block">Aperçu interactif : Fiche Biographie</span>

          <div className="flex-1 bg-dark-panel rounded border border-dark-border p-3 flex flex-col justify-between max-h-[140px] overflow-hidden">
            {/* Header profile */}
            <div className="flex items-center space-x-2 pb-2 border-b border-dark-border">
              <div className="w-8 h-8 rounded-full bg-dark-card border border-gold flex items-center justify-center text-gold">
                <User className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold text-gray-100 font-serif leading-none">Napoléon BONAPARTE</p>
                <p className="text-[7px] font-mono text-gold mt-0.5 tracking-wider uppercase">Empereur • I1</p>
              </div>
            </div>

            {/* Dynamic data list */}
            <div className="space-y-2 py-2 text-[8px] font-sans leading-tight text-muted-text">
              <div className="flex items-center space-x-1.5">
                <Sparkles className="h-2 w-2 text-gold shrink-0" />
                <span><strong className="text-gray-200">Naissance :</strong> 15 août 1769 à Ajaccio</span>
              </div>
              <div className="flex items-center space-x-1.5 opacity-60">
                <Clock className="h-2 w-2 text-zinc-400 shrink-0" />
                <span><strong className="text-gray-300">Décès :</strong> 05 mai 1821 à Sainte-Hélène (51 ans)</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Heart className="h-2 w-2 text-rose-500 fill-rose-500 shrink-0" />
                <span><strong className="text-gray-200">Union :</strong> Marié à Marie-Louise d'AUTRICHE (1810 • Paris)</span>
              </div>
            </div>
          </div>

          <div className="border-t border-dark-border pt-2 flex justify-between text-[8px] text-muted-text font-mono uppercase tracking-wider mt-1">
            <span>📜 Données structurées</span>
            <span>Raccourcis intelligents</span>
          </div>
        </div>
      )
    }
  ];

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="min-h-screen bg-dark-bg text-gray-200 flex flex-col justify-between py-6 px-4 md:px-8 font-serif" id="presentation-view">
      
      {/* Upper Brand Nav */}
      <header className="max-w-5xl mx-auto w-full flex items-center justify-between border-b border-dark-border bg-dark-panel px-6 py-4 rounded-t-lg shadow-xl shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center text-gold shadow-lg shadow-gold/10">
            <Network className="h-5 w-5" />
          </div>
          <div>
            <span className="font-light text-xl text-gold tracking-widest uppercase block leading-none">GEDCOM Viewer</span>
            <span className="text-[8px] font-mono text-muted-text uppercase tracking-widest mt-1 block">Visualiseur d'Arbre Interactif</span>
          </div>
        </div>
      </header>

      {/* Main Presentation Layout Frame */}
      <main className="flex-1 max-w-5xl mx-auto w-full bg-dark-panel/30 border-x border-b border-dark-border rounded-b-lg p-6 md:p-10 flex flex-col space-y-16 shadow-xl">
        
        {/* Partie 1 : Explorer votre histoire */}
        <section className="border-b border-dark-border/40 pb-16">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
            <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white uppercase font-serif">
              Explorez votre <span className="text-gold font-bold">Histoire</span> avec Élégance
            </h1>
            <p className="text-sm md:text-base font-sans text-muted-text leading-relaxed max-w-2xl mx-auto">
              GEDCOM Viewer est un outil moderne pour analyser, naviguer et sublimer vos données généalogiques standard. Parcourez l'arbre de vos ancêtres de façon fluide, tout en garantissant une confidentialité totale puisque vos données restent sur votre ordinateur.
            </p>
          </div>

          {/* Large Interactive Slideshow directly underneath */}
          <div className="max-w-4xl mx-auto grid md:grid-cols-12 gap-6 bg-dark-card/35 p-6 border border-dark-border rounded-xl shadow-2xl items-center">
            {/* Left/Top Interactive Slide Preview */}
            <div className="md:col-span-7 h-[280px] xs:h-[340px] md:h-[400px]">
              <div className="w-full h-full relative">
                {slides[activeSlide].renderMockup()}
              </div>
            </div>

            {/* Right/Bottom Slide info & controls */}
            <div className="md:col-span-5 flex flex-col justify-between h-full space-y-6">
              <div className="space-y-4">
                <span className="inline-block px-2.5 py-1 rounded text-[9px] font-bold text-gold border border-gold/40 bg-dark-card uppercase tracking-widest leading-none">
                  {slides[activeSlide].badge}
                </span>
                <h3 className="text-lg font-serif font-light text-white tracking-wide">{slides[activeSlide].title}</h3>
                <p className="text-xs text-muted-text leading-relaxed font-sans">
                  {slides[activeSlide].description}
                </p>
                <ul className="text-xs space-y-2 text-gray-300 font-sans">
                  {slides[activeSlide].features.map((feat, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <Sparkles className="h-3 w-3 text-gold shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between border-t border-dark-border/60 pt-4 font-sans">
                <div className="flex items-center space-x-1">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveSlide(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        i === activeSlide ? 'w-5 bg-gold' : 'w-2 bg-dark-border hover:bg-gold/45'
                      }`}
                      title={`Slide ${i + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                    className="w-8 h-8 rounded border border-dark-border flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-colors cursor-pointer bg-dark-card"
                    title="Précédent"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                    className="w-8 h-8 rounded border border-dark-border flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-colors cursor-pointer bg-dark-card"
                    title="Suivant"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Partie 2 : Tester l'application */}
        <section className="border-b border-dark-border/40 pb-16">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white uppercase font-serif">
              Tester l’Application
            </h2>
            <p className="text-xs sm:text-sm font-sans text-muted-text leading-relaxed">
              Ouvrez instantanément votre propre fichier généalogique au format standard GEDCOM ou explorez l'un de nos exemples historiques interactifs préchargés.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {/* Card 1: Open/Drag-and-Drop own GEDCOM */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-5 flex flex-col justify-between transition-all group shadow-xl cursor-pointer ${
                isDragging
                  ? 'border-gold bg-gold/5 text-gold'
                  : 'border-[#C2A378]/40 hover:border-gold bg-gradient-to-br from-dark-panel to-dark-subcard hover:bg-dark-card/40'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileInput}
                accept=".ged,.gedcom,text/plain"
                className="hidden"
              />
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="w-11 h-11 rounded-lg bg-gold/10 border border-gold/35 flex items-center justify-center text-gold mb-3 mx-auto group-hover:scale-105 transition-transform shrink-0">
                    <Upload className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-white font-serif tracking-wide text-center">Votre Propre Arbre</h3>
                  <p className="text-[11px] text-muted-text mt-1.5 leading-relaxed font-sans text-center">
                    Glissez-déposez ou cliquez ici pour charger votre fichier <code className="text-gold font-mono">.ged</code>. Le traitement s'effectue localement dans le respect de vos données, votre arbre généalogique reste sur votre appareil.
                  </p>
                </div>

                <div className="mt-4">
                  {errorMessage ? (
                    <div className="p-2 bg-rose-950/40 border border-rose-500/50 rounded text-rose-200 text-[10px] font-sans leading-tight">
                      {errorMessage}
                    </div>
                  ) : (
                    <span className="text-[10px] uppercase tracking-widest text-gold font-sans font-bold block border border-gold/20 bg-gold/10 py-2 px-2 rounded text-center">
                      {isDragging ? 'Déposez ici !' : 'Charger votre fichier'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Card 2: Famille Bonaparte */}
            <div className="bg-dark-panel border border-dark-border hover:border-gold/30 rounded-xl p-5 flex flex-col justify-between transition-all shadow-lg group">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#C2A378]/5 border border-dark-border flex items-center justify-center text-gold/80 mb-3 mx-auto">
                  <Shield className="h-5 w-5 text-gold" />
                </div>
                <h3 className="text-sm font-bold text-gray-200 font-serif tracking-wide text-center">Maison Bonaparte</h3>
                <p className="text-[11px] text-muted-text mt-1.5 leading-relaxed font-sans text-center">
                  Généalogie de Napoléon Bonaparte, de ses aïeux corses du XVIIIe siècle à ses descendants et fratries impériales.
                </p>
              </div>
              <button
                onClick={() => onTrySample('bonaparte')}
                className="mt-4 w-full py-2 bg-dark-card hover:bg-[#C2A378]/10 text-gold border border-dark-border hover:border-gold/45 text-[10px] font-bold uppercase tracking-widest rounded transition-colors cursor-pointer font-sans"
              >
                Explorer
              </button>
            </div>

            {/* Card 3: Famille Tudor */}
            <div className="bg-dark-panel border border-dark-border hover:border-gold/30 rounded-xl p-5 flex flex-col justify-between transition-all shadow-lg group">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#C2A378]/5 border border-dark-border flex items-center justify-center text-gold/80 mb-3 mx-auto">
                  <Crown className="h-5 w-5 text-gold" />
                </div>
                <h3 className="text-sm font-bold text-gray-200 font-serif tracking-wide text-center">Dynastie Tudor</h3>
                <p className="text-[11px] text-muted-text mt-1.5 leading-relaxed font-sans text-center">
                  Suivez Henry VII, Elizabeth Ire et les unions de l'une des maisons royales les plus marquantes d'Angleterre.
                </p>
              </div>
              <button
                onClick={() => onTrySample('tudor')}
                className="mt-4 w-full py-2 bg-dark-card hover:bg-[#C2A378]/10 text-gold border border-dark-border hover:border-gold/45 text-[10px] font-bold uppercase tracking-widest rounded transition-colors cursor-pointer font-sans"
              >
                Explorer
              </button>
            </div>

            {/* Card 4: Famille Martin */}
            <div className="bg-dark-panel border border-dark-border hover:border-gold/30 rounded-xl p-5 flex flex-col justify-between transition-all shadow-lg group">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#C2A378]/5 border border-dark-border flex items-center justify-center text-gold/80 mb-3 mx-auto">
                  <Users className="h-5 w-5 text-gold" />
                </div>
                <h3 className="text-sm font-bold text-gray-200 font-serif tracking-wide text-center">Famille Martin</h3>
                <p className="text-[11px] text-muted-text mt-1.5 leading-relaxed font-sans text-center">
                  Une famille classique moderne avec trois branches, idéale pour observer les couples et la navigation.
                </p>
              </div>
              <button
                onClick={() => onTrySample('dupont')}
                className="mt-4 w-full py-2 bg-dark-card hover:bg-[#C2A378]/10 text-gold border border-dark-border hover:border-gold/45 text-[10px] font-bold uppercase tracking-widest rounded transition-colors cursor-pointer font-sans"
              >
                Explorer
              </button>
            </div>
          </div>
        </section>

        {/* Partie 3 : Héberger votre propre arbre */}
        <section className="bg-gradient-to-br from-dark-panel to-dark-bg/85 border border-dark-border rounded-xl p-6 sm:p-10 shadow-2xl">
          <div className="grid md:grid-cols-12 gap-8 items-center font-sans">
            <div className="md:col-span-8 space-y-4 text-left">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-gold/10 border border-gold/40 rounded-full text-[9px] font-bold text-gold uppercase tracking-widest">
                <Share2 className="h-3 w-3" />
                <span>Hébergement Static-First</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-light text-white tracking-wide uppercase leading-tight">
                Hébergez votre propre Arbre en ligne
              </h2>
              <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
                Savez-vous que ce visualiseur peut devenir le site officiel de votre propre famille ? 
                En téléchargeant le projet et en y plaçant votre fichier GEDCOM, vous pouvez générer un site internet 100% statique, sans aucune base de données à administrer. Hébergez-le gratuitement sur GitHub Pages, Vercel ou Netlify, et partagez votre histoire en toute sécurité !
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col justify-center">
              <a
                href="https://github.com/david-fradin/gedcom-viewer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-gold border border-gold text-dark-bg hover:bg-transparent hover:text-gold text-xs font-bold uppercase tracking-widest rounded-lg shadow-xl hover:-translate-y-0.5 active:translate-y-0 transform transition-all cursor-pointer font-sans"
              >
                <Share2 className="h-4 w-4" />
                <span>Voir le projet GitHub</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Branding Info */}
      <footer className="mt-6 text-center text-[10px] text-zinc-500 uppercase tracking-widest font-sans max-w-5xl mx-auto w-full py-4 border-t border-dark-border bg-dark-panel rounded-b-lg">
        Visualiseur d'Arbre Généalogique local sécurisé. Aucun transfert externe de données.
      </footer>
    </div>
  );
}
