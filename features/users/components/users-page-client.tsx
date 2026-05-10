"use client";

import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { UserConfirmActionDialog, type UserConfirmAction } from "@/features/users/components/user-confirm-action-dialog";
import { UserDetailsDialog } from "@/features/users/components/user-details-dialog";
import { UserEditDialog } from "@/features/users/components/user-edit-dialog";
import { UsersTable } from "@/features/users/components/users-table";
import { useUsersTable } from "@/features/users/hooks/use-users-table";
import type { User } from "@/features/users/types/user.types";

type UsersPageClientProps = {
  initialUsers: User[];
};

export function UsersPageClient({ initialUsers }: UsersPageClientProps) {
  const [users, setUsers] = useState(initialUsers);
  const [detailsUser, setDetailsUser] = useState<User | null>(null);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [confirm, setConfirm] = useState<{ user: User; action: UserConfirmAction } | null>(null);

  const { filteredUsers, searchTerm, setSearchTerm, approvalFilter, setApprovalFilter } = useUsersTable(users);

  const mergeUser = (updated: User) => {
    setUsers((previous) => previous.map((row) => (row.id === updated.id ? updated : row)));
  };

  if (users.length === 0) {
    return <EmptyState title="אין משתמשים" description="לא נמצאו משתמשים להצגה." />;
  }

  return (
    <>
      <UsersTable
        users={filteredUsers}
        searchTerm={searchTerm}
        approvalFilter={approvalFilter}
        onSearchTermChange={setSearchTerm}
        onApprovalFilterChange={setApprovalFilter}
        onShowDetails={setDetailsUser}
        onEdit={setEditUser}
        onApprove={(user) => setConfirm({ user, action: "approve" })}
        onReject={(user) => setConfirm({ user, action: "reject" })}
        onDeactivate={(user) => setConfirm({ user, action: "deactivate" })}
      />
      <UserDetailsDialog user={detailsUser} open={Boolean(detailsUser)} onClose={() => setDetailsUser(null)} />
      <UserEditDialog
        user={editUser}
        open={Boolean(editUser)}
        onClose={() => setEditUser(null)}
        onSaved={mergeUser}
      />
      <UserConfirmActionDialog
        user={confirm?.user ?? null}
        action={confirm?.action ?? null}
        open={Boolean(confirm)}
        onClose={() => setConfirm(null)}
        onDone={mergeUser}
      />
    </>
  );
}
