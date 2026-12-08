'use client';
import { useState, useEffect } from 'react';
import { PRODUCTS, GALLERY } from '@/lib/products';
import type { Product, GalleryItem } from '@/types';

let cachedProducts: Product[] | null = null;
let cachedGallery: GalleryItem[] | null = null;
let fetchingProducts = false;
let fetchingGallery = false;
const productListeners = new Set<() => void>();
const galleryListeners = new Set<() => void>();

function notifyProducts() { productListeners.forEach(fn => fn()); }
function notifyGallery() { galleryListeners.forEach(fn => fn()); }

function fetchProducts() {
  if (fetchingProducts || cachedProducts) return;
  fetchingProducts = true;
  fetch('/api/products')
    .then(r => r.ok ? r.json() : null)
    .then(data => {
      if (data?.products?.length) {
        cachedProducts = data.products;
        notifyProducts();
      }
    })
    .catch(() => {})
    .finally(() => { fetchingProducts = false; });
}

function fetchGalleryItems() {
  if (fetchingGallery || cachedGallery) return;
  fetchingGallery = true;
  fetch('/api/gallery')
    .then(r => r.ok ? r.json() : null)
    .then(data => {
      if (data?.gallery?.length) {
        cachedGallery = data.gallery;
        notifyGallery();
      }
    })
    .catch(() => {})
    .finally(() => { fetchingGallery = false; });
}

export function useProducts(category?: string): Product[] {
  const [, rerender] = useState(0);

  useEffect(() => {
    const cb = () => rerender(n => n + 1);
    productListeners.add(cb);
    fetchProducts();
    return () => { productListeners.delete(cb); };
  }, []);

  const all = cachedProducts ?? PRODUCTS;
  return category ? all.filter(p => p.category === category) : all;
}

export function useGallery(): GalleryItem[] {
  const [, rerender] = useState(0);

  useEffect(() => {
    const cb = () => rerender(n => n + 1);
    galleryListeners.add(cb);
    fetchGalleryItems();
    return () => { galleryListeners.delete(cb); };
  }, []);

  return cachedGallery ?? GALLERY;
}

export function getProductById(id: string): Product | undefined {
  return (cachedProducts ?? PRODUCTS).find(p => p.id === id);
}

export function invalidateProducts() {
  cachedProducts = null;
  fetchingProducts = false;
  fetchProducts();
}

export function invalidateGallery() {
  cachedGallery = null;
  fetchingGallery = false;
  fetchGalleryItems();
}
