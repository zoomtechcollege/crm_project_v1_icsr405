export const USER_APPROVAL_STATUSES = ["pending", "approved", "rejected"] as const;
export type UserApprovalStatus = (typeof USER_APPROVAL_STATUSES)[number];

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  approvalStatus: UserApprovalStatus;
  isActive: boolean;
  createdAt: string;
}

export interface UsersQueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
  approvalStatus?: UserApprovalStatus | "all";
}

export interface UpdateUserPayload {
  fullName: string;
  role: string;
  phone?: string;
}
