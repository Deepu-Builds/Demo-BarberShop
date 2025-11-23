import { Service, Barber, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Classic Haircut',
    description: 'Precision scissor cut, hot towel finish, and styling.',
    price: 35,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1593702295094-aea8c5c13586?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 's2',
    name: 'Beard Trim & Shape',
    description: 'Beard sculpting with clippers and razor line-up.',
    price: 25,
    duration: 30,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 's3',
    name: 'The Royal Shave',
    description: 'Traditional straight razor shave with hot lather and oils.',
    price: 45,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b7f304?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 's4',
    name: 'Full Grooming Package',
    description: 'Haircut, beard trim, facial, and black mask treatment.',
    price: 85,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 's5',
    name: 'Kids Cut',
    description: 'Patient and stylish cut for gentlemen under 12.',
    price: 25,
    duration: 30,
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137d9c8?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 's6',
    name: 'Skin Fade',
    description: 'Seamless fade to skin with razor detailing.',
    price: 40,
    duration: 50,
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600&auto=format&fit=crop'
  }
];

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'Marcus "The Blade"',
    role: 'Master Barber',
    specialties: ['Straight Razor', 'Fades'],
    bio: 'With 15 years of experience, Marcus specializes in classic cuts and hot towel shaves.',
    image: 'https://images.unsplash.com/photo-1583900985737-6d1e7355c016?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b2',
    name: 'James Thorne',
    role: 'Senior Stylist',
    specialties: ['Long Hair', 'Beard Sculpting'],
    bio: 'James brings modern styling techniques to traditional barbering.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b3',
    name: 'Sarah Jenkins',
    role: 'Color & Cut Specialist',
    specialties: ['Skin Fades', 'Designs'],
    bio: 'Precision is Sarah’s game. Perfect gradients and sharp lines every time.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop'
  }
];

export const REVIEWS: Testimonial[] = [
  { id: 't1', name: 'John D.', rating: 5, date: '2023-10-12', comment: 'Best haircut I have had in years. The atmosphere is top notch.' },
  { id: 't2', name: 'Michael R.', rating: 5, date: '2023-10-15', comment: 'Professional service. Marcus is a wizard with the blade.' },
  { id: 't3', name: 'David S.', rating: 4, date: '2023-10-20', comment: 'Great vibe, good music, excellent cut. Highly recommend.' },
];

export const TIME_SLOTS = [
  '09:00', '09:45', '10:30', '11:15', '12:00', '13:00', 
  '13:45', '14:30', '15:15', '16:00', '16:45', '17:30'
];