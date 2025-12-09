export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  images: string[];
  rating: number;
  description: string;
  dimensions: string;
  features: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: number;
  user: string;
  text: string;
  stars: number;
  image?: string;
}

export interface Blueprint {
  id: string;
  materials: string[];
  hours: number;
  weight: string;
  type: string;
}

export interface ToastState {
  isVisible: boolean;
  message: string;
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
}
