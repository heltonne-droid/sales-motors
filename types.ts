
export interface Vehicle {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Gasoline' | 'Electric' | 'Hybrid';
  engine: string;
  vin: string;
  stockNumber: string;
  images: string[];
  features: string[];
  description: string;
}

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  image: string;
}
