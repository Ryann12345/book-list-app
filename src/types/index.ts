export type ReadingStatus = 'to-read' | 'reading' | 'read';

export interface Book {
  id: string;
  title: string;
  author: string;
  status: ReadingStatus;
  rating: number | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookFormData {
  title: string;
  author: string;
  status: ReadingStatus;
  rating: number | null;
  notes: string;
}

export interface FormErrors {
  title?: string;
  author?: string;
  rating?: string;
}

export interface Stats {
  total: number;
  toRead: number;
  reading: number;
  read: number;
}

export type FilterStatus = ReadingStatus | 'all';
