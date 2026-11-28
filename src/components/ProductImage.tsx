import React, { useState } from 'react';
import { Product } from '../types';

interface ProductImageProps {
  product: Pick<Product, 'name' | 'imageUrl' | 'category' | 'stock'>;
  className?: string;
}

const CATEGORY_ICON: Record<string, string> = {
  'Grains & Atta': 'rice_bowl',
  'Edible Oils': 'water_drop',
  'Spices & Masalas': 'restaurant',
  'Dairy & Snacks': 'bakery_dining',
};

const CATEGORY_BG: Record<string, string> = {
  'Grains & Atta': 'from-amber-50 to-orange-100 text-amber-800',
  'Edible Oils': 'from-yellow-50 to-amber-100 text-amber-700',
  'Spices & Masalas': 'from-rose-50 to-orange-100 text-rose-800',
  'Dairy & Snacks': 'from-teal-50 to-emerald-100 text-secondary',
};

export const ProductImage: React.FC<ProductImageProps> = ({ product, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  if (!product.imageUrl || hasError) {
    const gradient = CATEGORY_BG[product.category] || 'from-slate-100 to-slate-200 text-on-surface-variant';
    const icon = CATEGORY_ICON[product.category] || 'inventory_2';

    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center p-1 select-none ${
          product.stock === 0 ? 'grayscale' : ''
        } ${className}`}
        aria-label={product.name}
      >
        <span className="material-symbols-outlined text-[24px] opacity-85">{icon}</span>
      </div>
    );
  }

  return (
    <img
      src={product.imageUrl}
      alt={product.name}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${product.stock === 0 ? 'grayscale' : ''} ${className}`}
    />
  );
};
