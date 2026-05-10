import { httpClient } from "@/lib/axios";
import type { PaginatedResponse } from "@/features/_shared/types/pagination";
import type { Category } from "@/features/products/types/category.types";

const MOCK_CATEGORIES: Category[] = [
  { id: "cat-monitors", name: "מסכים", displayOrder: 1 },
  { id: "cat-keyboards", name: "מקלדות", displayOrder: 2 },
  { id: "cat-mice", name: "עכברים", displayOrder: 3 },
  { id: "cat-accessories", name: "אביזרים נלווים", displayOrder: 4 },
];

type CategoriesResponse = Category[] | PaginatedResponse<Category>;

function isPaginated(payload: CategoriesResponse): payload is PaginatedResponse<Category> {
  return typeof payload === "object" && payload !== null && "data" in payload;
}

function sortCategories(categories: Category[]): Category[] {
  return [...categories].sort((a, b) => {
    const orderA = a.displayOrder ?? Number.POSITIVE_INFINITY;
    const orderB = b.displayOrder ?? Number.POSITIVE_INFINITY;
    if (orderA !== orderB) return orderA - orderB;
    return a.name.localeCompare(b.name, "he");
  });
}

export async function getCategories(): Promise<Category[]> {
  try {
    const response = await httpClient.get<CategoriesResponse>("/categories");
    const payload = response.data;
    const items = isPaginated(payload) ? payload.data : payload;
    return sortCategories(items);
  } catch {
    return sortCategories(MOCK_CATEGORIES);
  }
}
