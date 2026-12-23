import type { AdminContactTableRow } from "@/types/admin-contact-table-row.type";
import type { InquiryListItem } from "@/types/inquiry.type";

export function inquiryListToTableRows(items: InquiryListItem[]): AdminContactTableRow[] {
  return items.map((item) => ({
    id: item.id,
    full_name: item.name ?? "—",
    email: item.email ?? "—",
    phone: item.phone ?? "—",
    page_url: item.page_url ?? "—",
    profile_image: "",
    state: null,
    city: null,
  }));
}
