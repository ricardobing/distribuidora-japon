export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  model: string;
  category: string;
  subcategory: string;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  specs: ProductSpec[];
  applications: string[];
  priceRange: string;
}

export type Category = {
  name: string;
  slug: string;
  image: string;
};
