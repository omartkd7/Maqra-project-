export type Language = 'ar' | 'fr' | 'amz';
export type BookStatus = 'to_read' | 'reading' | 'done';

export interface Book {
  id: string;
  title: string;
  author: string;
  language: Language;
  totalPages: number;
  currentPage: number;
  status: BookStatus;
  rating: number;
  coverUri?: string;
  createdAt: number;
  finishedAt?: number;
}

export interface ReadingSession {
  id: string;
  bookId: string;
  startedAt: number;
  endedAt: number;
  durationMs: number;
  pagesRead: number;
}

export interface Profile {
  name: string;
  photoUri?: string;
  annualGoal: number;
  preferredLanguage: Language;
  createdAt: number;
}
