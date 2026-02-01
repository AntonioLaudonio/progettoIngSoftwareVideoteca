export type FieldType = 'text' | 'number' | 'select';

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  min?: number;
  max?: number;
  options?: { value: string; label: string }[];
}

export const FILM_FIELDS: FieldDef[] = [
  { name: 'titolo', label: 'Titolo', type: 'text', required: true },
  { name: 'regista', label: 'Regista', type: 'text', required: true },
  { name: 'annoUscita', label: 'Anno', type: 'number', required: true, min: 1895, max: new Date().getFullYear() + 1 },

  {
    name: 'genere', label: 'Genere', type: 'select', required: true,
    options: [
      { value: 'AZIONE', label: 'Azione' },
      { value: 'DRAMMATICO', label: 'Drammatico' },
      { value: 'COMMEDIA', label: 'Commedia' },
      { value: 'THRILLER', label: 'Thriller' },
      { value: 'HORROR', label: 'Horror' },
      { value: 'SCI_FI', label: 'Sci-Fi' },
      { value: 'ROMANTICO', label: 'Romantico' },
      { value: 'ANIMAZIONE', label: 'Animazione' },
      { value: 'DOCUMENTARIO', label: 'Documentario' },
      { value: 'ALTRO', label: 'Altro' },
    ]
  },

  { name: 'valutazione', label: 'Valutazione (1-5)', type: 'number', min: 1, max: 5 },

  {
    name: 'statoVisione', label: 'Stato visione', type: 'select', required: true,
    options: [
      { value: 'DA_VEDERE', label: 'Da vedere' },
      { value: 'IN_VISIONE', label: 'In visione' },
      { value: 'VISTO', label: 'Visto' },
    ]
  }
];
