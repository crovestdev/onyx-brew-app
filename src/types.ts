export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  roast: 'Light' | 'Medium' | 'Dark';
  notes: string;
  location: string;
  image: string;
  isBestseller?: boolean;
  isLimited?: boolean;
}

export interface NavItem {
  label: string;
  path: string;
}
