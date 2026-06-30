export interface Product {
  id: string;
  name: string;
  category: 'men' | 'women' | 'kids' | 'sportswear' | 'streetwear' | 'luxury-fashion' | 'denim' | 'knitwear';
  price: number;
  description: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  fabric: string;
  details: string[];
  moq: number; // Minimum Order Quantity
  leadTime: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  rating: number;
  reviews: { author: string; rating: number; comment: string; date: string }[];
}

export interface ManufacturingCapability {
  id: string;
  title: string;
  description: string;
  image: string;
  details: string[];
}

export interface Certification {
  id: string;
  name: string;
  fullName: string;
  image: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Fashion Trends' | 'Manufacturing Insights' | 'Industry News' | 'Textile Technology';
  date: string;
  excerpt: string;
  content: string;
  image: string;
  readTime: string;
}

export interface CareerPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Contract';
  experience: string;
  description: string;
  requirements: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Manufacturing' | 'MOQ & Orders' | 'Shipping & Logistics' | 'Quality & Customization';
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
}

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  productName: string;
  quantity: number;
  message: string;
  status: 'pending' | 'reviewed' | 'responded';
  createdAt: string;
}

export type ViewType =
  | 'home'
  | 'about'
  | 'manufacturing'
  | 'products'
  | 'product-detail'
  | 'services'
  | 'sustainability'
  | 'certifications'
  | 'factory'
  | 'quality'
  | 'industries'
  | 'global-export'
  | 'blog'
  | 'career'
  | 'faq'
  | 'contact'
  | 'cart'
  | 'wishlist'
  | 'dashboard';
