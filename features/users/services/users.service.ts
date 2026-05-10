import { httpClient } from "@/lib/axios";
import type { PaginatedResponse } from "@/features/_shared/types/pagination";
import type { UpdateUserPayload, User, UsersQueryParams } from "@/features/users/types/user.types";

function buildQuery(params: UsersQueryParams = {}): URLSearchParams {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.pageSize) query.set("pageSize", String(params.pageSize));
  if (params.search) query.set("search", params.search);
  if (params.approvalStatus && params.approvalStatus !== "all") {
    query.set("approvalStatus", params.approvalStatus);
  }
  return query;
}

function getUsersFallback(): PaginatedResponse<User> {
  const now = new Date().toISOString();
  const data: User[] = [
    {
      id: "u-1",
      fullName: "דנה כהן",
      email: "dana@example.com",
      phone: "050-1112233",
      role: "מנהלת",
      approvalStatus: "approved",
      isActive: true,
      createdAt: now,
    },
    {
      id: "u-2",
      fullName: "אורי לוי",
      email: "uri@example.com",
      role: "צוות מכירות",
      approvalStatus: "pending",
      isActive: true,
      createdAt: now,
    },
    {
      id: "u-3",
      fullName: "מיכל גרין",
      email: "michal@example.com",
      phone: "052-9988776",
      role: "תמיכה",
      approvalStatus: "rejected",
      isActive: false,
      createdAt: now,
    },
  ];

  return {
    data,
    meta: { page: 1, pageSize: 10, totalItems: data.length, totalPages: 1 },
  };
}

export async function getUsers(params: UsersQueryParams = {}): Promise<PaginatedResponse<User>> {
  try {
    const query = buildQuery(params);
    const endpoint = query.size > 0 ? `/users?${query.toString()}` : "/users";
    const response = await httpClient.get<PaginatedResponse<User>>(endpoint);
    return response.data;
  } catch {
    return getUsersFallback();
  }
}

export async function getUserById(id: string): Promise<User> {
  const response = await httpClient.get<User>(`/users/${id}`);
  return response.data;
}

export async function updateUser(id: string, payload: UpdateUserPayload): Promise<User> {
  const response = await httpClient.patch<User>(`/users/${id}`, payload);
  return response.data;
}

export async function approveUser(id: string): Promise<User> {
  const response = await httpClient.patch<User>(`/users/${id}/approve`, {});
  return response.data;
}

export async function rejectUser(id: string): Promise<User> {
  const response = await httpClient.patch<User>(`/users/${id}/reject`, {});
  return response.data;
}

export async function deactivateUser(id: string): Promise<User> {
  const response = await httpClient.patch<User>(`/users/${id}/deactivate`, {});
  return response.data;
}
