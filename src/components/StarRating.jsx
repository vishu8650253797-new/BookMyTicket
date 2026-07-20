import React from 'react';
import { FiStar } from 'react-icons/fi';

const StarRating = ({ rating, maxRating = 10, showRating = true, size = 'sm' }) => {
  const filledStars = Math.round((rating / maxRating) * 5);
  const emptyStars = 5 - filledStars;

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[...Array(filledStars)].map((_, index) => (
          <FiStar
            key={`filled-${index}`}
            className={`${sizeClasses[size]} text-gold fill-current`}
          />
        ))}
        {[...Array(emptyStars)].map((_, index) => (
          <FiStar
            key={`empty-${index}`}
            className={`${sizeClasses[size]} text-muted`}
          />
        ))}
      </div>
      
      {showRating && (
        <span className={`${sizeClasses[size]} font-medium text-gold ml-1`}>
          {rating}
        </span>
      )}
    </div>
  );
};

export default StarRating;
