
export interface Property {
  id: string;
  name: string;
  description: string;
  price: number;
  location: string;
  image: string;
  rating: number;
  reviews: number;
  type: 'Villa' | 'Apartment' | 'Penthouse' | 'Cabin';
  amenities: string[];
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
  };
}

export interface Booking {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
}
