export type Genere =
  | 'AZIONE' | 'DRAMMATICO' | 'COMMEDIA' | 'THRILLER' | 'HORROR'
  | 'SCI_FI' | 'ROMANTICO' | 'ANIMAZIONE' | 'DOCUMENTARIO' | 'ALTRO';

export type StatoVisione = 'DA_VEDERE' | 'IN_VISIONE' | 'VISTO';

export interface Film {
  id?: string;
  titolo: string;
  regista: string;
  annoUscita: number;
  genere: Genere;
  valutazione?: number | null;
  statoVisione: StatoVisione;
}
