import React from 'react';
import { FilterStatus } from '../types';

interface FilterAndSearchProps {
  searchKeyword: string;
  filterStatus: FilterStatus;
  onSearchChange: (keyword: string) => void;
  onFilterChange: (status: FilterStatus) => void;
}

const FilterAndSearch: React.FC<FilterAndSearchProps> = ({
  searchKeyword,
  filterStatus,
  onSearchChange,
  onFilterChange,
}) => {
  const filterOptions: { value: FilterStatus; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'to-read', label: '想读' },
    { value: 'reading', label: '在读' },
    { value: 'read', label: '已读' },
  ];

  return (
    <div className="filters">
      <div className="filter-row">
        <input
          type="text"
          className="search-input"
          placeholder="搜索书名或作者..."
          value={searchKeyword}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <div className="filter-buttons">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              className={`filter-btn ${filterStatus === option.value ? 'active' : ''}`}
              onClick={() => onFilterChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterAndSearch;
