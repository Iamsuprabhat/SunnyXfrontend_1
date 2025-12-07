export type NoteColor = 'coral' | 'mint' | 'lavender' | 'sky' | 'butter' | 'peach';

export interface Note {
  id: string;
  title: string;
  description: string;
  color: NoteColor;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}
