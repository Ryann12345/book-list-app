import { Book } from '../types';

const STORAGE_KEY = 'reading-list-books';

export const storage = {
  getBooks: (): Book[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveBooks: (books: Book[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch (error) {
      console.error('Failed to save books to localStorage:', error);
    }
  },

  addBook: (book: Book): Book[] => {
    const books = storage.getBooks();
    const updatedBooks = [...books, book];
    storage.saveBooks(updatedBooks);
    return updatedBooks;
  },

  updateBook: (id: string, updatedBook: Partial<Book>): Book[] => {
    const books = storage.getBooks();
    const updatedBooks = books.map((book) =>
      book.id === id
        ? { ...book, ...updatedBook, updatedAt: new Date().toISOString() }
        : book
    );
    storage.saveBooks(updatedBooks);
    return updatedBooks;
  },

  deleteBook: (id: string): Book[] => {
    const books = storage.getBooks();
    const updatedBooks = books.filter((book) => book.id !== id);
    storage.saveBooks(updatedBooks);
    return updatedBooks;
  },
};
