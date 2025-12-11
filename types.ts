export enum ProductType {
  SILVER = 'SILVER',
  STEEL = 'STEEL'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  type: ProductType;
  image: string;
  additionalImages?: string[];
  category: string;
  description: string;
  inStock?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  name: string;
  image: string;
  filterValue: string;
}