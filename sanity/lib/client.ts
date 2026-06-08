import { createClient } from 'next-sanity';
import { Product, Collection } from '../../types';
import { mockProducts, mockCollections } from '../../lib/mockData';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = '2023-05-03';

const isSanityConfigured = !!projectId && projectId !== 'vastra-vibe-cms' && projectId !== '';

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false, // Set to true in production if caching is desired, false for instant update
    })
  : null;

// Helper to check if we should use live Sanity data
const useLiveSanity = () => {
  return !!client;
};

export async function getCollections(): Promise<Collection[]> {
  if (!useLiveSanity()) {
    return mockCollections;
  }
  try {
    const query = `*[_type == "collection"] {
      _id,
      name,
      "slug": slug.current,
      description,
      "coverImage": coverImage.asset->url
    }`;
    const data = await client!.fetch(query);
    if (!data || data.length === 0) return mockCollections;
    return data;
  } catch (error) {
    console.warn('Failed to fetch from Sanity. Falling back to mock collections.', error);
    return mockCollections;
  }
}

export async function getProducts(): Promise<Product[]> {
  if (!useLiveSanity()) {
    return mockProducts;
  }
  try {
    const query = `*[_type == "product"] {
      _id,
      name,
      "slug": slug.current,
      "collectionName": collection->name,
      "collectionSlug": collection->slug.current,
      price,
      description,
      fabricDetails,
      "images": images[].asset->url,
      available,
      featured,
      newArrival
    }`;
    const data = await client!.fetch(query);
    if (!data || data.length === 0) return mockProducts;
    return data;
  } catch (error) {
    console.warn('Failed to fetch from Sanity. Falling back to mock products.', error);
    return mockProducts;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!useLiveSanity()) {
    return mockProducts.find((p) => p.slug === slug) || null;
  }
  try {
    const query = `*[_type == "product" && slug.current == $slug][0] {
      _id,
      name,
      "slug": slug.current,
      "collectionName": collection->name,
      "collectionSlug": collection->slug.current,
      price,
      description,
      fabricDetails,
      "images": images[].asset->url,
      available,
      featured,
      newArrival
    }`;
    const data = await client!.fetch(query, { slug });
    if (!data) return mockProducts.find((p) => p.slug === slug) || null;
    return data;
  } catch (error) {
    console.warn(`Failed to fetch product by slug "${slug}" from Sanity. Falling back to mock data.`, error);
    return mockProducts.find((p) => p.slug === slug) || null;
  }
}

export async function getProductsByCollection(collectionSlug: string): Promise<Product[]> {
  if (!useLiveSanity()) {
    if (collectionSlug === 'new-arrivals') {
      return mockProducts.filter((p) => p.newArrival);
    }
    return mockProducts.filter((p) => p.collectionSlug === collectionSlug);
  }
  try {
    const query = collectionSlug === 'new-arrivals' 
      ? `*[_type == "product" && newArrival == true] {
          _id,
          name,
          "slug": slug.current,
          "collectionName": collection->name,
          "collectionSlug": collection->slug.current,
          price,
          description,
          fabricDetails,
          "images": images[].asset->url,
          available,
          featured,
          newArrival
        }`
      : `*[_type == "product" && collection->slug.current == $collectionSlug] {
          _id,
          name,
          "slug": slug.current,
          "collectionName": collection->name,
          "collectionSlug": collection->slug.current,
          price,
          description,
          fabricDetails,
          "images": images[].asset->url,
          available,
          featured,
          newArrival
        }`;
    const data = await client!.fetch(query, { collectionSlug });
    if (!data || data.length === 0) {
      if (collectionSlug === 'new-arrivals') {
        return mockProducts.filter((p) => p.newArrival);
      }
      return mockProducts.filter((p) => p.collectionSlug === collectionSlug);
    }
    return data;
  } catch (error) {
    console.warn(`Failed to fetch products for collection "${collectionSlug}". Falling back to mock data.`, error);
    if (collectionSlug === 'new-arrivals') {
      return mockProducts.filter((p) => p.newArrival);
    }
    return mockProducts.filter((p) => p.collectionSlug === collectionSlug);
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.featured);
}

export async function getNewArrivals(): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.newArrival);
}
