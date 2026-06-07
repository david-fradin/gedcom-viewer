import React, { useState, useMemo } from 'react';
import { Individual } from '../types';
import { Search, Sparkle, MapPin, User, X, ChevronLeft } from 'lucide-react';

interface SearchViewProps {
  individuals: Record<string, Individual>;
  onSelectIndividual: (id: string) => void;
  currentFocusId: string;
  onCollapse: () => void;
}

export default function SearchView({ individuals, onSelectIndividual, currentFocusId, onCollapse }: SearchViewProps) {
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const list = Object.values(individuals);
    if (!trimmed) return list.slice(0, 10); // Display first 10 individuals initially

    return list.filter((ind) => {
      // Name search
      const nameMatch = ind.name.toLowerCase().includes(trimmed);

      // Place search
      const birthPlaceMatch = ind.birthPlace?.toLowerCase().includes(trimmed) || false;
      const deathPlaceMatch = ind.deathPlace?.toLowerCase().includes(trimmed) || false;

      // Date search
      const birthDateMatch = ind.birthDate?.toLowerCase().includes(trimmed) || false;
      const deathDateMatch = ind.deathDate?.toLowerCase().includes(trimmed) || false;

      return nameMatch || birthPlaceMatch || deathPlaceMatch || birthDateMatch || deathDateMatch;
    });
  }, [individuals, query]);

  return (
    <div className="flex flex-col h-full bg-dark-panel border-r border-dark-border w-80 shrink-0" id="search-view-container">
      {/* Search Header and Input */}
      <div className="p-4 bg-dark-panel border-b border-dark-border">
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="search-input" className="block text-[10px] font-sans uppercase tracking-[0.2em] text-[#C2A378] leading-none font-medium">
            Rechercher un individu
          </label>
          <button
            id="collapse-search-btn"
            onClick={onCollapse}
            className="text-dim-text hover:text-gold p-1 rounded hover:bg-dark-subcard transition-colors cursor-pointer flex items-center justify-center"
            title="Masquer la recherche"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
        <div className="relative font-sans">
          <input
            id="search-input"
            type="text"
            placeholder="Nom, date, lieu..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-8 py-2 border border-dark-border rounded bg-dark-subcard text-sm text-gray-100 focus:outline-hidden focus:border-gold placeholder:text-dim-text transition-all"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-dim-text" />
          {query && (
            <button
              id="clear-search-btn"
              onClick={() => setQuery('')}
              className="absolute right-3 top-2.5 text-muted-text hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {query && (
          <p className="text-[10px] uppercase font-sans tracking-widest text-[#707078] mt-2.5">
            {searchResults.length} résultats trouvés
          </p>
        )}
      </div>

      {/* Results List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {searchResults.length === 0 ? (
          <div className="text-center py-8 text-dim-text text-xs uppercase tracking-widest font-sans">
            Aucun individu correspondant
          </div>
        ) : (
          searchResults.map((ind) => {
            const isFocused = ind.id === currentFocusId;
            return (
              <button
                key={ind.id}
                id={`search-result-${ind.id}`}
                onClick={() => onSelectIndividual(ind.id)}
                className={`w-full text-left p-3 rounded transition-all border outline-hidden ${
                  isFocused
                    ? 'bg-dark-card border-gold text-white shadow-xl'
                    : 'bg-dark-subcard hover:bg-dark-card border-dark-border text-gray-200 hover:border-gold/30'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className={`text-[12px] font-mono font-bold px-2 py-0.5 rounded shrink-0 mr-2.5 uppercase tracking-wider ${
                    isFocused 
                      ? 'bg-gold text-dark-bg border border-gold' 
                      : ind.sex === 'M' 
                        ? 'bg-blue-950/40 text-blue-300 border border-blue-900/40' 
                        : ind.sex === 'F' 
                          ? 'bg-pink-950/40 text-pink-300 border border-pink-900/40' 
                          : 'bg-dark-card text-muted-text border border-dark-border'
                  }`}>
                    {ind.sex === 'M' ? '♂' : ind.sex === 'F' ? '♀' : '•'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif font-light text-sm truncate tracking-wide">
                      {ind.givenName} <span className="uppercase font-medium text-gold">{ind.surname}</span>
                    </h4>
                  </div>
                </div>

                {/* Subtitle details */}
                <div className={`mt-2.5 text-[11px] font-sans space-y-1 ${isFocused ? 'text-gray-300' : 'text-muted-text'}`}>
                  {/* Birth */}
                  {(ind.birthDate || ind.birthPlace) && (
                    <div className="flex items-center space-x-1.5 truncate">
                      <Sparkle className="h-3 w-3 shrink-0 opacity-65 text-gold" />
                      <span>{ind.birthDate || 'Date inconnue'}</span>
                      {ind.birthPlace && (
                        <>
                          <span className="opacity-40">•</span>
                          <MapPin className="h-3 w-3 shrink-0 opacity-60 text-gold" />
                          <span className="truncate">{ind.birthPlace}</span>
                        </>
                      )}
                    </div>
                  )}

                  {/* Death */}
                  {(ind.deathDate || ind.deathPlace) && (
                    <div className="flex items-center space-x-1.5 truncate">
                      <span className="text-[10px] font-bold shrink-0 opacity-60 text-gold font-mono">†</span>
                      <span>{ind.deathDate || 'Date inconnue'}</span>
                      {ind.deathPlace && (
                        <>
                          <span className="opacity-40">•</span>
                          <MapPin className="h-3 w-3 shrink-0 opacity-60 text-gold" />
                          <span className="truncate">{ind.deathPlace}</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
