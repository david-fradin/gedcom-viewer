import { GenealogyData, Individual, Family } from './types';

export function parseGEDCOM(content: string): GenealogyData {
  const individuals: Record<string, Individual> = {};
  const families: Record<string, Family> = {};

  const lines = content.split(/\r?\n/);
  let currentId = '';
  let currentType: 'INDI' | 'FAM' | null = null;
  let currentEvent: 'BIRT' | 'DEAT' | 'MARR' | null = null;

  for (let line of lines) {
    line = line.trim();
    if (!line) continue;

    // GEDCOM lines are: LEVEL [ID] TAG [VALUE]
    // Example: "0 @I1@ INDI" or "1 NAME Jean /DUPONT/" or "1 BIRT"
    // Let's parse securely.
    const parts = line.split(/\s+/);
    if (parts.length < 2) continue;

    const level = parseInt(parts[0], 10);
    if (isNaN(level)) continue;

    let id = '';
    let tag = '';
    let value = '';

    // If second element is like @I1@, it is an ID
    if (parts[1].startsWith('@') && parts[1].endsWith('@')) {
      id = parts[1];
      tag = parts[2] ? parts[2].toUpperCase() : '';
      value = parts.slice(3).join(' ');
    } else {
      tag = parts[1].toUpperCase();
      value = parts.slice(2).join(' ');
    }

    if (level === 0) {
      currentEvent = null;
      if (tag === 'INDI' && id) {
        currentId = id;
        currentType = 'INDI';
        individuals[currentId] = {
          id: currentId,
          name: 'Inconnu',
          sex: 'U',
          familiesAsSpouse: [],
          familyAsChild: null,
        };
      } else if (tag === 'FAM' && id) {
        currentId = id;
        currentType = 'FAM';
        families[currentId] = {
          id: currentId,
          husbandId: null,
          wifeId: null,
          children: [],
        };
      } else {
        currentId = '';
        currentType = null;
      }
      continue;
    }

    if (!currentId) continue;

    if (currentType === 'INDI') {
      const ind = individuals[currentId];
      if (level === 1) {
        currentEvent = null;
        if (tag === 'NAME') {
          // Keep raw name but remove slashes for nice rendering
          ind.name = value.replace(/\//g, ' ').replace(/\s+/g, ' ').trim();
          
          // Separate surname & given name
          const surnameMatch = value.match(/\/([^\/]+)\//);
          if (surnameMatch) {
            ind.surname = surnameMatch[1].trim();
          }
          ind.givenName = value.replace(/\/([^\/]*)\//, '').replace(/\s+/g, ' ').trim();
          if (!ind.givenName && ind.name) {
            ind.givenName = ind.name;
          }
        } else if (tag === 'SEX') {
          const s = value.toUpperCase().trim();
          ind.sex = s.startsWith('M') ? 'M' : s.startsWith('F') ? 'F' : 'U';
        } else if (tag === 'BIRT') {
          currentEvent = 'BIRT';
        } else if (tag === 'DEAT') {
          currentEvent = 'DEAT';
        } else if (tag === 'FAMS') {
          const famId = value.trim();
          if (famId && !ind.familiesAsSpouse.includes(famId)) {
            ind.familiesAsSpouse.push(famId);
          }
        } else if (tag === 'FAMC') {
          const famId = value.trim();
          if (famId) {
            ind.familyAsChild = famId;
          }
        }
      } else if (level === 2 && currentEvent) {
        if (tag === 'DATE') {
          if (currentEvent === 'BIRT') ind.birthDate = value;
          else if (currentEvent === 'DEAT') ind.deathDate = value;
        } else if (tag === 'PLAC') {
          if (currentEvent === 'BIRT') ind.birthPlace = value;
          else if (currentEvent === 'DEAT') ind.deathPlace = value;
        }
      }
    } else if (currentType === 'FAM') {
      const fam = families[currentId];
      if (level === 1) {
        currentEvent = null;
        if (tag === 'HUSB') {
          fam.husbandId = value.trim();
        } else if (tag === 'WIFE') {
          fam.wifeId = value.trim();
        } else if (tag === 'CHIL') {
          const childId = value.trim();
          if (childId && !fam.children.includes(childId)) {
            fam.children.push(childId);
          }
        } else if (tag === 'MARR') {
          currentEvent = 'MARR';
        }
      } else if (level === 2 && currentEvent === 'MARR') {
        if (tag === 'DATE') {
          fam.marriageDate = value;
        } else if (tag === 'PLAC') {
          fam.marriagePlace = value;
        }
      }
    }
  }

  // Post-processing to compute parent IDs for individuals
  for (const person of Object.values(individuals)) {
    if (person.familyAsChild && families[person.familyAsChild]) {
      const fam = families[person.familyAsChild];
      person.fatherId = fam.husbandId;
      person.motherId = fam.wifeId;
    }
  }

  return { individuals, families };
}
