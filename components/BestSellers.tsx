'use client';
import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';
import { ToastContainer, useToast } from '@/components/Toast';
import { DEFAULT_BEST_SELLERS } from '@/lib/products';
import type { BestSellersConfig } from '@/lib/products';
import { useProducts } from '@/lib/use-products';
import type { Product } from '@/types';
import { useSection } from '@/lib/content/store';

const INITIAL_SHOW = 4;

export default function BestSellers() {
  const [config, setConfig] = useState<BestSellersConfig>(DEFAULT_BEST_SELLERS);
  const [showAll, setShowAll] = useState(false);
  const { toasts, show } = useToast();
  const { subtitle } = useSection('home', 'bestSellers');
  const allProducts = useProducts();

  useEffect(() => {
    fetch('/api/settings?key=best_sellers')
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data?.value?.productIds) {
          setConfig({ title: data.value.title ?? 'Best Sellers', productIds: data.value.productIds });
        }
      })
      .catch(() => {});
  }, []);

  const products: Product[] = config.productIds
    .map(id => allProducts.find(p => p.id === id))
    .filter((p): p is Product => !!p);

  const visible = showAll ? products : products.slice(0, INITIAL_SHOW);
  const hasMore = products.length > INITIAL_SHOW;

  if (products.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-12 sm:py-14 lg:py-20">
      <SectionHeading className="mb-8 sm:mb-10"
        title={config.title}
        subtitle={subtitle}/>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {visible.map((product, i) => (
          <div
            key={product.id}
            className="animate-fade-up"
            style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both', opacity: 0 }}
          >
            <ProductCard product={product} onToast={show} />
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(v => !v)}
            className="inline-flex items-center gap-2 border-2 border-[#433075] text-[#433075]
              px-8 py-3 rounded-full text-[0.85rem] font-semibold
              hover:bg-[#433075] hover:text-white transition-colors duration-200
              active:scale-[0.97]"
          >
            {showAll ? (
              <>Show fewer</>
            ) : (
              <>Show more <span className="opacity-60 font-normal text-[0.78rem]">
                ({products.length - INITIAL_SHOW} more)
              </span></>
            )}
          </button>
        </div>
      )}

      <ToastContainer toasts={toasts} />
    </section>
  );
}
