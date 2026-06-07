export interface Individual {
  id: string;
  name: string;
  givenName?: string;
  surname?: string;
  sex: 'M' | 'F' | 'U';
  birthDate?: string;
  birthPlace?: string;
  deathDate?: string;
  deathPlace?: string;
  familiesAsSpouse: string[];
  familyAsChild: string | null;
  fatherId?: string | null;
  motherId?: string | null;
}

export interface Family {
  id: string;
  husbandId: string | null;
  wifeId: string | null;
  children: string[];
  marriageDate?: string;
  marriagePlace?: string;
}

export interface GenealogyData {
  individuals: Record<string, Individual>;
  families: Record<string, Family>;
}
