// models/listing.model.ts

export interface Listing {
  id: string;
  title: string;
  description: string;
  location: string;
  pricePerNight: number;
  hostId: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}