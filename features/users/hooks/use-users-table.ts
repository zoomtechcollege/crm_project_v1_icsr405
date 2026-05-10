"use client";

import { useMemo, useState } from "react";
import type { User, UserApprovalStatus } from "@/features/users/types/user.types";

export function useUsersTable(users: User[]) {
  const [searchTerm, setSearchTerm] = useState("");
  const [approvalFilter, setApprovalFilter] = useState<UserApprovalStatus | "all">("all");

  const filteredUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return users.filter((user) => {
      const matchesApproval = approvalFilter === "all" || user.approvalStatus === approvalFilter;
      if (!matchesApproval) return false;
      if (!term) return true;
      const haystack = `${user.fullName} ${user.email} ${user.phone ?? ""} ${user.role}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [users, searchTerm, approvalFilter]);

  return {
    filteredUsers,
    searchTerm,
    setSearchTerm,
    approvalFilter,
    setApprovalFilter,
  };
}
