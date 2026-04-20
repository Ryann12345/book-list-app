import React from 'react';
import { Book, ReadingStatus } from '../types';

interface BookItemProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
}

const statusLabels: Record<ReadingStatus, string> = {
  'to-read': '想读',
  'reading': '在读',
  'read': '已读',
};

const statusBadgeClasses: Record<ReadingStatus, string> = {
  'to-read': 'to-read',
  'reading': 'reading',
  'read': 'read',
};

const BookItem: React.FC<BookItemProps> = ({ book, onEdit, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm(`确定要删除《${book.title}》吗？`)) {
      onDelete(book.id);
    }
  };

  const renderStars = (rating: number | null) => {
    if (!rating) return <span className="star">★</span>;
    
    return (
      <div className="rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={`star ${star <= rating ? 'filled' : ''}`}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className={`book-card ${book.status}`}>
      <div className="book-header">
        <h3 className="book-title">{book.title}</h3>
        <div className="book-actions">
          <button
            className="btn btn-primary"
            onClick={() => onEdit(book)}
          >
            编辑
          </button>
          <button
            className="btn btn-danger"
            onClick={handleDelete}
          >
            删除
          </button>
        </div>
      </div>

      <div className="book-info">
        <div className="book-info-item">
          <strong>作者：</strong> {book.author}
        </div>
        <div className="book-info-item">
          <strong>状态：</strong>
          <span className={`status-badge ${statusBadgeClasses[book.status]}`}>
            {statusLabels[book.status]}
          </span>
        </div>
        <div className="book-info-item">
          <strong>评分：</strong>
          {renderStars(book.rating)}
        </div>
      </div>

      {book.notes && (
        <div className="book-notes">
          {book.notes}
        </div>
      )}
    </div>
  );
};

export default BookItem;
