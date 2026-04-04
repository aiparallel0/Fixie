export interface ShopHours {
  monday?: { open: string; close: string };
  tuesday?: { open: string; close: string };
  wednesday?: { open: string; close: string };
  thursday?: { open: string; close: string };
  friday?: { open: string; close: string };
  saturday?: { open: string; close: string };
  sunday?: { open: string; close: string };
}

export interface Shop {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  lat: number;
  lng: number;
  phone: string;
  email: string;
  website?: string;
  logoUrl?: string;
  specialties: string[];
  hours: ShopHours;
  rating: number;
  reviewCount: number;
  isApproved: boolean;
  isActive: boolean;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}
