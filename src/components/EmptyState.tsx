import React from 'react';

interface EmptyStateProps {
  hasFilters?: boolean;
}

const EmptyState: React.FC<EmptyStateProps> = ({ hasFilters }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">📚</div>
      <h3>
        {hasFilters ? '没有找到匹配的图书' : '还没有添加任何图书'}
      </h3>
      <p>
        {hasFilters
          ? '尝试调整搜索条件或筛选状态'
          : '使用上方的表单开始添加你的第一本书吧！'}
      </p>
    </div>
  );
};

export default EmptyState;
