/**
 * Rating Stars Component
 * 
 * Interactive star rating selector
 * Used in feedback submission form
 */

import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating, onRatingChange, readonly = false }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex gap-1" data-testid="rating-stars">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => !readonly && onRatingChange(star)}
          data-testid={`star-${star}`}
          className={`transition-all duration-200 ${
            readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
          }`}
          disabled={readonly}
        >
          <Star
            size={28}
            className={star <= rating ? 'fill-[#FF7A00] text-[#FF7A00]' : 'text-gray-300'}
          />
        </button>
      ))}
    </div>
  );
};

export default RatingStars;
