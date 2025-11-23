export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // minutes
  image: string;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  image: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
  date: string;
}

export interface BookingState {
  serviceId: string | null;
  barberId: string | null;
  date: string | null; // ISO Date string YYYY-MM-DD
  time: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}
