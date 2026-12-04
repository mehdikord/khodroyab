import React from "react";
import type { Metadata } from "next";

import prisma from "@/lib/prisma";
import { requireAdminAccess } from "@/lib/auth/guards";
import { USER_DIRECTORY_ACCESS, hasPermission } from "@/lib/auth/permissions";
import { userRecordInclude, userToRecord } from "@/lib/users";
import { UsersManager } from "@/components/admin/users/UsersManager";
import { isUserFilter } from "@/lib/users-shared";
import { getActiveUserCodes } from "@/lib/user-codes";
import { listProvinceOptions } from "@/lib/branches";

export const metadata: Metadata = {
  title: "مدیریت کاربران | پنل مدیریت خودرو یاب",
  robots: "noindex, nofollow",
};

export const dynamic = "force-dynamic";

export default async function AdminUsersPage(props: { searchParams: Promise<{ filter?: string }> }) {
  const searchParams = await props.searchParams;
  // Ads / price-table admins may browse users (read-only) to act on their behalf.
  const admin = await requireAdminAccess(USER_DIRECTORY_ACCESS);

  const users = await prisma.user.findMany({
    include: userRecordInclude,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });

  const [codes, provinces] = await Promise.all([getActiveUserCodes(users.map((user) => user.id)), listProvinceOptions()]);

  return (
    <UsersManager
      initialUsers={users.map(userToRecord)}
      currentCodes={Object.fromEntries(Array.from(codes, ([id, value]) => [id, value.code]))}
      initialFilter={isUserFilter(searchParams.filter) ? searchParams.filter : "all"}
      canManage={hasPermission(admin, "users")}
      provinces={provinces}
    />
  );
}
