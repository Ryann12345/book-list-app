import React, { useState, useEffect, useMemo } from 'react';
import { Book, BookFormData, FilterStatus, Stats } from './types';
import { storage } from './utils/storage';
import Statistics from './components/Statistics';
import FilterAndSearch from './components/FilterAndSearch';
import BookForm from './components/BookForm';
import BookItem from './components/BookItem';
import EmptyState from './components/EmptyState';
import Toast from './components/Toast';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    const savedBooks = storage.getBooks();
    setBooks(savedBooks);
  }, []);

  const stats: Stats = useMemo(() => {
    return {
      total: books.length,
      toRead: books.filter((b) => b.status === 'to-read').length,
      reading: books.filter((b) => b.status === 'reading').length,
      read: books.filter((b) => b.status === 'read').length,
    };
  }, [books]);

  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (filterStatus !== 'all') {
      result = result.filter((book) => book.status === filterStatus);
    }

    if (searchKeyword.trim()) {
      const keyword = searchKeyword.toLowerCase().trim();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(keyword) ||
          book.author.toLowerCase().includes(keyword)
      );
    }

    return result;
  }, [books, filterStatus, searchKeyword]);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
  };

  const handleAddBook = (formData: BookFormData) => {
    const newBook: Book = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedBooks = storage.addBook(newBook);
    setBooks(updatedBooks);
    showToast('图书添加成功！', 'success');
  };

  const handleEditBook = (formData: BookFormData) => {
    if (!editingBook) return;

    const updatedBooks = storage.updateBook(editingBook.id, formData);
    setBooks(updatedBooks);
    setEditingBook(null);
    showToast('图书信息已更新！', 'success');
  };

  const handleDeleteBook = (book: Book) => {
    const confirmed = window.confirm(`确定要删除《${book.title}》吗？`);
    
    if (confirmed) {
      setBooks((prevBooks) => {
        const updatedBooks = prevBooks.filter((b) => b.id !== book.id);
        storage.saveBooks(updatedBooks);
        return updatedBooks;
      });
      
      if (editingBook?.id === book.id) {
        setEditingBook(null);
      }
      
      showToast('图书已删除！', 'success');
    }
  };

  const handleStartEdit = (book: Book) => {
    setEditingBook(book);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingBook(null);
  };

  const hasActiveFilters = filterStatus !== 'all' || searchKeyword.trim() !== '';

  return (
    <div className="container">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <header className="header">
        <h1>📚 我的读书清单</h1>
        <p>记录你想读、在读、已读完的每一本书</p>
      </header>

      <Statistics stats={stats} />

      <BookForm
        book={editingBook}
        onSubmit={editingBook ? handleEditBook : handleAddBook}
        onCancel={editingBook ? handleCancelEdit : undefined}
      />

      <FilterAndSearch
        searchKeyword={searchKeyword}
        filterStatus={filterStatus}
        onSearchChange={setSearchKeyword}
        onFilterChange={setFilterStatus}
      />

      {filteredBooks.length === 0 ? (
        <EmptyState hasFilters={hasActiveFilters} />
      ) : (
        <div className="book-list">
          {filteredBooks.map((book) => (
            <BookItem
              key={book.id}
              book={book}
              onEdit={handleStartEdit}
              onDelete={handleDeleteBook}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
