
import { Property } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    name: 'Azure Horizon Villa',
    description: 'A breathtaking cliffside sanctuary offering panoramic ocean views. Experience luxury with a private infinity pool and modern minimalist design.',
    price: 850,
    location: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    rating: 4.9,
    reviews: 124,
    type: 'Villa',
    amenities: ['Infinity Pool', 'Fast WiFi', 'Ocean View', 'Gourmet Kitchen', 'Air Conditioning'],
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    host: {
      name: 'Elena Katsaros',
      avatar: 'https://i.pravatar.cc/150?u=elena',
      isSuperhost: true
    }
  },
  {
    id: '2',
    name: 'Modern Skyline Penthouse',
    description: 'Live above the clouds in this state-of-the-art penthouse. Floor-to-ceiling windows provide a 360-degree view of the city lights.',
    price: 1200,
    location: 'New York, USA',
    image: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&q=80&w=1000',
    rating: 4.8,
    reviews: 89,
    type: 'Penthouse',
    amenities: ['Gym', 'Smart Home', '24/7 Security', 'Rooftop Access', 'Private Elevator'],
    bedrooms: 3,
    bathrooms: 3.5,
    sqft: 2800,
    host: {
      name: 'Marcus Chen',
      avatar: 'https://i.pravatar.cc/150?u=marcus',
      isSuperhost: true
    }
  },
  {
    id: '3',
    name: 'Cedar Whisper Cabin',
    description: 'Reconnect with nature in this luxurious log cabin tucked away in the heart of the pine forest. Features a private hot tub and stone fireplace.',
    price: 320,
    location: 'Aspen, Colorado',
    image: 'https://images.unsplash.com/photo-1464146072230-91cabc968276?auto=format&fit=crop&q=80&w=1000',
    rating: 4.95,
    reviews: 215,
    type: 'Cabin',
    amenities: ['Hot Tub', 'Fireplace', 'Hiking Trails', 'Grill', 'Snow-ready'],
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    host: {
      name: 'Sarah Miller',
      avatar: 'https://i.pravatar.cc/150?u=sarah',
      isSuperhost: false
    }
  },
  {
    id: '4',
    name: 'Bohemian Loft Apartment',
    description: 'Chic and artistic loft in the vibrant downtown district. Walk to the best cafes, art galleries, and local boutiques.',
    price: 180,
    location: 'Berlin, Germany',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000',
    rating: 4.7,
    reviews: 56,
    type: 'Apartment',
    amenities: ['Art Studio', 'Balcony', 'Nespresso', 'Bikes Included', 'Pet Friendly'],
    bedrooms: 1,
    bathrooms: 1,
    sqft: 950,
    host: {
      name: 'Lukas Meyer',
      avatar: 'https://i.pravatar.cc/150?u=lukas',
      isSuperhost: true
    }
  },
  {
    id: '5',
    name: 'Emerald Cove Villa',
    description: 'Secluded luxury with private beach access. Perfect for a tropical escape with all the modern comforts you desire.',
    price: 950,
    location: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1000',
    rating: 4.92,
    reviews: 342,
    type: 'Villa',
    amenities: ['Beach Access', 'Butler Service', 'Spa', 'Outdoor Shower', 'Private Pool'],
    bedrooms: 5,
    bathrooms: 5,
    sqft: 4500,
    host: {
      name: 'Wayan Putra',
      avatar: 'https://i.pravatar.cc/150?u=wayan',
      isSuperhost: true
    }
  },
  {
    id: '6',
    name: 'Nordic Light Studio',
    description: 'Minimalist Scandi-design apartment with incredible natural light. Located in the quiet, design-forward neighborhood of Södermalm.',
    price: 240,
    location: 'Stockholm, Sweden',
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1000',
    rating: 4.88,
    reviews: 102,
    type: 'Apartment',
    amenities: ['Heated Floors', 'Kitchenette', 'Office Desk', 'City View', 'Subway Nearby'],
    bedrooms: 1,
    bathrooms: 1,
    sqft: 750,
    host: {
      name: 'Ingrid Svensson',
      avatar: 'https://i.pravatar.cc/150?u=ingrid',
      isSuperhost: true
    }
  }
];
