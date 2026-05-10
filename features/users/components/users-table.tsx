"use client";

import type { User, UserApprovalStatus } from "@/features/users/types/user.types";
import { Button } from "@/components/ui/button";

const approvalFilterLabels: Record<UserApprovalStatus | "all", string> = {
  all: "כל סטטוסי האישור",
  pending: "ממתינים לאישור",
  approved: "מאושרים",
  rejected: "נדחו",
};

const approvalBadge: Record<UserApprovalStatus, string> = {
  pending: "bg-amber-100 text-amber-900",
  approved: "bg-emerald-100 text-emerald-900",
  rejected: "bg-red-100 text-red-900",
};

const approvalText: Record<UserApprovalStatus, string> = {
  pending: "ממתין",
  approved: "מאושר",
  rejected: "נדחה",
};

type UsersTableProps = {
  users: User[];
  searchTerm: string;
  approvalFilter: UserApprovalStatus | "all";
  onSearchTermChange: (value: string) => void;
  onApprovalFilterChange: (value: UserApprovalStatus | "all") => void;
  onShowDetails: (user: User) => void;
  onEdit: (user: User) => void;
  onApprove: (user: User) => void;
  onReject: (user: User) => void;
  onDeactivate: (user: User) => void;
};

export function UsersTable({
  users,
  searchTerm,
  approvalFilter,
  onSearchTermChange,
  onApprovalFilterChange,
  onShowDetails,
  onEdit,
  onApprove,
  onReject,
  onDeactivate,
}: UsersTableProps) {
  return (
    <section className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="חיפוש לפי שם, אימייל או תפקיד"
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm sm:max-w-sm"
        />
        <select
          value={approvalFilter}
          onChange={(event) => onApprovalFilterChange(event.target.value as UserApprovalStatus | "all")}
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm sm:max-w-56"
        >
          {(Object.keys(approvalFilterLabels) as (UserApprovalStatus | "all")[]).map((value) => (
            <option key={value} value={value}>
              {approvalFilterLabels[value]}
            </option>
          ))}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-right text-zinc-600">
              <th className="p-2">שם</th>
              <th className="p-2">אימייל</th>
              <th className="p-2">תפקיד</th>
              <th className="p-2">אישור</th>
              <th className="p-2">פעיל</th>
              <th className="p-2">פעולות</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-zinc-100">
                <td className="p-2 font-medium">{user.fullName}</td>
                <td className="p-2">{user.email}</td>
                <td className="p-2">{user.role}</td>
                <td className="p-2">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${approvalBadge[user.approvalStatus]}`}
                  >
                    {approvalText[user.approvalStatus]}
                  </span>
                </td>
                <td className="p-2">{user.isActive ? "כן" : "לא"}</td>
                <td className="p-2">
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" size="sm" onClick={() => onShowDetails(user)}>
                      פרטים
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(user)}
                      disabled={!user.isActive}
                    >
                      עריכה
                    </Button>
                    {user.approvalStatus === "pending" ? (
                      <>
                        <Button type="button" size="sm" onClick={() => onApprove(user)}>
                          אישור
                        </Button>
                        <Button type="button" variant="outline" size="sm" onClick={() => onReject(user)}>
                          דחייה
                        </Button>
                      </>
                    ) : null}
                    {user.approvalStatus === "approved" && user.isActive ? (
                      <Button type="button" variant="outline" size="sm" onClick={() => onDeactivate(user)}>
                        השבתה
                      </Button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
