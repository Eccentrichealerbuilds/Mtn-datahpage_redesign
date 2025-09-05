import React, { useState } from 'react';
import { Clock, ShoppingCartIcon, Zap, CheckCircle } from 'lucide-react';
export interface BundleCardProps {
  size: string;
  type: string;
  badge?: {
    text: string;
    color: string;
  };
  price: string;
  originalPrice?: string;
  validity: string;
  delay?: number;
}
const BundleCard = ({
  size,
  type,
  badge,
  price,
  originalPrice,
  validity,
  delay = 0
}: BundleCardProps) => {
  const [isAdded, setIsAdded] = useState(false);
  const [usagePercent, setUsagePercent] = useState(0);
  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = Math.min(100, Math.max(0, Math.round(x / rect.width * 100)));
    setUsagePercent(percent);
  };
  return <div className="group relative animate-fade-in" style={{
    animationDelay: `${delay}ms`
  }}>
      {/* Glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-300 group-hover:duration-200"></div>
      <div className="bundle-card relative bg-white dark:bg-slate-800 rounded-xl overflow-hidden transition-all duration-300 group-hover:-translate-y-1 border border-slate-200 dark:border-slate-700 shadow-sm group-hover:shadow-xl">
        {/* Top pattern */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300"></div>
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                {size}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">{type}</p>
            </div>
            {badge && <div className={`px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`}>
                <div className="flex items-center space-x-1">
                  <Zap size={14} />
                  <span>{badge.text}</span>
                </div>
              </div>}
          </div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-3xl font-bold text-slate-800 dark:text-slate-200">
                {price}
              </span>
              {originalPrice && <span className="text-slate-500 dark:text-slate-400 line-through ml-2">
                  {originalPrice}
                </span>}
            </div>
            <div className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
              <Clock size={16} className="mr-1" />
              {validity}
            </div>
          </div>
          <div className="mb-6">
            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400 mb-1">
              <span>{usagePercent}% used</span>
              <span>{size}</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 cursor-pointer" onMouseMove={handleMouseMove} onMouseLeave={() => setUsagePercent(0)}>
              <div className="bg-gradient-to-r from-yellow-500 to-yellow-300 h-2 rounded-full transition-all duration-300" style={{
              width: `${usagePercent}%`
            }}></div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 text-center">
              Hover to simulate data usage
            </p>
          </div>
          <button className={`w-full ${isAdded ? 'bg-green-500 hover:bg-green-600' : 'bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-600 hover:to-yellow-500'} dark:from-yellow-500 dark:to-yellow-400 dark:hover:from-yellow-600 dark:hover:to-yellow-500 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center group-hover:shadow-lg`} onClick={handleAddToCart}>
            {isAdded ? <>
                <CheckCircle size={18} className="mr-2" />
                Added to Cart
              </> : <>
                <ShoppingCartIcon size={18} className="mr-2" />
                Buy Now
              </>}
          </button>
        </div>
      </div>
    </div>;
};
export default BundleCard;