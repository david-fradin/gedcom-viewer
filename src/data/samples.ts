export interface Sample {
  id: string;
  name: string;
  description: string;
  content: string;
}

export const GEDCOM_SAMPLES: Sample[] = [
  {
    id: 'bonaparte',
    name: 'Maison Bonaparte (Napoléon Ier)',
    description: 'La généalogie de Napoléon Bonaparte, de ses ancêtres corses à ses descendants et frères/sœurs impériaux.',
    content: `0 HEAD
1 CHAR UTF-8
1 SUBM @SUBM1@
0 @SUBM1@ SUBM
1 NAME Archiviste Impérial
0 @I1@ INDI
1 NAME Napoléon /Bonaparte/
2 GIVN Napoléon
2 SURN Bonaparte
1 SEX M
1 BIRT
2 DATE 15 AUG 1769
2 PLAC Ajaccio, Corse, France
1 DEAT
2 DATE 5 MAY 1821
2 PLAC Longwood House, Sainte-Hélène
1 FAMS @F1@
1 FAMS @F2@
1 FAMC @F3@
0 @I2@ INDI
1 NAME Joséphine /de Beauharnais/
2 GIVN Joséphine
2 SURN de Beauharnais
1 SEX F
1 BIRT
2 DATE 23 JUN 1763
2 PLAC Les Trois-Îlets, Martinique
1 DEAT
2 DATE 29 MAY 1814
2 PLAC Rueil-Malmaison, France
1 FAMS @F1@
0 @I3@ INDI
1 NAME Marie-Louise /d'Autriches/
2 GIVN Marie-Louise
2 SURN d'Autriche
1 SEX F
1 BIRT
2 DATE 12 DEC 1791
2 PLAC Vienne, Autriche
1 DEAT
2 DATE 17 DEC 1847
2 PLAC Parme, Italie
1 FAMS @F2@
0 @I4@ INDI
1 NAME Napoléon II /Bonaparte/
2 GIVN Napoléon II
2 SURN Bonaparte
1 SEX M
1 BIRT
2 DATE 20 MAR 1811
2 PLAC Palais des Tuileries, Paris, France
1 DEAT
2 DATE 22 JUL 1832
2 PLAC Palais de Schönbrunn, Vienne, Autriche
1 FAMC @F2@
0 @I5@ INDI
1 NAME Carlo /Bonaparte/
2 GIVN Carlo
2 SURN Bonaparte
1 SEX M
1 BIRT
2 DATE 27 MAR 1746
2 PLAC Ajaccio, Corse
1 DEAT
2 DATE 24 FEB 1785
2 PLAC Montpellier, France
1 FAMS @F3@
1 FAMC @F4@
0 @I6@ INDI
1 NAME Letizia /Ramolino/
2 GIVN Letizia
2 SURN Ramolino
1 SEX F
1 BIRT
2 DATE 24 AUG 1750
2 PLAC Ajaccio, Corse
1 DEAT
2 DATE 2 FEB 1836
2 PLAC Rome, Italie
1 FAMS @F3@
1 FAMC @F5@
0 @I7@ INDI
1 NAME Giuseppe Maria /Buonaparte/
2 GIVN Giuseppe Maria
2 SURN Buonaparte
1 SEX M
1 BIRT
2 DATE 31 MAY 1713
2 PLAC Ajaccio, Corse
1 DEAT
2 DATE 13 DEC 1763
2 PLAC Ajaccio, Corse
1 FAMS @F4@
0 @I8@ INDI
1 NAME Maria Saveria /Paravicini/
2 GIVN Maria Saveria
2 SURN Paravicini
1 SEX F
1 BIRT
2 DATE 7 SEP 1715
2 PLAC Ajaccio, Corse
1 DEAT
2 DATE 1750
2 PLAC Ajaccio, Corse
1 FAMS @F4@
0 @I9@ INDI
1 NAME Giovanni Geronimo /Ramolino/
2 GIVN Giovanni Geronimo
2 SURN Ramolino
1 SEX M
1 BIRT
2 DATE 13 APR 1723
2 PLAC Ajaccio, Corse
1 DEAT
2 DATE 1755
2 PLAC Ajaccio, Corse
1 FAMS @F5@
0 @I10@ INDI
1 NAME Angela Maria /Pietrasanta/
2 GIVN Angela Maria
2 SURN Pietrasanta
1 SEX F
1 BIRT
2 DATE 1725
2 PLAC Ajaccio, Corse
1 DEAT
2 DATE 1790
2 PLAC Ajaccio, Corse
1 FAMS @F5@
0 @I11@ INDI
1 NAME Sebastiano Nicola /Buonaparte/
2 GIVN Sebastiano Nicola
2 SURN Buonaparte
1 SEX M
1 BIRT
2 DATE 29 SEP 1683
2 PLAC Ajaccio, Corse
1 DEAT
2 DATE 24 NOV 1760
2 PLAC Ajaccio, Corse
1 FAMS @F6@
0 @I12@ INDI
1 NAME Maria Anna /Tusoli/
2 GIVN Maria Anna
2 SURN Tusoli
1 SEX F
1 BIRT
2 DATE 1690
2 PLAC Bocognano, Corse
1 DEAT
2 DATE 17 SEP 1760
2 PLAC Ajaccio, Corse
1 FAMS @F6@
0 @I13@ INDI
1 NAME Joseph /Bonaparte/
2 GIVN Joseph
2 SURN Bonaparte
1 SEX M
1 BIRT
2 DATE 7 JAN 1768
2 PLAC Corte, Corse, France
1 DEAT
2 DATE 28 JUL 1844
2 PLAC Florence, Italie
1 FAMC @F3@
0 @I14@ INDI
1 NAME Louis /Bonaparte/
2 GIVN Louis
2 SURN Bonaparte
1 SEX M
1 BIRT
2 DATE 2 SEP 1778
2 PLAC Ajaccio, Corse, France
1 DEAT
2 DATE 25 JUL 1846
2 PLAC Livourne, Italie
1 FAMC @F3@
1 FAMS @F7@
0 @I15@ INDI
1 NAME Hortense /de Beauharnais/
2 GIVN Hortense
2 SURN de Beauharnais
1 SEX F
1 BIRT
2 DATE 10 APR 1783
2 PLAC Paris, France
1 DEAT
2 DATE 5 OCT 1837
2 PLAC Arenenberg, Suisse
1 FAMS @F7@
0 @I16@ INDI
1 NAME Napoléon III /Bonaparte/
2 GIVN Napoléon III
2 SURN Bonaparte
1 SEX M
1 BIRT
2 DATE 20 APR 1808
2 PLAC Paris, France
1 DEAT
2 DATE 9 JAN 1873
2 PLAC Chislehurst, Kent, Angleterre
1 FAMC @F7@
0 @I17@ INDI
1 NAME Lucien /Bonaparte/
2 GIVN Lucien
2 SURN Bonaparte
1 SEX M
1 BIRT
2 DATE 21 MAY 1775
2 PLAC Ajaccio, Corse, France
1 DEAT
2 DATE 29 JUN 1840
2 PLAC Viterbo, Italie
1 FAMC @F3@
0 @I18@ INDI
1 NAME Jérôme /Bonaparte/
2 GIVN Jérôme
2 SURN Bonaparte
1 SEX M
1 BIRT
2 DATE 15 NOV 1784
2 PLAC Ajaccio, Corse, France
1 DEAT
2 DATE 24 JUN 1860
2 PLAC Vilgénis, France
1 FAMC @F3@
0 @I19@ INDI
1 NAME Elisa /Bonaparte/
2 GIVN Elisa
2 SURN Bonaparte
1 SEX F
1 BIRT
2 DATE 3 JAN 1777
2 PLAC Ajaccio, Corse, France
1 DEAT
2 DATE 7 AUG 1820
2 PLAC Trieste, Italie
1 FAMC @F3@
0 @I20@ INDI
1 NAME Pauline /Bonaparte/
2 GIVN Pauline
2 SURN Bonaparte
1 SEX F
1 BIRT
2 DATE 20 OCT 1780
2 PLAC Ajaccio, Corse, France
1 DEAT
2 DATE 9 JUN 1825
2 PLAC Florence, Italie
1 FAMC @F3@
0 @I21@ INDI
1 NAME Caroline /Bonaparte/
2 GIVN Caroline
2 SURN Bonaparte
1 SEX F
1 BIRT
2 DATE 25 MAR 1782
2 PLAC Ajaccio, Corse, France
1 DEAT
2 DATE 18 MAY 1839
2 PLAC Florence, Italie
1 FAMC @F3@
0 @F1@ FAM
1 HUSB @I1@
1 WIFE @I2@
1 MARR
2 DATE 9 MAR 1796
2 PLAC Paris, France
0 @F2@ FAM
1 HUSB @I1@
1 WIFE @I3@
1 CHIL @I4@
1 MARR
2 DATE 2 APR 1810
2 PLAC Paris, France
0 @F3@ FAM
1 HUSB @I5@
1 WIFE @I6@
1 CHIL @I13@
1 CHIL @I1@
1 CHIL @I17@
1 CHIL @I19@
1 CHIL @I14@
1 CHIL @I20@
1 CHIL @I21@
1 CHIL @I18@
1 MARR
2 DATE 2 JUN 1764
2 PLAC Ajaccio, Corse
0 @F4@ FAM
1 HUSB @I7@
1 WIFE @I8@
1 CHIL @I5@
1 MARR
2 DATE 5 MAR 1743
2 PLAC Ajaccio, Corse
0 @F5@ FAM
1 HUSB @I9@
1 WIFE @I10@
1 CHIL @I6@
1 MARR
2 DATE 1748
2 PLAC Ajaccio, Corse
0 @F6@ FAM
1 HUSB @I11@
1 WIFE @I12@
1 CHIL @I7@
1 MARR
2 DATE 17 DEC 1708
2 PLAC Ajaccio, Corse
0 @F7@ FAM
1 HUSB @I14@
1 WIFE @I15@
1 CHIL @I16@
1 MARR
2 DATE 4 JAN 1802
2 PLAC Paris, France
`,
  },
  {
    id: 'tudor',
    name: 'Maison Tudor (Henry VIII)',
    description: 'La célèbre dynastie royale élisabéthaine d\'Angleterre, idéale pour observer les mariages multiples.',
    content: `0 HEAD
1 CHAR UTF-8
0 @I201@ INDI
1 NAME Henry VII /Tudor/
2 GIVN Henry VII
2 SURN Tudor
1 SEX M
1 BIRT
2 DATE 28 JAN 1457
2 PLAC Château de Pembroke, Pays de Galles
1 DEAT
2 DATE 21 APR 1509
2 PLAC Palais de Richmond, Surrey, Angleterre
1 FAMS @F201@
0 @I202@ INDI
1 NAME Elizabeth /of York/
2 GIVN Elizabeth
2 SURN of York
1 SEX F
1 BIRT
2 DATE 11 FEB 1466
2 PLAC Palais de Westminster, Londres
1 DEAT
2 DATE 11 FEB 1503
2 PLAC Tour de Londres, Angleterre
1 FAMS @F201@
0 @I203@ INDI
1 NAME Henry VIII /Tudor/
2 GIVN Henry VIII
2 SURN Tudor
1 SEX M
1 BIRT
2 DATE 28 JUN 1491
2 PLAC Palais de Placentia, Greenwich, Angleterre
1 DEAT
2 DATE 28 JAN 1547
2 PLAC Palais de Whitehall, Londres, Angleterre
1 FAMC @F201@
1 FAMS @F202@
1 FAMS @F203@
1 FAMS @F204@
1 FAMS @F205@
1 FAMS @F206@
1 FAMS @F207@
0 @I204@ INDI
1 NAME Catherine /of Aragon/
2 GIVN Catherine
2 SURN of Aragon
1 SEX F
1 BIRT
2 DATE 16 DEC 1485
2 PLAC Palais de l'Archevêque, Alcalá de Henares, Espagne
1 DEAT
2 DATE 7 JAN 1536
2 PLAC Château de Kimbolton, Huntingdonshire, Angleterre
1 FAMS @F202@
0 @I205@ INDI
1 NAME Mary I /Tudor/
2 GIVN Mary I
2 SURN Tudor
1 SEX F
1 BIRT
2 DATE 18 FEB 1516
2 PLAC Palais de Placentia, Greenwich, Angleterre
1 DEAT
2 DATE 17 NOV 1558
2 PLAC Palais de St James, Londres, Angleterre
1 FAMC @F202@
0 @I206@ INDI
1 NAME Anne /Boleyn/
2 GIVN Anne
2 SURN Boleyn
1 SEX F
1 BIRT
2 DATE 1501
2 PLAC Blickling Hall, Norfolk, Angleterre
1 DEAT
2 DATE 19 MAY 1536
2 PLAC Tour de Londres, Angleterre
1 FAMS @F203@
0 @I207@ INDI
1 NAME Elizabeth I /Tudor/
2 GIVN Elizabeth I
2 SURN Tudor
1 SEX F
1 BIRT
2 DATE 7 SEP 1533
2 PLAC Palais de Placentia, Greenwich, Angleterre
1 DEAT
2 DATE 24 MAR 1603
2 PLAC Palais de Richmond, Surrey, Angleterre
1 FAMC @F203@
0 @I208@ INDI
1 NAME Jane /Seymour/
2 GIVN Jane
2 SURN Seymour
1 SEX F
1 BIRT
2 DATE 1508
2 PLAC Wulfhall, Wiltshire, Angleterre
1 DEAT
2 DATE 24 OCT 1537
2 PLAC Palais de Hampton Court, Londres, Angleterre
1 FAMS @F204@
0 @I209@ INDI
1 NAME Edward VI /Tudor/
2 GIVN Edward VI
2 SURN Tudor
1 SEX M
1 BIRT
2 DATE 12 OCT 1537
2 PLAC Palais de Hampton Court, Londres, Angleterre
1 DEAT
2 DATE 6 JUL 1553
2 PLAC Palais de Placentia, Greenwich, Angleterre
1 FAMC @F204@
0 @I210@ INDI
1 NAME Margaret /Tudor/
2 GIVN Margaret
2 SURN Tudor
1 SEX F
1 BIRT
2 DATE 28 NOV 1489
2 PLAC Palais de Westminster, Londres
1 DEAT
2 DATE 18 OCT 1541
2 PLAC Château de Methven, Perthshire, Écosse
1 FAMC @F201@
0 @F201@ FAM
1 HUSB @I201@
1 WIFE @I202@
1 CHIL @I210@
1 CHIL @I203@
1 MARR
2 DATE 18 JAN 1486
2 PLAC Abbaye de Westminster, Londres, Angleterre
0 @F202@ FAM
1 HUSB @I203@
1 WIFE @I204@
1 CHIL @I205@
1 MARR
2 DATE 11 JUN 1509
2 PLAC Greenwich, Angleterre
0 @F203@ FAM
1 HUSB @I203@
1 WIFE @I206@
1 CHIL @I207@
1 MARR
2 DATE 25 JAN 1533
2 PLAC Palais de Westminster, Londres, Angleterre
0 @F204@ FAM
1 HUSB @I203@
1 WIFE @I208@
1 CHIL @I209@
1 MARR
2 DATE 30 MAY 1536
2 PLAC Palais de Whitehall, Londres, Angleterre
0 @I211@ INDI
1 NAME Anne /de Clèves/
2 GIVN Anne
2 SURN de Clèves
1 SEX F
1 BIRT
2 DATE 22 SEP 1515
2 PLAC Düsseldorf
1 DEAT
2 DATE 16 JUL 1557
2 PLAC Chelsea, Londres, Angleterre
1 FAMS @F205@
0 @I212@ INDI
1 NAME Catherine /Howard/
2 GIVN Catherine
2 SURN Howard
1 SEX F
1 BIRT
2 DATE 1523
2 PLAC Londres, Angleterre
1 DEAT
2 DATE 13 FEB 1542
2 PLAC Tour de Londres, Angleterre
1 FAMS @F206@
0 @I213@ INDI
1 NAME Catherine /Parr/
2 GIVN Catherine
2 SURN Parr
1 SEX F
1 BIRT
2 DATE 1512
2 PLAC Londres, Angleterre
1 DEAT
2 DATE 5 SEP 1548
2 PLAC Sudeley Castle, Gloucestershire, Angleterre
1 FAMS @F207@
0 @F205@ FAM
1 HUSB @I203@
1 WIFE @I211@
1 MARR
2 DATE 6 JAN 1540
2 PLAC Palais de Placentia, Greenwich, Angleterre
0 @F206@ FAM
1 HUSB @I203@
1 WIFE @I212@
1 MARR
2 DATE 28 JUL 1540
2 PLAC Palais d'Oatlands, Surrey, Angleterre
0 @F207@ FAM
1 HUSB @I203@
1 WIFE @I213@
1 MARR
2 DATE 12 JUL 1543
2 PLAC Palais de Hampton Court, Londres, Angleterre
`,
  },
  {
    id: 'dupont',
    name: 'Famille Martin (Exemple)',
    description: 'Une famille classique moderne avec trois branches, utile pour attester des couples simples et de la structure.',
    content: `0 HEAD
1 CHAR UTF-8
0 @I301@ INDI
1 NAME Pierre /Martin/
2 GIVN Pierre
2 SURN Martin
1 SEX M
1 BIRT
2 DATE 12 MAR 1930
2 PLAC Bordeaux, France
1 DEAT
2 DATE 4 FEB 2015
2 PLAC Toulouse, France
1 FAMS @F301@
1 FAMS @F305@
1 FAMC @F302@
0 @I302@ INDI
1 NAME Marie /Dubois/
2 GIVN Marie
2 SURN Dubois
1 SEX F
1 BIRT
2 DATE 5 MAY 1935
2 PLAC Libourne, France
1 DEAT
2 DATE 18 NOV 2021
2 PLAC Bordeaux, France
1 FAMS @F301@
1 FAMC @F303@
0 @I303@ INDI
1 NAME Thomas /Martin/
2 GIVN Thomas
2 SURN Martin
1 SEX M
1 BIRT
2 DATE 18 DEC 1962
2 PLAC Bordeaux, France
1 FAMS @F304@
1 FAMC @F301@
0 @I304@ INDI
1 NAME Alice /Martin/
2 GIVN Alice
2 SURN Martin
1 SEX F
1 BIRT
2 DATE 22 JUL 1965
2 PLAC Bordeaux, France
1 FAMC @F301@
0 @I305@ INDI
1 NAME Henri /Martin/
2 GIVN Henri
2 SURN Martin
1 SEX M
1 BIRT
2 DATE 1 SEP 1898
2 PLAC Cenon, France
1 DEAT
2 DATE 11 JUN 1978
2 PLAC Bordeaux, France
1 FAMS @F302@
0 @I306@ INDI
1 NAME Jeanne /Vincent/
2 GIVN Jeanne
2 SURN Vincent
1 SEX F
1 BIRT
2 DATE 15 NOV 1905
2 PLAC Bordeaux, France
1 DEAT
2 DATE 23 AUG 1994
2 PLAC Bordeaux, France
1 FAMS @F302@
0 @I307@ INDI
1 NAME Charles /Dubois/
2 GIVN Charles
2 SURN Dubois
1 SEX M
1 BIRT
2 DATE 4 OCT 1902
2 PLAC Paris, France
1 DEAT
2 DATE 12 SEP 1980
2 PLAC Bordeaux, France
1 FAMS @F303@
0 @I308@ INDI
1 NAME Louise /Moreau/
2 GIVN Louise
2 SURN Moreau
1 SEX F
1 BIRT
2 DATE 8 JAN 1910
2 PLAC Nantes, France
1 DEAT
2 DATE 30 NOV 2005
2 PLAC Pessac, France
1 FAMS @F303@
0 @I309@ INDI
1 NAME Sophie /Martin/
2 GIVN Sophie
2 SURN Martin
1 SEX F
1 BIRT
2 DATE 5 JUN 1993
2 PLAC Toulouse, France
1 FAMC @F304@
0 @I310@ INDI
1 NAME Julie /Leroy/
2 GIVN Julie
2 SURN Leroy
1 SEX F
1 BIRT
2 DATE 12 DEC 1968
2 PLAC Castres, France
1 FAMS @F304@
0 @F301@ FAM
1 HUSB @I301@
1 WIFE @I302@
1 CHIL @I303@
1 CHIL @I304@
1 MARR
2 DATE 15 OCT 1955
2 PLAC Bordeaux, France
0 @F302@ FAM
1 HUSB @I305@
1 WIFE @I306@
1 CHIL @I301@
1 MARR
2 DATE 20 JUN 1925
2 PLAC Bordeaux, France
0 @F303@ FAM
1 HUSB @I307@
1 WIFE @I308@
1 CHIL @I302@
1 MARR
2 DATE 10 APR 1932
2 PLAC Paris, France
0 @F304@ FAM
1 HUSB @I303@
1 WIFE @I310@
1 CHIL @I309@
1 MARR
2 DATE 12 JUN 1990
2 PLAC Toulouse, France
0 @I311@ INDI
1 NAME Françoise /Petit/
2 GIVN Françoise
2 SURN Petit
1 SEX F
1 BIRT
2 DATE 25 APR 1938
2 PLAC Bordeaux, France
1 DEAT
2 DATE 14 MAR 2018
2 PLAC Toulouse, France
1 FAMS @F305@
0 @I312@ INDI
1 NAME Jean /Martin/
2 GIVN Jean
2 SURN Martin
1 SEX M
1 BIRT
2 DATE 10 MAY 1970
2 PLAC Bordeaux, France
1 FAMC @F305@
0 @I313@ INDI
1 NAME Paul /Martin/
2 GIVN Paul
2 SURN Martin
1 SEX M
1 BIRT
2 DATE 14 MAR 1972
2 PLAC Bordeaux, France
1 FAMC @F305@
0 @I314@ INDI
1 NAME Claire /Martin/
2 GIVN Claire
2 SURN Martin
1 SEX F
1 BIRT
2 DATE 18 JAN 1975
2 PLAC Bordeaux, France
1 FAMC @F305@
0 @F305@ FAM
1 HUSB @I301@
1 WIFE @I311@
1 CHIL @I312@
1 CHIL @I313@
1 CHIL @I314@
1 MARR
2 DATE 20 MAR 1969
2 PLAC Toulouse, France
`,
  },
];
