export interface Vendor {
  id: string;
  name: string;
  category: string;
  location: string;
  price: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  services: string[];
  availability: string[];
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  images: string[];
}

export const vendors: Vendor[] = [
  // Halls
  {
    id: '1',
    name: 'Crystal Banquet Hall',
    category: 'halls',
    location: 'Lagos',
    price: '₦250,000 - ₦500,000',
    rating: 4.8,
    reviews: 124,
    image: 'https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg',
    description: 'Luxurious banquet hall perfect for weddings, corporate events, and celebrations. Features state-of-the-art lighting and sound systems.',
    services: ['Event Hall', 'Sound System', 'Lighting', 'Parking', 'Air Conditioning'],
    availability: ['2025-02-15', '2025-02-22', '2025-03-01', '2025-03-08'],
    contact: {
      phone: '+234 801 234 5678',
      email: 'info@crystalbanquet.com',
      address: '123 Victoria Island, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg',
      'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
      'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg'
    ]
  },
  {
    id: '2',
    name: 'Royal Palace Events Centre',
    category: 'halls',
    location: 'Abuja',
    price: '₦300,000 - ₦600,000',
    rating: 4.9,
    reviews: 89,
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
    description: 'Elegant event center with royal-themed interiors, perfect for high-end events and celebrations.',
    services: ['Event Hall', 'Decoration', 'Sound System', 'Catering Kitchen', 'VIP Lounge'],
    availability: ['2025-02-20', '2025-02-27', '2025-03-06', '2025-03-13'],
    contact: {
      phone: '+234 802 345 6789',
      email: 'bookings@royalpalace.com',
      address: '456 Maitama District, Abuja FCT'
    },
    images: [
      'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
      'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
      'https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg'
    ]
  },
  {
    id: '3',
    name: 'Golden Crown Hall',
    category: 'halls',
    location: 'Port Harcourt',
    price: '₦200,000 - ₦400,000',
    rating: 4.6,
    reviews: 67,
    image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
    description: 'Modern event hall with flexible seating arrangements and top-notch facilities for any occasion.',
    services: ['Event Hall', 'Flexible Seating', 'Sound System', 'Lighting', 'Security'],
    availability: ['2025-02-18', '2025-02-25', '2025-03-04', '2025-03-11'],
    contact: {
      phone: '+234 803 456 7890',
      email: 'events@goldencrown.com',
      address: '789 GRA, Port Harcourt, Rivers State'
    },
    images: [
      'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
      'https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg',
      'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg'
    ]
  },
  
  // Music & Entertainment
  {
    id: '4',
    name: 'Naija Groove Band',
    category: 'music',
    location: 'Lagos',
    price: '₦150,000 - ₦300,000',
    rating: 4.7,
    reviews: 156,
    image: 'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg',
    description: 'Professional live band specializing in Afrobeats, highlife, and contemporary Nigerian music.',
    services: ['Live Performance', 'Sound Equipment', 'MC Services', 'Backup Vocals'],
    availability: ['2025-02-16', '2025-02-23', '2025-03-02', '2025-03-09'],
    contact: {
      phone: '+234 804 567 8901',
      email: 'bookings@naijagroove.com',
      address: '321 Surulere, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg',
      'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
      'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg'
    ]
  },
  {
    id: '5',
    name: 'DJ Supreme',
    category: 'music',
    location: 'Abuja',
    price: '₦80,000 - ₦200,000',
    rating: 4.9,
    reviews: 203,
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
    description: 'Award-winning DJ with extensive music library covering all genres and decades.',
    services: ['DJ Services', 'Sound System', 'Lighting', 'MC Services', 'Playlist Consultation'],
    availability: ['2025-02-17', '2025-02-24', '2025-03-03', '2025-03-10'],
    contact: {
      phone: '+234 805 678 9012',
      email: 'supreme@djsupreme.com',
      address: '654 Wuse 2, Abuja FCT'
    },
    images: [
      'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
      'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg',
      'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg'
    ]
  },
  {
    id: '6',
    name: 'Lagos Live Orchestra',
    category: 'music',
    location: 'Lagos',
    price: '₦400,000 - ₦800,000',
    rating: 4.8,
    reviews: 78,
    image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg',
    description: 'Professional orchestra for sophisticated events, weddings, and corporate functions.',
    services: ['Orchestra Performance', 'Classical Music', 'Contemporary Covers', 'Sound Equipment'],
    availability: ['2025-02-21', '2025-02-28', '2025-03-07', '2025-03-14'],
    contact: {
      phone: '+234 806 789 0123',
      email: 'info@lagosliveorchestra.com',
      address: '987 Ikoyi, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg',
      'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg',
      'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg'
    ]
  },

  // MCs
  {
    id: '7',
    name: 'MC FunnyMan',
    category: 'mcs',
    location: 'Lagos',
    price: '₦50,000 - ₦150,000',
    rating: 4.6,
    reviews: 134,
    image: 'https://images.pexels.com/photos/1661535/pexels-photo-1661535.jpeg',
    description: 'Hilarious and professional MC who knows how to keep your guests entertained throughout the event.',
    services: ['Event Hosting', 'Comedy', 'Crowd Control', 'Program Coordination'],
    availability: ['2025-02-15', '2025-02-22', '2025-03-01', '2025-03-08'],
    contact: {
      phone: '+234 807 890 1234',
      email: 'bookings@mcfunnyman.com',
      address: '111 Ikeja, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/1661535/pexels-photo-1661535.jpeg',
      'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg',
      'https://images.pexels.com/photos/1608701/pexels-photo-1608701.jpeg'
    ]
  },
  {
    id: '8',
    name: 'MC Queen B',
    category: 'mcs',
    location: 'Abuja',
    price: '₦70,000 - ₦180,000',
    rating: 4.8,
    reviews: 98,
    image: 'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg',
    description: 'Elegant and charismatic female MC perfect for weddings, corporate events, and celebrations.',
    services: ['Event Hosting', 'Protocol Management', 'Guest Coordination', 'Program Flow'],
    availability: ['2025-02-19', '2025-02-26', '2025-03-05', '2025-03-12'],
    contact: {
      phone: '+234 808 901 2345',
      email: 'queenb@mcqueenb.com',
      address: '222 Garki, Abuja FCT'
    },
    images: [
      'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg',
      'https://images.pexels.com/photos/1608701/pexels-photo-1608701.jpeg',
      'https://images.pexels.com/photos/1661535/pexels-photo-1661535.jpeg'
    ]
  },
  {
    id: '9',
    name: 'The Host With The Most',
    category: 'mcs',
    location: 'Port Harcourt',
    price: '₦60,000 - ₦160,000',
    rating: 4.7,
    reviews: 87,
    image: 'https://images.pexels.com/photos/1608701/pexels-photo-1608701.jpeg',
    description: 'Experienced and versatile MC with a flair for making every event memorable and engaging.',
    services: ['Event Hosting', 'Entertainment', 'Crowd Engagement', 'Time Management'],
    availability: ['2025-02-16', '2025-02-23', '2025-03-02', '2025-03-09'],
    contact: {
      phone: '+234 809 012 3456',
      email: 'host@thehostwiththemost.com',
      address: '333 Old GRA, Port Harcourt, Rivers State'
    },
    images: [
      'https://images.pexels.com/photos/1608701/pexels-photo-1608701.jpeg',
      'https://images.pexels.com/photos/1661535/pexels-photo-1661535.jpeg',
      'https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg'
    ]
  },

  // Decorators
  {
    id: '10',
    name: 'Elegant Touch Decor',
    category: 'decorators',
    location: 'Lagos',
    price: '₦100,000 - ₦350,000',
    rating: 4.9,
    reviews: 142,
    image: 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg',
    description: 'Sophisticated decoration services that transform venues into stunning event spaces.',
    services: ['Event Decoration', 'Floral Arrangements', 'Lighting Design', 'Backdrop Setup'],
    availability: ['2025-02-18', '2025-02-25', '2025-03-04', '2025-03-11'],
    contact: {
      phone: '+234 810 123 4567',
      email: 'info@eleganttouch.com',
      address: '444 Lekki, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg',
      'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg',
      'https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg'
    ]
  },
  {
    id: '11',
    name: 'Party Perfection Nigeria',
    category: 'decorators',
    location: 'Abuja',
    price: '₦120,000 - ₦400,000',
    rating: 4.7,
    reviews: 91,
    image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg',
    description: 'Creative decoration team specializing in themed parties and luxury event styling.',
    services: ['Theme Decoration', 'Balloon Arrangements', 'Table Setting', 'Entrance Decor'],
    availability: ['2025-02-20', '2025-02-27', '2025-03-06', '2025-03-13'],
    contact: {
      phone: '+234 811 234 5678',
      email: 'perfection@partyperfection.com',
      address: '555 Asokoro, Abuja FCT'
    },
    images: [
      'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg',
      'https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg',
      'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg'
    ]
  },
  {
    id: '12',
    name: 'Luxe Event Styling',
    category: 'decorators',
    location: 'Port Harcourt',
    price: '₦90,000 - ₦300,000',
    rating: 4.6,
    reviews: 76,
    image: 'https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg',
    description: 'High-end event styling with attention to detail and luxurious finishing touches.',
    services: ['Luxury Styling', 'Centerpieces', 'Drapery', 'Ambient Lighting'],
    availability: ['2025-02-17', '2025-02-24', '2025-03-03', '2025-03-10'],
    contact: {
      phone: '+234 812 345 6789',
      email: 'styling@luxeevents.com',
      address: '666 New GRA, Port Harcourt, Rivers State'
    },
    images: [
      'https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg',
      'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg',
      'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg'
    ]
  },

  // Caterers
  {
    id: '13',
    name: "Mama T's Catering",
    category: 'caterers',
    location: 'Lagos',
    price: '₦3,000 - ₦8,000 per plate',
    rating: 4.8,
    reviews: 167,
    image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg',
    description: 'Authentic Nigerian cuisine with modern presentation, perfect for all types of events.',
    services: ['Nigerian Cuisine', 'Continental Dishes', 'Buffet Setup', 'Waitstaff'],
    availability: ['2025-02-15', '2025-02-22', '2025-03-01', '2025-03-08'],
    contact: {
      phone: '+234 813 456 7890',
      email: 'orders@mamats.com',
      address: '777 Yaba, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg',
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg'
    ]
  },
  {
    id: '14',
    name: 'Naija Feast Caterers',
    category: 'caterers',
    location: 'Abuja',
    price: '₦4,000 - ₦10,000 per plate',
    rating: 4.7,
    reviews: 123,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    description: 'Premium catering service offering diverse menu options for sophisticated palates.',
    services: ['Gourmet Catering', 'International Cuisine', 'Custom Menus', 'Event Setup'],
    availability: ['2025-02-19', '2025-02-26', '2025-03-05', '2025-03-12'],
    contact: {
      phone: '+234 814 567 8901',
      email: 'feast@naijafeast.com',
      address: '888 Central Area, Abuja FCT'
    },
    images: [
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
      'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg'
    ]
  },
  {
    id: '15',
    name: 'Taste of Nigeria Foods',
    category: 'caterers',
    location: 'Port Harcourt',
    price: '₦2,500 - ₦6,500 per plate',
    rating: 4.6,
    reviews: 89,
    image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
    description: 'Traditional and contemporary Nigerian dishes prepared with fresh, local ingredients.',
    services: ['Traditional Cuisine', 'Local Specialties', 'Outdoor Catering', 'Food Presentation'],
    availability: ['2025-02-16', '2025-02-23', '2025-03-02', '2025-03-09'],
    contact: {
      phone: '+234 815 678 9012',
      email: 'taste@tasteofnigeria.com',
      address: '999 Trans Amadi, Port Harcourt, Rivers State'
    },
    images: [
      'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
      'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg',
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'
    ]
  },

  // Security
  {
    id: '16',
    name: 'SecureGuard Nigeria',
    category: 'security',
    location: 'Lagos',
    price: '₦15,000 - ₦30,000 per guard',
    rating: 4.9,
    reviews: 156,
    image: 'https://images.pexels.com/photos/5029857/pexels-photo-5029857.jpeg',
    description: 'Professional security services ensuring the safety and security of your event.',
    services: ['Event Security', 'Crowd Control', 'VIP Protection', 'Access Control'],
    availability: ['2025-02-15', '2025-02-22', '2025-03-01', '2025-03-08'],
    contact: {
      phone: '+234 816 789 0123',
      email: 'security@secureguard.com',
      address: '101 Mainland, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/5029857/pexels-photo-5029857.jpeg',
      'https://images.pexels.com/photos/4226795/pexels-photo-4226795.jpeg',
      'https://images.pexels.com/photos/6303595/pexels-photo-6303595.jpeg'
    ]
  },
  {
    id: '17',
    name: 'Elite Bouncers Co.',
    category: 'security',
    location: 'Abuja',
    price: '₦18,000 - ₦35,000 per guard',
    rating: 4.7,
    reviews: 92,
    image: 'https://images.pexels.com/photos/4226795/pexels-photo-4226795.jpeg',
    description: 'Highly trained security personnel specializing in event management and crowd control.',
    services: ['Professional Bouncers', 'Event Monitoring', 'Conflict Resolution', 'Emergency Response'],
    availability: ['2025-02-17', '2025-02-24', '2025-03-03', '2025-03-10'],
    contact: {
      phone: '+234 817 890 1234',
      email: 'elite@elitebouncers.com',
      address: '202 Zone 7, Abuja FCT'
    },
    images: [
      'https://images.pexels.com/photos/4226795/pexels-photo-4226795.jpeg',
      'https://images.pexels.com/photos/6303595/pexels-photo-6303595.jpeg',
      'https://images.pexels.com/photos/5029857/pexels-photo-5029857.jpeg'
    ]
  },
  {
    id: '18',
    name: 'SafeHands Security',
    category: 'security',
    location: 'Port Harcourt',
    price: '₦12,000 - ₦25,000 per guard',
    rating: 4.6,
    reviews: 74,
    image: 'https://images.pexels.com/photos/6303595/pexels-photo-6303595.jpeg',
    description: 'Reliable security solutions for events of all sizes with experienced personnel.',
    services: ['Event Security', 'Perimeter Control', 'Guest Screening', 'Property Protection'],
    availability: ['2025-02-20', '2025-02-27', '2025-03-06', '2025-03-13'],
    contact: {
      phone: '+234 818 901 2345',
      email: 'safe@safehands.com',
      address: '303 Mile 3, Port Harcourt, Rivers State'
    },
    images: [
      'https://images.pexels.com/photos/6303595/pexels-photo-6303595.jpeg',
      'https://images.pexels.com/photos/5029857/pexels-photo-5029857.jpeg',
      'https://images.pexels.com/photos/4226795/pexels-photo-4226795.jpeg'
    ]
  },

  // Planners
  {
    id: '19',
    name: 'Perfect Day Planners',
    category: 'planners',
    location: 'Lagos',
    price: '₦200,000 - ₦500,000',
    rating: 4.9,
    reviews: 134,
    image: 'https://images.pexels.com/photos/1024983/pexels-photo-1024983.jpeg',
    description: 'Full-service event planning company creating unforgettable experiences from concept to execution.',
    services: ['Full Event Planning', 'Vendor Coordination', 'Timeline Management', 'Day-of Coordination'],
    availability: ['2025-02-18', '2025-02-25', '2025-03-04', '2025-03-11'],
    contact: {
      phone: '+234 819 012 3456',
      email: 'perfect@perfectday.com',
      address: '404 Victoria Island, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/1024983/pexels-photo-1024983.jpeg',
      'https://images.pexels.com/photos/3014019/pexels-photo-3014019.jpeg',
      'https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg'
    ]
  },
  {
    id: '20',
    name: 'Lagos Luxury Events',
    category: 'planners',
    location: 'Lagos',
    price: '₦300,000 - ₦800,000',
    rating: 4.8,
    reviews: 87,
    image: 'https://images.pexels.com/photos/3014019/pexels-photo-3014019.jpeg',
    description: 'Luxury event planning specialists creating bespoke experiences for discerning clients.',
    services: ['Luxury Planning', 'Bespoke Design', 'Premium Vendors', 'Concierge Service'],
    availability: ['2025-02-21', '2025-02-28', '2025-03-07', '2025-03-14'],
    contact: {
      phone: '+234 820 123 4567',
      email: 'luxury@lagosluxury.com',
      address: '505 Ikoyi, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/3014019/pexels-photo-3014019.jpeg',
      'https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg',
      'https://images.pexels.com/photos/1024983/pexels-photo-1024983.jpeg'
    ]
  },
  {
    id: '21',
    name: 'Abuja Elite Planners',
    category: 'planners',
    location: 'Abuja',
    price: '₦250,000 - ₦600,000',
    rating: 4.7,
    reviews: 98,
    image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg',
    description: 'Premier event planning service in Abuja specializing in corporate and social events.',
    services: ['Corporate Events', 'Social Planning', 'Venue Selection', 'Budget Management'],
    availability: ['2025-02-19', '2025-02-26', '2025-03-05', '2025-03-12'],
    contact: {
      phone: '+234 821 234 5678',
      email: 'elite@abujaelite.com',
      address: '606 Maitama, Abuja FCT'
    },
    images: [
      'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg',
      'https://images.pexels.com/photos/1024983/pexels-photo-1024983.jpeg',
      'https://images.pexels.com/photos/3014019/pexels-photo-3014019.jpeg'
    ]
  },

  // Photographers
  {
    id: '22',
    name: 'LensCraft Studios',
    category: 'photographers',
    location: 'Lagos',
    price: '₦120,000 - ₦350,000',
    rating: 4.9,
    reviews: 178,
    image: 'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg',
    description: 'Professional photography and videography studio capturing your special moments with artistic flair.',
    services: ['Wedding Photography', 'Event Photography', 'Videography', 'Photo Editing'],
    availability: ['2025-02-16', '2025-02-23', '2025-03-02', '2025-03-09'],
    contact: {
      phone: '+234 822 345 6789',
      email: 'lens@lenscraft.com',
      address: '707 Surulere, Lagos State'
    },
    images: [
      'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg',
      'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      'https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg'
    ]
  },
  {
    id: '23',
    name: 'Flash & Frame Photography',
    category: 'photographers',
    location: 'Abuja',
    price: '₦100,000 - ₦280,000',
    rating: 4.7,
    reviews: 145,
    image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
    description: 'Creative photography team specializing in candid moments and artistic compositions.',
    services: ['Candid Photography', 'Portrait Sessions', 'Event Coverage', 'Digital Albums'],
    availability: ['2025-02-18', '2025-02-25', '2025-03-04', '2025-03-11'],
    contact: {
      phone: '+234 823 456 7890',
      email: 'flash@flashframe.com',
      address: '808 Wuse, Abuja FCT'
    },
    images: [
      'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg',
      'https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg',
      'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg'
    ]
  },
  {
    id: '24',
    name: 'Moments Media',
    category: 'photographers',
    location: 'Port Harcourt',
    price: '₦90,000 - ₦250,000',
    rating: 4.6,
    reviews: 112,
    image: 'https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg',
    description: 'Comprehensive media coverage for events including photography, videography, and live streaming.',
    services: ['Photography', 'Videography', 'Live Streaming', 'Social Media Content'],
    availability: ['2025-02-20', '2025-02-27', '2025-03-06', '2025-03-13'],
    contact: {
      phone: '+234 824 567 8901',
      email: 'moments@momentsmedia.com',
      address: '909 D-Line, Port Harcourt, Rivers State'
    },
    images: [
      'https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg',
      'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg',
      'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg'
    ]
  }
];

export const categories = [
  { id: 'halls', label: 'Event Halls', icon: '🏛️' },
  { id: 'music', label: 'Music & Entertainment', icon: '🎵' },
  { id: 'mcs', label: 'MCs & Hosts', icon: '🎤' },
  { id: 'decorators', label: 'Decorators', icon: '🎨' },
  { id: 'caterers', label: 'Caterers', icon: '🍽️' },
  { id: 'security', label: 'Security', icon: '🛡️' },
  { id: 'planners', label: 'Event Planners', icon: '📋' },
  { id: 'photographers', label: 'Photographers', icon: '📸' }
];

export const locations = ['Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan'];

export const testimonials = [
  {
    id: 1,
    name: 'Adebayo Johnson',
    location: 'Lagos',
    rating: 5,
    text: 'EventNaija helped us find the perfect vendors for our wedding. Everything was seamless!',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg'
  },
  {
    id: 2,
    name: 'Funmi Adeleke',
    location: 'Abuja',
    rating: 5,
    text: 'Professional service and amazing vendors. Our corporate event was a huge success.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
  },
  {
    id: 3,
    name: 'Emeka Okafor',
    location: 'Port Harcourt',
    rating: 5,
    text: 'The platform made it so easy to compare vendors and book everything in one place.',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg'
  }
];