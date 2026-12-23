import type { AdminContactTableRow } from "@/types/admin-contact-table-row.type";
import { dummyUsers } from "@/lib/dummy/admin-store";

export async function fetchAdminUsersListServer(): Promise<AdminContactTableRow[]> {
  return dummyUsers;
}
