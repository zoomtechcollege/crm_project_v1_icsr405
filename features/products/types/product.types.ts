export interface Product {
  id: string;
  name: string;
  description: string;
  sku: string;
  price: number;
  currency: string;
  stockQuantity: number;
  isPublished: boolean;
  imageUrl?: string;
  categoryId?: string;
}

export interface ProductsQueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
  categoryId?: string;
}

export type ProductUpdatePayload = Omit<Product, "id">;

export type ProductCreatePayload = Omit<Product, "id">;
