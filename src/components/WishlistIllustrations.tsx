import React from 'react';

interface Props {
  type: 'airfryer' | 'bedsheet' | 'tea';
}

export const WishlistIllustration: React.FC<Props> = ({ type }) => {
  if (type === 'airfryer') {
    return (
      <div className="aurelle-gift__wishlist-thumb" aria-hidden="true">
        <svg viewBox="0 0 76 76" width="76" height="76" fill="none">
          <rect width="76" height="76" rx="6" fill="#f3e5cf" />
          <path
            d="M23 24 C23 18 53 18 53 24 L51 54 C50.5 58 25.5 58 25 54 Z"
            fill="#fff9ee"
            stroke="#3a0c14"
            strokeWidth="1.6"
          />
          <ellipse cx="38" cy="24" rx="15" ry="4" fill="#e5cfa8" stroke="#3a0c14" strokeWidth="1.4" />
          <circle cx="38" cy="34" r="5" fill="#c9a56d" fillOpacity="0.45" stroke="#3a0c14" strokeWidth="1.2" />
          <path d="M25 43 Q38 46 51 43" stroke="#3a0c14" strokeWidth="1.3" />
          <path d="M35 47 H41 V52 C41 53.5 35 53.5 35 52 Z" fill="#3a0c14" />
        </svg>
      </div>
    );
  }

  if (type === 'bedsheet') {
    return (
      <div className="aurelle-gift__wishlist-thumb" aria-hidden="true">
        <svg viewBox="0 0 76 76" width="76" height="76" fill="none">
          <rect width="76" height="76" rx="6" fill="#f3e5cf" />
          <rect x="14" y="25" width="48" height="12" rx="4" fill="#fff9ee" stroke="#3a0c14" strokeWidth="1.5" />
          <rect x="16" y="34" width="44" height="12" rx="3" fill="#c9a56d" fillOpacity="0.52" stroke="#3a0c14" strokeWidth="1.5" />
          <rect x="14" y="43" width="48" height="13" rx="4" fill="#7c5642" fillOpacity="0.72" stroke="#3a0c14" strokeWidth="1.5" />
          <path d="M38 25 V56" stroke="#3a0c14" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.5" />
          <path d="M30 25 Q38 18 46 25" stroke="#3a0c14" strokeWidth="1.3" fill="none" />
        </svg>
      </div>
    );
  }

  return (
    <div className="aurelle-gift__wishlist-thumb" aria-hidden="true">
      <svg viewBox="0 0 76 76" width="76" height="76" fill="none">
        <rect width="76" height="76" rx="6" fill="#f3e5cf" />
        <path
          d="M24 38 C24 30 48 30 48 38 C48 48 43 54 36 54 C29 54 24 48 24 38 Z"
          fill="#fff9ee"
          stroke="#3a0c14"
          strokeWidth="1.5"
        />
        <path d="M47 36 C55 36 55 46 46 46" stroke="#3a0c14" strokeWidth="1.5" fill="none" />
        <path d="M24 40 L17 34 L21 44 Z" fill="#fff9ee" stroke="#3a0c14" strokeWidth="1.4" strokeLinejoin="round" />
        <ellipse cx="36" cy="31" rx="8" ry="2.5" fill="#c9a56d" stroke="#3a0c14" strokeWidth="1.3" />
        <circle cx="36" cy="27" r="2.2" fill="#3a0c14" />
        <rect x="20" y="54" width="32" height="3.5" rx="1.75" fill="#61692e" fillOpacity="0.65" />
      </svg>
    </div>
  );
};
