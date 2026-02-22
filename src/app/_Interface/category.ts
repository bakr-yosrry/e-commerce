export interface Product {
  _id: string;
  title: string;
  price: number;
  imageCover: string;
  brand: {
    _id: string;
    name: string;
  };
  category: {
    _id: string;
    name: string;
  };
  ratingsAverage: number;
}

export interface CategoryWithProducts {
  _id: string;
  name: string;
  products: Product[];
}

// Response type for all categories
export interface CategoriesResponse {
  status: string;
  data: Category[];
}

export interface Category {
  _id: string;
  name: string;
  image?: string;
  slug?: string;
}
