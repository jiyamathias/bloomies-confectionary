'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { X, ShoppingBag, Images } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { useContact, waLink } from '@/lib/content/store';
import { onlineUnitPrice } from '@/lib/pricing';
import CakeOrderForm from '@/components/CakeOrderForm';
import ProductGallery from '@/components/ProductGallery';
import type { Product } from '@/types';

const BADGE_STYLES: Record<string, string> = {
  rose:  'bg-[#433075] text-white',
  green: 'bg-emerald-600 text-white',
  mauve: 'bg-[#A58CF4] text-white',
};

const isCake = (c: string) => c === 'one-layer' || c === 'bigger-cakes';

export default function ProductCard({ product, onToast }: {
  product: Product;
  onToast?: (msg: string) => void;
}) {
  const { add } = useCart();
  const contact = useContact();
  const [modalOpen, setModalOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const galleryImages = product.images?.length ? product.images : [product.image];
  const hasGallery = galleryImages.length > 1;

  // Stop the page behind a popup from scrolling (matters most on phones).
  useEffect(() => {
    if (!modalOpen && !galleryOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setModalOpen(false); setGalleryOpen(false); } };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [modalOpen, galleryOpen]);

  function handleClick() {
    if (!product.inStock) return;
    if (isCake(product.category)) {
      setModalOpen(true);
    } else {
      add({ id: product.id, name: product.name, price: product.priceLabel, image: product.image,
        productId: product.id, unitPrice: onlineUnitPrice(product.id) });
      onToast?.(`${product.name} added to cart`);
    }
  }

  const isWA = product.priceLabel === 'Via WhatsApp' || product.priceLabel === 'Custom Pricing';

  return (
    <>
      <div
        onClick={product.inStock ? handleClick : undefined}
        className={`group relative bg-white rounded-2xl overflow-hidden flex flex-col
          border border-[rgba(165,140,244,0.18)]
          transition-shadow duration-200
          ${product.inStock
            ? 'cursor-pointer hover:shadow-[0_14px_34px_rgba(67,48,117,0.13)]'
            : 'opacity-65 select-none'}`}>

        {/* Image */}
        <div className="relative overflow-hidden flex-shrink-0" style={{ paddingBottom: '70%' }}>
          <Image src={product.image} alt={product.name} fill
            sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw,25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"/>

          {/* Hover shimmer overlay on cakes */}
          {isCake(product.category) && product.inStock && (
            <div className="absolute inset-0 bg-[#433075]/0 group-hover:bg-[#433075]/40
              transition-all duration-350 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-300
                translate-y-2 group-hover:translate-y-0
                bg-white text-[#433075] text-[0.78rem] font-semibold px-5 py-2.5
                rounded-full shadow-xl flex items-center gap-2">
                Customise &amp; order
              </div>
            </div>
          )}

          {/* Non-cake add hint */}
          {!isCake(product.category) && product.inStock && !isWA && (
            <div className="absolute inset-0 bg-[#433075]/0 group-hover:bg-[#433075]/35
              transition-all duration-350 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-300
                translate-y-2 group-hover:translate-y-0
                bg-white text-[#433075] text-[0.78rem] font-semibold px-5 py-2.5
                rounded-full shadow-xl flex items-center gap-2">
                <ShoppingBag size={13}/> Add to Cart
              </div>
            </div>
          )}

          {/* Badge */}
          {product.badge && (
            <span className={`absolute top-3 left-3 text-[0.68rem] tracking-[0.08em]
              font-bold px-2.5 py-1 rounded-full uppercase shadow-sm
              ${BADGE_STYLES[product.badgeColor || 'rose']}`}>
              {product.badge}
            </span>
          )}

          {/* View photos (only when there's more than one image to toggle through) */}
          {hasGallery && (
            <button type="button"
              onClick={e => { e.stopPropagation(); setGalleryOpen(true); }}
              aria-label={`View ${galleryImages.length} photos of ${product.name}`}
              className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm
                text-[#433075] text-[0.62rem] font-semibold px-2.5 py-1.5 rounded-full shadow-sm
                hover:bg-white transition-all duration-200">
              <Images size={12}/> {galleryImages.length}
            </button>
          )}

          {/* Out of stock */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="bg-black/70 text-white text-[0.72rem] font-semibold
                px-4 py-2 rounded-full tracking-[0.06em]">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-3.5 sm:p-4 flex flex-col flex-1">
          <h3 className="text-[0.98rem] font-semibold text-[#433075] mb-1 leading-snug">
            {product.name}
          </h3>
          <p className="text-[0.8rem] text-[#5E5A7C] leading-relaxed mb-2 line-clamp-2">
            {product.description}
          </p>
          {product.moq && (
            <p className="text-[0.72rem] text-[#5E5A7C] mb-2">{product.moq}</p>
          )}

          {/* Phones: price on its own line, full-width action below. Wider screens: side by side. */}
          <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between mt-auto pt-3
            border-t border-[rgba(165,140,244,0.12)]">
            <span className="text-[0.92rem] font-semibold text-[#433075] leading-tight">
              {product.priceLabel}
            </span>

            {isCake(product.category) && product.inStock && (
              <span className="text-center text-[0.8rem] text-[#433075] bg-[#F3F0FA]
                px-4 py-2.5 rounded-full font-semibold border border-[rgba(165,140,244,0.3)] whitespace-nowrap">
                Customise
              </span>
            )}
            {!isCake(product.category) && !isWA && product.inStock && (
              <button
                onClick={e => { e.stopPropagation(); handleClick(); }}
                className="text-[0.8rem] bg-[#433075] text-white px-5 py-2.5 rounded-full
                  font-semibold hover:bg-[#5B3E8A] transition-colors duration-200 active:scale-[0.96]">
                Add
              </button>
            )}
            {isWA && (
              <a href={waLink(contact.whatsapp, `Hi Bloomies, I'd like to order ${product.name}!`)}
                target="_blank" rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
                className="text-center text-[0.8rem] bg-[#25D366] text-white px-4 py-2.5 rounded-full
                  font-semibold hover:bg-[#1EB85A] transition-colors duration-200 whitespace-nowrap">
                Ask on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ── Cake customisation modal ──
          Rendered into <body> so it always covers the whole screen, even when the card sits
          inside an animated/transformed wrapper (which would otherwise trap a fixed element). */}
      {modalOpen && createPortal(
        <div role="dialog" aria-modal="true" aria-label={`Customise ${product.name}`}
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4"
          style={{ background: 'rgba(67,48,117,0.5)', backdropFilter: 'blur(8px)' }}
          onClick={() => setModalOpen(false)}>
          <div onClick={e => e.stopPropagation()}
            className="bg-[#FAFAFA] rounded-t-3xl sm:rounded-3xl w-full sm:max-w-xl
            max-h-[92vh] max-h-[92dvh] overflow-y-auto overscroll-contain shadow-2xl flex flex-col">

            {/* Header */}
            <div className="sticky top-0 bg-[#FAFAFA] z-10 px-5 pt-5 pb-4
              border-b border-[rgba(165,140,244,0.12)]">
              <div className="flex gap-4 items-center">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0
                  shadow-md border border-[rgba(165,140,244,0.15)]">
                  <Image src={product.image} alt={product.name} fill
                    className="object-cover" sizes="56px"/>
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-luckiest tracking-[0.02em] text-[1.35rem] text-[#433075] leading-tight">
                    {product.name}
                  </h2>
                  <p className="text-[0.78rem] text-[#A58CF4] font-medium">{product.priceLabel}</p>
                </div>
                <button onClick={() => setModalOpen(false)}
                  aria-label="Close" className="w-10 h-10 rounded-full bg-white border border-[rgba(165,140,244,0.25)]
                    flex items-center justify-center text-[#6E6A8C]
                    hover:border-[#433075] hover:text-[#433075] transition-all shrink-0">
                  <X size={16}/>
                </button>
              </div>
            </div>

            <div className="px-5 py-5 flex-1">
              <div className="mb-5">
                <ProductGallery images={galleryImages} alt={product.name} aspect="62%"/>
              </div>
              <CakeOrderForm product={product} onClose={() => setModalOpen(false)}/>
            </div>
          </div>
        </div>,
        document.body,
      )}

      {/* ── Quick-view photo lightbox (non-cake products, or a closer look before customising) ── */}
      {galleryOpen && createPortal(
        <div role="dialog" aria-modal="true" aria-label={`Photos of ${product.name}`}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4"
          style={{ background: 'rgba(67,48,117,0.55)', backdropFilter: 'blur(8px)' }}
          onClick={() => setGalleryOpen(false)}>
          <div className="bg-white rounded-2xl p-4 sm:p-5 max-w-md w-full shadow-2xl"
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[1.02rem] font-semibold text-[#433075] leading-tight">
                {product.name}
              </h3>
              <button onClick={() => setGalleryOpen(false)} aria-label="Close"
                className="w-10 h-10 rounded-full bg-[#F3F0FA] flex items-center justify-center
                  text-[#6E6A8C] hover:text-[#433075] transition-colors shrink-0">
                <X size={15}/>
              </button>
            </div>
            <ProductGallery images={galleryImages} alt={product.name} aspect="80%"/>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
