import React, { useState, useEffect, useRef } from 'react';
import { Book, BookFormData, FormErrors, ReadingStatus } from '../types';

interface BookFormProps {
  book?: Book | null;
  onSubmit: (data: BookFormData) => void;
  onCancel?: () => void;
}

const defaultFormData: BookFormData = {
  title: '',
  author: '',
  status: 'to-read',
  rating: null,
  notes: '',
};

const BookForm: React.FC<BookFormProps> = ({ book, onSubmit, onCancel }) => {
  const isEditing = !!book;
  const prevBookRef = useRef<Book | null | undefined>(undefined);

  const [formData, setFormData] = useState<BookFormData>(defaultFormData);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        status: book.status,
        rating: book.rating,
        notes: book.notes,
      });
    } else if (prevBookRef.current !== undefined && prevBookRef.current !== null) {
      setFormData(defaultFormData);
      setErrors({});
    }
    prevBookRef.current = book;
  }, [book]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = '书名不能为空';
    }

    if (!formData.author.trim()) {
      newErrors.author = '作者不能为空';
    }

    if (formData.rating !== null) {
      if (formData.rating < 1 || formData.rating > 5) {
        newErrors.rating = '评分必须在 1-5 之间';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      if (!isEditing) {
        resetForm();
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      status: 'to-read',
      rating: null,
      notes: '',
    });
    setErrors({});
  };

  const handleCancel = () => {
    resetForm();
    onCancel?.();
  };

  const statusOptions: { value: ReadingStatus; label: string }[] = [
    { value: 'to-read', label: '想读' },
    { value: 'reading', label: '在读' },
    { value: 'read', label: '已读' },
  ];

  const ratingOptions = [
    { value: null, label: '未评分' },
    { value: 1, label: '1 分' },
    { value: 2, label: '2 分' },
    { value: 3, label: '3 分' },
    { value: 4, label: '4 分' },
    { value: 5, label: '5 分' },
  ];

  return (
    <div className="form-section">
      <h2 className="form-title">
        {isEditing ? '编辑图书' : '新增图书'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="title">书名 *</label>
            <input
              id="title"
              type="text"
              className={errors.title ? 'error' : ''}
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="请输入书名"
            />
            {errors.title && (
              <span className="error-message">{errors.title}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="author">作者 *</label>
            <input
              id="author"
              type="text"
              className={errors.author ? 'error' : ''}
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              placeholder="请输入作者"
            />
            {errors.author && (
              <span className="error-message">{errors.author}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="status">阅读状态</label>
            <select
              id="status"
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value as ReadingStatus })
              }
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="rating">我的评分</label>
            <select
              id="rating"
              value={formData.rating ?? ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  rating: e.target.value === '' ? null : Number(e.target.value),
                })
              }
            >
              {ratingOptions.map((option) => (
                <option key={option.value ?? 'null'} value={option.value ?? ''}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.rating && (
              <span className="error-message">{errors.rating}</span>
            )}
          </div>

          <div className="form-group full-width">
            <label htmlFor="notes">简短备注</label>
            <textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="添加一些备注..."
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? '保存修改' : '添加图书'}
          </button>
          {isEditing && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              取消
            </button>
          )}
          {!isEditing && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
            >
              清空表单
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default BookForm;
