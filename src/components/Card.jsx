import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-bg-surface rounded-2xl shadow-sm border border-border-subtle hover:shadow-premium transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
