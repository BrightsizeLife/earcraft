export interface NoteSymbol {
  id: string;
  name: string;
  svgPath: string;
}

export const NOTE_SYMBOLS: Record<string, NoteSymbol> = {
  nC:  { id: 'nC',  name: 'Circle',   svgPath: '/symbols/notes/c.svg' },
  nCs: { id: 'nCs', name: 'Star',     svgPath: '/symbols/notes/cs.svg' },
  nD:  { id: 'nD',  name: 'Square',   svgPath: '/symbols/notes/d.svg' },
  nDs: { id: 'nDs', name: 'Triangle', svgPath: '/symbols/notes/ds.svg' },
  nE:  { id: 'nE',  name: 'Diamond',  svgPath: '/symbols/notes/e.svg' },
  nF:  { id: 'nF',  name: 'Heart',    svgPath: '/symbols/notes/f.svg' },
  nFs: { id: 'nFs', name: 'Pentagon', svgPath: '/symbols/notes/fs.svg' },
  nG:  { id: 'nG',  name: 'Hexagon',  svgPath: '/symbols/notes/g.svg' },
  nGs: { id: 'nGs', name: 'Octagon',  svgPath: '/symbols/notes/gs.svg' },
  nA:  { id: 'nA',  name: 'Moon',     svgPath: '/symbols/notes/a.svg' },
  nAs: { id: 'nAs', name: 'Cloud',    svgPath: '/symbols/notes/as.svg' },
  nB:  { id: 'nB',  name: 'Cross',    svgPath: '/symbols/notes/b.svg' },
};

export const ALL_SYMBOLS = Object.values(NOTE_SYMBOLS);
