import React from 'react';
import { Stats } from '../types';

interface StatisticsProps {
  stats: Stats;
}

const Statistics: React.FC<StatisticsProps> = ({ stats }) => {
  return (
    <div className="stats">
      <div className="stat-card total">
        <div className="stat-number">{stats.total}</div>
        <div className="stat-label">总书数</div>
      </div>
      <div className="stat-card to-read">
        <div className="stat-number">{stats.toRead}</div>
        <div className="stat-label">想读</div>
      </div>
      <div className="stat-card reading">
        <div className="stat-number">{stats.reading}</div>
        <div className="stat-label">在读</div>
      </div>
      <div className="stat-card read">
        <div className="stat-number">{stats.read}</div>
        <div className="stat-label">已读</div>
      </div>
    </div>
  );
};

export default Statistics;
