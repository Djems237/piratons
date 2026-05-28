/**
 * Types definition for Piratons Ensemble restaurant platform
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'starters' | 'mains' | 'desserts' | 'drinks';
  price: number;
  tags: string[];
  imageUrl?: string;
  prepTime: number; // in mins
  techMetaphor: string; // The hacking connection explanation
  healthIndicators?: {
    isVegan?: boolean;
    isGlutenFree?: boolean;
    difficulty?: number; // Hacking difficulty level (1 to 5)
  };
}

export interface RestaurantTable {
  id: string;
  name: string;
  seats: number;
  x: number; // positioning in visual map
  y: number;
  width?: number;
  height?: number;
  isRound?: boolean;
  zone: 'Mainframe Hub' | 'The Sandbox' | 'Fiber Optic Lounge' | 'SSH Tunnel Booth';
  status: 'available' | 'occupied' | 'selected';
}

export interface ReservationDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableId?: string;
  specialRequests?: string;
  hasHardwareIntegration?: boolean;
}

export interface GeekReview {
  id: string;
  author: string;
  role: string;
  avatarSeed: string;
  rating: number;
  comment: string;
  techStack?: string[];
  date: string;
}
