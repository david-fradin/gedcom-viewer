import React, { useState, useRef } from 'react';
import { GEDCOM_SAMPLES, Sample } from '../data/samples';
import { parseGEDCOM } from '../gedcomParser';
import { GenealogyData } from '../types';
import { Upload, FileText, Sparkles, BookOpen } from 'lucide-react';

interface GedcomUploaderProps {
  onDataParsed: (data: GenealogyData, fileName: string) => void;
}

export default function GedcomUploader({ onDataParsed }: GedcomUploaderProps) {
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
          setErrorMessage("Aucun individu valide n'a été trouvé dans ce fichier GEDCOM.");
          return;
        }
        onDataParsed(parsed, file.name);
      } catch (err) {
        setErrorMessage("Une erreur est survenue lors de la lecture du fichier GEDCOM. Vérifiez le format.");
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

  const selectSample = (sample: Sample) => {
    setErrorMessage(null);
    try {
      const parsed = parseGEDCOM(sample.content);
      onDataParsed(parsed, sample.name);
    } catch (err) {
      setErrorMessage("Une erreur s'est produite lors du chargement de l'exemple.");
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 font-serif" id="gedcom-uploader">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-light tracking-widest text-[#C2A378] sm:text-4xl mb-3 uppercase">
          Visualiseur de Généalogie GEDCOM
        </h1>
        <p className="max-w-xl mx-auto text-sm text-muted-text leading-relaxed font-sans">
          Explorez et analysez des arbres généalogiques au format standard GEDCOM avec une modélisation interactive et fluide sur 4 générations successives.
        </p>
      </div>

      {/* Main Drag-Drop Zone */}
      <div
        id="drop-zone"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative rounded-lg border-2 border-dashed p-10 text-center cursor-pointer transition-all duration-200 font-sans ${
          isDragging
            ? 'border-gold bg-dark-card/85 text-gold'
            : 'border-dark-border hover:border-gold/60 bg-dark-panel hover:bg-dark-card/40 shadow-xl'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInput}
          accept=".ged,.gedcom,text/plain"
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center">
          <div className="p-4 bg-dark-card rounded-full mb-4 text-gold border border-dark-border">
            <Upload className="h-8 w-8" />
          </div>
          <p className="text-lg font-light text-gray-200 mb-1 tracking-wide">
            Faites glisser votre fichier GEDCOM ici
          </p>
          <p className="text-xs text-muted-text mb-4">
            ou cliquez pour parcourir vos dossiers (.ged ou .gedcom)
          </p>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-semibold bg-dark-card text-gold uppercase tracking-widest border border-gold/20">
            Lecture 100% locale sécurisée
          </span>
        </div>
      </div>

      {errorMessage && (
        <div className="mt-4 p-4 bg-rose-950/40 border-l-4 border-rose-500 rounded text-rose-200 text-xs font-sans" id="error-message">
          {errorMessage}
        </div>
      )}

      {/* Static Samples */}
      <div className="mt-12 font-sans" id="samples-section">
        <div className="flex items-center space-x-2 text-[#C2A378] font-light mb-6">
          <Sparkles className="h-5 w-5 text-gold" />
          <h2 className="text-lg uppercase tracking-wider font-serif">Vous n'avez pas de fichier GEDCOM ? Essayez un exemple historique :</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {GEDCOM_SAMPLES.map((sample) => {
            const parsed = parseGEDCOM(sample.content);
            const indCount = Object.keys(parsed.individuals).length;
            const famCount = Object.keys(parsed.families).length;

            return (
              <div
                key={sample.id}
                id={`sample-card-${sample.id}`}
                onClick={() => selectSample(sample)}
                className="group relative flex flex-col justify-between bg-dark-panel border border-dark-border rounded-lg p-5 hover:border-gold hover:shadow-2xl transition-all cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 text-gold">
                    <BookOpen className="h-5 w-5 group-hover:scale-105 transition-transform" />
                  </div>
                  <h3 className="font-serif font-light text-gray-100 text-base mb-1.5 group-hover:text-gold transition-colors tracking-wide">
                    {sample.name}
                  </h3>
                  <p className="text-xs text-muted-text leading-relaxed mb-4">
                    {sample.description}
                  </p>
                </div>
                <div className="flex items-center space-x-3 text-dim-text text-[10px] font-mono border-t border-dark-border pt-3 uppercase tracking-wider">
                  <span>👤 {indCount} pers.</span>
                  <span>💍 {famCount} couples</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
