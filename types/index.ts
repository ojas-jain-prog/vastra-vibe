export interface Collection {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  coverImage?: string; // Local public URL or Sanity Image object
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  collectionName: string; // Aura Collection, Desi Girl Collection, Wedding Edit, Festive Edit, New Arrivals
  collectionSlug: string;
  price: number;
  description: string;
  fabricDetails: string;
  images: string[]; // Array of image URLs (can be local public paths or Sanity images)
  available: boolean;
  featured: boolean;
  newArrival: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
}
