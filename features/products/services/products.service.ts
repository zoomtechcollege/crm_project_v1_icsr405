import { httpClient } from "@/lib/axios";
import type { PaginatedResponse } from "@/features/_shared/types/pagination";
import type {
  Product,
  ProductCreatePayload,
  ProductUpdatePayload,
  ProductsQueryParams,
} from "@/features/products/types/product.types";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "p-1",
    name: "מסך מחשב 24 אינץ׳",
    description: "מסך IPS ברזולוציה גבוהה, מתאים לעבודה ולמשחקים.",
    sku: "MON-24",
    price: 790,
    currency: "ILS",
    stockQuantity: 42,
    isPublished: true,
    imageUrl: "https://placehold.co/400x300/png",
    categoryId: "cat-monitors",
  },
  {
    id: "p-2",
    name: "מקלדת מכנית",
    description: "מתגים כחולים, תאורת RGB.",
    sku: "KEY-MECH",
    price: 350,
    currency: "ILS",
    stockQuantity: 8,
    isPublished: true,
    categoryId: "cat-keyboards",
  },
  {
    id: "p-3",
    name: "עכבר אלחוטי",
    description: "חיישן דיוק גבוה, סוללה ל־12 חודשים.",
    sku: "MOUSE-WL",
    price: 129,
    currency: "ILS",
    stockQuantity: 0,
    isPublished: false,
    categoryId: "cat-mice",
  },
];

function buildQuery(params: ProductsQueryParams = {}): URLSearchParams {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.pageSize) query.set("pageSize", String(params.pageSize));
  if (params.search) query.set("search", params.search);
  if (params.categoryId) query.set("categoryId", params.categoryId);
  return query;
}

function getProductsFallback(params: ProductsQueryParams = {}): PaginatedResponse<Product> {
  let data = MOCK_PRODUCTS;
  if (params.categoryId) {
    data = data.filter((product) => product.categoryId === params.categoryId);
  }
  return {
    data,
    meta: { page: 1, pageSize: 10, totalItems: data.length, totalPages: 1 },
  };
}

export async function getProducts(params: ProductsQueryParams = {}): Promise<PaginatedResponse<Product>> {
  try {
    const query = buildQuery(params);
    const endpoint = query.size > 0 ? `/products?${query.toString()}` : "/products";
    const response = await httpClient.get<PaginatedResponse<Product>>(endpoint);
    return response.data;
  } catch {
    return getProductsFallback(params);
  }
}

export async function getProductById(id: string): Promise<Product> {
  try {
    const response = await httpClient.get<Product>(`/products/${id}`);
    return response.data;
  } catch {
    const found = MOCK_PRODUCTS.find((product) => product.id === id);
    if (found) return { ...found };
    throw new Error("מוצר לא נמצא");
  }
}

export async function updateProduct(id: string, payload: ProductUpdatePayload): Promise<Product> {
  try {
    const response = await httpClient.patch<Product>(`/products/${id}`, payload);
    return response.data;
  } catch {
    const existing = MOCK_PRODUCTS.find((product) => product.id === id);
    if (!existing) throw new Error("מוצר לא נמצא");
    return { ...existing, ...payload, id };
  }
}

export async function createProduct(payload: ProductCreatePayload): Promise<Product> {
  try {
    const response = await httpClient.post<Product>("/products", payload);
    return response.data;
  } catch {
    return {
      ...payload,
      id: `p-${Date.now()}`,
    };
  }
}
