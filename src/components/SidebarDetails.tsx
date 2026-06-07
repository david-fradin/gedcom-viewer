import React from 'react';
import { Individual, GenealogyData } from '../types';
import { Heart, MapPin, Users, ChevronRight, X, Baby, Sparkle } from 'lucide-react';
import { formatGedcomDate } from '../utils';

interface SidebarDetailsProps {
  individualId: string;
  data: GenealogyData;
  onSelectIndividual: (id: string) => void;
  onClose: () => void;
  onSetPivot: (id: string) => void;
}

export default function SidebarDetails({
  individualId,
  data,
  onSelectIndividual,
  onClose,
  onSetPivot,
}: SidebarDetailsProps) {
  const { individuals, families } = data;
  const individual = individuals[individualId];

  if (!individual) {
    return (
      <div className="p-6 text-slate-400 text-center" id="empty-sidebar">
        Veuillez sélectionner un individu
      </div>
    );
  }

  // Calculate life span and age
  const birthYear = individual.birthDate ? parseInt(individual.birthDate.match(/\d{4}/)?.[0] || '', 10) : null;
  const deathYear = individual.deathDate ? parseInt(individual.deathDate.match(/\d{4}/)?.[0] || '', 10) : null;
  let computedAge: number | null = null;
  if (birthYear && deathYear) {
    computedAge = deathYear - birthYear;
  } else if (birthYear && !individual.deathDate) {
    // Treat as living if born less than 110 years ago
    const currentYear = new Date().getFullYear();
    if (currentYear - birthYear < 110) {
      computedAge = currentYear - birthYear;
    }
  }

  // Parents
  const father = individual.fatherId ? individuals[individual.fatherId] : null;
  const mother = individual.motherId ? individuals[individual.motherId] : null;

  // Siblings
  let siblings: Individual[] = [];
  if (individual.familyAsChild && families[individual.familyAsChild]) {
    const parentFamily = families[individual.familyAsChild];
    siblings = parentFamily.children
      .filter((childId) => childId !== individualId)
      .map((childId) => individuals[childId])
      .filter(Boolean);
  }

  // Families as spouse/partner
  const spouseFamilies = individual.familiesAsSpouse
    .map((famId) => families[famId])
    .filter(Boolean);

  return (
    <div className="w-96 bg-[#111115]/97 backdrop-blur-md border-l border-dark-border h-full flex flex-col shadow-2xl z-20 shrink-0 font-serif overflow-hidden animate-in slide-in-from-right duration-250" id="sidebar-details-root">
      {/* Header */}
      <div className="relative px-5 py-3.5 border-b border-dark-border flex items-center justify-between bg-dark-subcard/40 shrink-0">
        <div className="flex flex-col min-w-0 pr-2">
          <div className="flex items-center space-x-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded font-mono text-[14px] leading-none font-bold ${
              individual.sex === 'M'
                ? 'bg-blue-950/45 text-blue-300 border border-blue-900/30'
                : individual.sex === 'F'
                  ? 'bg-pink-950/45 text-pink-300 border border-pink-900/30'
                  : 'bg-dark-card text-muted-text border border-dark-border'
            }`}>
              {individual.sex === 'M' ? '♂' : individual.sex === 'F' ? '♀' : '•'}
            </span>
          </div>
          <h2 className="text-base font-light text-gray-100 leading-tight mt-2 flex items-center flex-wrap gap-x-1.5 min-w-0">
            <span className="font-serif font-light">{individual.givenName}</span>
            <span className="uppercase tracking-wide text-gold font-medium">{individual.surname}</span>
          </h2>
        </div>
        
        <button
          id="close-sidebar-btn"
          onClick={onClose}
          className="p-1.5 rounded bg-dark-card text-dim-text hover:text-gold border border-dark-border hover:border-gold transition-colors cursor-pointer flex items-center justify-center shrink-0 self-start"
          title="Fermer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Main Content Area: Scrollable vertical stack */}
      <div className="flex-1 overflow-y-auto px-5 py-2 flex flex-col divide-y divide-dark-border/30 leading-normal" id="sidebar-details-body">
        
        {/* Column 1: Parents & Siblings */}
        <div className="space-y-3 py-4" id="family-origin-section">
          {/* Parents */}
          <div>
            <h3 className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-[#C2A378] mb-2">Parents</h3>
            <div className="flex flex-col gap-2 font-sans">
              {father ? (
                <button
                  id="father-link"
                  onClick={() => onSelectIndividual(father.id)}
                  className="text-left p-2 bg-dark-subcard hover:bg-dark-card rounded border border-dark-border text-xs text-gray-200 transition-colors cursor-pointer truncate"
                >
                  <span className="text-[9px] font-bold text-blue-400 block uppercase tracking-wide">Père</span>
                  <p className="font-serif font-light text-[12px] truncate mt-0.5 text-gray-100">{father.givenName} {father.surname}</p>
                </button>
              ) : (
                <div className="p-2 bg-dark-subcard/40 border border-dark-border/60 rounded text-xs text-dim-text">
                  <span className="text-[9px] block font-semibold text-dim-text uppercase tracking-wide">Père</span>
                  <p className="mt-0.5 text-[11px] italic">Non renseigné</p>
                </div>
              )}

              {mother ? (
                <button
                  id="mother-link"
                  onClick={() => onSelectIndividual(mother.id)}
                  className="text-left p-2 bg-dark-subcard hover:bg-dark-card rounded border border-dark-border text-xs text-gray-200 transition-colors cursor-pointer truncate"
                >
                  <span className="text-[9px] font-bold text-pink-400 block uppercase tracking-wide">Mère</span>
                  <p className="font-serif font-light text-[12px] truncate mt-0.5 text-gray-100">{mother.givenName} {mother.surname}</p>
                </button>
              ) : (
                <div className="p-2 bg-dark-subcard/40 border border-dark-border/60 rounded text-xs text-dim-text">
                  <span className="text-[9px] block font-semibold text-dim-text uppercase tracking-wide">Mère</span>
                  <p className="mt-0.5 text-[11px] italic">Non renseignée</p>
                </div>
              )}
            </div>
          </div>

          {/* Siblings */}
          {siblings.length > 0 && (
            <div>
              <h3 className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-[#C2A378] mb-1.5 flex items-center space-x-1">
                <Users className="h-3.5 w-3.5 text-gold" />
                <span>Fratrie ({siblings.length})</span>
              </h3>
              <div className="max-h-24 overflow-y-auto space-y-1 bg-dark-subcard p-1.5 rounded border border-dark-border">
                {siblings.map((sib) => (
                  <button
                    key={sib.id}
                    id={`sibling-${sib.id}`}
                    onClick={() => onSelectIndividual(sib.id)}
                    className="w-full text-left text-xs hover:bg-dark-card p-1.5 rounded flex items-center justify-between transition-all border border-transparent hover:border-gold/20 font-sans cursor-pointer"
                  >
                    <span className="font-light font-serif text-[12px] truncate text-gray-200">
                      {sib.sex === 'M' ? '👦' : sib.sex === 'F' ? '👧' : '👤'} {sib.givenName} {sib.surname}
                    </span>
                    <ChevronRight className="h-3 w-3 text-dim-text shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Column 2: Vital Stats (Événements de vie) */}
        <div className="space-y-3 py-4" id="vital-stats-section">
          <h3 className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-[#C2A378]">Événements de vie</h3>

          {/* Birth Info */}
          <div className="flex items-start space-x-3 bg-dark-subcard p-2.5 rounded border border-dark-border">
            <Sparkle className="h-4 w-4 text-gold shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0 font-sans">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[9px] uppercase tracking-wider text-dim-text font-semibold whitespace-nowrap">Naissance</span>
                <span className="text-xs font-light text-gray-200 font-serif text-right truncate">
                  {formatGedcomDate(individual.birthDate) || 'Date non renseignée'}
                </span>
              </div>
              {individual.birthPlace && (
                <p className="text-[11px] text-muted-text flex items-center mt-1 truncate animate-fade-in border-t border-dark-border/20 pt-1">
                  <MapPin className="h-3 w-3 inline mr-1 opacity-70 text-gold shrink-0" />
                  <span className="truncate" title={individual.birthPlace}>{individual.birthPlace}</span>
                </p>
              )}
            </div>
          </div>

          {/* Death Info */}
          <div className="flex items-start space-x-3 bg-dark-subcard p-2.5 rounded border border-dark-border">
            <svg className="h-4 w-4 text-gold shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="2" x2="12" y2="22" />
              <line x1="5" y1="9" x2="19" y2="9" />
            </svg>
            <div className="flex-1 min-w-0 font-sans">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[9px] uppercase tracking-wider text-dim-text font-semibold whitespace-nowrap">
                  Décès {computedAge !== null ? `(${computedAge} ans)` : ''}
                </span>
                <span className="text-xs font-light text-gray-200 font-serif text-right truncate">
                  {formatGedcomDate(individual.deathDate) || (birthYear && (new Date().getFullYear() - birthYear >= 110) ? 'Présumé décédé' : 'Vivant(e) ou inconnu')}
                </span>
              </div>
              {individual.deathPlace && (
                <p className="text-[11px] text-muted-text flex items-center mt-1 truncate animate-fade-in border-t border-dark-border/20 pt-1">
                  <MapPin className="h-3 w-3 inline mr-1 opacity-70 text-gold shrink-0" />
                  <span className="truncate" title={individual.deathPlace}>{individual.deathPlace}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Column 3: Spouses & Children, with distinct water-drop icons for cities */}
        <div className="space-y-3 py-4" id="unions-section">
          <h3 className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-[#C2A378]">Unions & Enfants</h3>
          {spouseFamilies.length > 0 ? (
            spouseFamilies.map((fam) => {
              const spouseId = fam.husbandId === individualId ? fam.wifeId : fam.husbandId;
              const spouse = spouseId ? individuals[spouseId] : null;

              return (
                <div key={fam.id} className="border border-dark-border rounded bg-dark-subcard p-3 space-y-2.5 shadow-md">
                  <div className="flex items-center justify-between text-rose-450 border-b border-dark-border pb-1.5">
                    <div className="flex items-center space-x-1.5">
                      <Heart className="h-3.5 w-3.5 fill-current text-rose-500" />
                      <span className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#C2A378]">Mariage</span>
                    </div>
                    {fam.marriageDate ? (
                      <span className="text-[10px] text-gray-300 font-sans">{formatGedcomDate(fam.marriageDate)}</span>
                    ) : (
                      <span className="text-[10px] text-gray-500 italic font-sans font-normal">date inconnue</span>
                    )}
                  </div>

                  {spouse ? (
                    <button
                      id={`spouse-${spouse.id}`}
                      onClick={() => onSelectIndividual(spouse.id)}
                      className="w-full text-left flex items-center justify-between py-1 px-1.5 hover:bg-dark-card rounded group transition-all cursor-pointer"
                    >
                      <span className="font-light text-xs text-gray-100 truncate tracking-wide">
                        Conjoint(e) : {spouse.givenName} {spouse.surname}
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-dim-text group-hover:text-gold transition-colors shrink-0" />
                    </button>
                  ) : (
                    <p className="text-[11px] text-dim-text italic px-1 font-sans">Autre conjoint</p>
                  )}

                  {fam.marriagePlace && (
                    <p className="text-[11px] text-muted-text flex items-center pl-1 truncate font-sans">
                      <MapPin className="h-3 w-3 inline mr-1 opacity-70 text-gold shrink-0" />
                      <span className="truncate" title={fam.marriagePlace}>{fam.marriagePlace}</span>
                    </p>
                  )}

                  {fam.children.length > 0 && (
                    <div className="space-y-1 pt-1 border-t border-dark-border/40">
                      <span className="text-[8.5px] font-sans font-bold uppercase tracking-widest text-muted-text block px-1 flex items-center space-x-1">
                        <Baby className="h-3 w-3 text-gold" />
                        <span>Enfants ({fam.children.length})</span>
                      </span>
                      <div className="grid grid-cols-1 gap-1 font-sans">
                        {fam.children.map((childId) => {
                          const child = individuals[childId];
                          if (!child) return null;
                          return (
                            <button
                              key={childId}
                              id={`child-${childId}`}
                              onClick={() => {
                                onSelectIndividual(childId);
                              }}
                              className="w-full text-left text-[11px] bg-dark-card/60 hover:bg-dark-card border border-dark-border/40 hover:border-gold/35 text-gray-200 px-2 py-1 rounded flex items-center justify-between transition-colors cursor-pointer"
                            >
                              <div className="flex items-center space-x-1.5 truncate">
                                <span className={child.sex === 'M' ? 'text-blue-400' : 'text-pink-400'}>
                                  {child.sex === 'M' ? '♂' : '♀'}
                                </span>
                                <span className="font-light truncate font-serif text-gray-150">{child.givenName} {child.surname}</span>
                              </div>
                              <ChevronRight className="h-3 w-3 text-[#505058] shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="text-xs text-dim-text italic font-sans py-2">Aucune union enregistrée</p>
          )}
        </div>

      </div>
    </div>
  );
}
