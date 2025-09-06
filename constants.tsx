
import { Vehicle, Testimonial } from './types';

export const VEHICLES: Vehicle[] = [
  {
    id: 1,
    make: 'Porsche',
    model: '911 GT3',
    year: 2023,
    price: 250000,
    mileage: 1500,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    engine: '4.0L Flat-6',
    vin: 'WP0ZZZ99ZPS123456',
    stockNumber: 'P911GT3',
    images: [
      'https://picsum.photos/seed/porsche1/1200/800',
      'https://picsum.photos/seed/porsche2/1200/800',
      'https://picsum.photos/seed/porsche3/1200/800',
    ],
    features: ['Carbon Fiber Roof', 'Bose Surround Sound', 'Front Axle Lift System', 'Sport Chrono Package'],
    description: 'The pinnacle of performance, the 911 GT3 offers an unfiltered driving experience with its high-revving naturally aspirated engine and track-focused aerodynamics.'
  },
  {
    id: 2,
    make: 'Ferrari',
    model: 'SF90 Stradale',
    year: 2022,
    price: 625000,
    mileage: 800,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    engine: '4.0L Twin-Turbo V8 + 3 Electric Motors',
    vin: 'ZFF82BFA9N0123457',
    stockNumber: 'FSF90',
    images: [
      'https://picsum.photos/seed/ferrari1/1200/800',
      'https://picsum.photos/seed/ferrari2/1200/800',
      'https://picsum.photos/seed/ferrari3/1200/800',
    ],
    features: ['Assetto Fiorano Package', 'Carbon Fiber Wheels', 'Premium Hi-Fi System', 'Full Electric Mode'],
    description: 'Ferrari\'s first-ever PHEV, the SF90 Stradale, redefines supercar performance with a staggering 986 horsepower and cutting-edge hybrid technology.'
  },
  {
    id: 3,
    make: 'Lamborghini',
    model: 'Huracan STO',
    year: 2023,
    price: 415000,
    mileage: 500,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    engine: '5.2L V10',
    vin: 'ZHWUCKGNXPLA12348',
    stockNumber: 'LHSTO',
    images: [
      'https://picsum.photos/seed/lambo1/1200/800',
      'https://picsum.photos/seed/lambo2/1200/800',
      'https://picsum.photos/seed/lambo3/1200/800',
    ],
    features: ['Full Carbon Fiber Body', 'Akrapovic Exhaust System', 'Telemetry System', 'Racing Harnesses'],
    description: 'A super-sports car created with a singular purpose: to deliver all the feel and technology of a genuine race car in a road-legal model.'
  },
  {
    id: 4,
    make: 'Audi',
    model: 'RS e-tron GT',
    year: 2024,
    price: 145000,
    mileage: 2000,
    transmission: 'Automatic',
    fuelType: 'Electric',
    engine: 'Dual Electric Motors',
    vin: 'WA123456789ABCDEF',
    stockNumber: 'AETRON',
    images: [
      'https://picsum.photos/seed/audi1/1200/800',
      'https://picsum.photos/seed/audi2/1200/800',
      'https://picsum.photos/seed/audi3/1200/800',
    ],
    features: ['Carbon Ceramic Brakes', 'Bang & Olufsen 3D Sound', 'Panoramic Glass Roof', 'Matrix-design LED headlights'],
    description: 'The Audi RS e-tron GT embodies the future of performance. With its stunning design and electrifying acceleration, it is a grand tourer for a new era.'
  },
  {
    id: 5,
    make: 'BMW',
    model: 'M5 Competition',
    year: 2023,
    price: 120000,
    mileage: 5500,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    engine: '4.4L Twin-Turbo V8',
    vin: 'WBS123456789GHIJK',
    stockNumber: 'BMWM5C',
    images: [
      'https://picsum.photos/seed/bmw1/1200/800',
      'https://picsum.photos/seed/bmw2/1200/800',
      'https://picsum.photos/seed/bmw3/1200/800',
    ],
    features: ['M Sport Exhaust System', 'Bowers & Wilkins Diamond Surround Sound', 'Executive Package', 'M Driver\'s Package'],
    description: 'The BMW M5 Competition is the ultimate executive super-sedan, blending breathtaking performance with everyday usability and luxury.'
  },
  {
    id: 6,
    make: 'Mercedes-AMG',
    model: 'GT Black Series',
    year: 2021,
    price: 450000,
    mileage: 2200,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    engine: '4.0L Bi-Turbo V8',
    vin: 'WDD123456789LMNOP',
    stockNumber: 'AMGGTBS',
    images: [
      'https://picsum.photos/seed/merc1/1200/800',
      'https://picsum.photos/seed/merc2/1200/800',
      'https://picsum.photos/seed/merc3/1200/800',
    ],
    features: ['Adjustable Carbon Fiber Aerodynamics', 'AMG Track Package', 'Burmester High-End Surround Sound', 'Titanium Roll Cage'],
    description: 'The most powerful AMG V8 series engine of all time, the most expressive design, the most elaborate aerodynamics. The AMG GT Black Series is a street-legal race car.'
  },
  {
    id: 7,
    make: 'McLaren',
    model: '765LT',
    year: 2021,
    price: 550000,
    mileage: 1100,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    engine: '4.0L Twin-Turbo V8',
    vin: 'SBM123456789QRSTU',
    stockNumber: 'MC765LT',
    images: [
      'https://picsum.photos/seed/mclaren1/1200/800',
      'https://picsum.photos/seed/mclaren2/1200/800',
      'https://picsum.photos/seed/mclaren3/1200/800',
    ],
    features: ['Full Titanium Exhaust', 'MSO Defined Carbon Fibre Body', 'Lightweight Alcantara Interior', 'Track Telemetry'],
    description: 'Lighter, more powerful, and with even higher levels of performance on both road and track, the 765LT is the latest in a line of \'Longtail\' McLarens and the most dynamically advanced and engaging LT model ever.'
  },
  {
    id: 8,
    make: 'Aston Martin',
    model: 'DBS Superleggera',
    year: 2022,
    price: 330000,
    mileage: 4000,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    engine: '5.2L Twin-Turbo V12',
    vin: 'SCF123456789VWXYZ',
    stockNumber: 'AMDBS',
    images: [
      'https://picsum.photos/seed/aston1/1200/800',
      'https://picsum.photos/seed/aston2/1200/800',
      'https://picsum.photos/seed/aston3/1200/800',
    ],
    features: ['Caithness Leather Interior', 'Bang & Olufsen BeoSound Audio', 'Carbon Fibre Splitter & Diffuser', 'Heated & Ventilated Seats'],
    description: 'The Aston Martin DBS Superleggera is the ultimate production Aston Martin. A brute in a suit, it combines ferocious performance with timeless style and luxury.'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Alex Johnson',
    location: 'Miami, FL',
    quote: 'The team at Quantum Auto Group provided the most seamless and professional car buying experience I\'ve ever had. Their attention to detail and passion for performance cars is unmatched.',
    image: 'https://picsum.photos/seed/person1/200/200'
  },
  {
    name: 'Samantha Lee',
    location: 'Los Angeles, CA',
    quote: 'I found my dream car here after searching for months. The inventory is incredible, and the staff was knowledgeable and not pushy at all. Highly recommend!',
    image: 'https://picsum.photos/seed/person2/200/200'
  },
  {
    name: 'David Chen',
    location: 'New York, NY',
    quote: 'From financing to delivery, every step was handled with utmost care. Quantum Auto Group isn\'t just a dealership; it\'s a top-tier service for enthusiasts.',
    image: 'https://picsum.photos/seed/person3/200/200'
  }
];
