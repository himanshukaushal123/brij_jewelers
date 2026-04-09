export type Category = 'Rings' | 'Necklaces' | 'Earrings' | 'Bangles';
export type MetalType = 'Gold' | 'Silver' | 'Platinum';
export type Occasion = 'Wedding' | 'Daily wear' | 'Party';

export interface Product {
  id: string;
  name: string;
  category: Category;
  metal: MetalType;
  occasion: Occasion;
  makingCharges: number;
  diamondAmount?: number;
  weight?: number; // Net Gold Weight in grams
  purity?: '24K' | '22K' | '18K';
  description: string;
  image: string;
  modelPath?: string;
  barcode: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  image?: string;
}
