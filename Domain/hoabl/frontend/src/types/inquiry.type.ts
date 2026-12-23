import type { PaginatedListApiResponse } from "@/types/paginated-list.type";

export type InquiryListItem = {
  id: string;
  name: string;
  email: string;
  phone: string;
  page_url: string;
};

export type InquiryListApiResponse = PaginatedListApiResponse<InquiryListItem>;

export type PrePropertyEnquiryProperty = {
  id: string;
  main_image?: string | null;
  title?: string | null;
  description?: string | null;
  locality?: string | null;
  address?: string | null;
  price_per_sqft?: string | null;
  flagship?: string | null;
};

export type ContactInquiryListItem = {
  id: string;
  property?: PrePropertyEnquiryProperty | null;
  name?: string;
  full_name?: string;
  email?: string;
  phone?: string;
  budget?: string | number | null;
  city?: string;
  interest?: string;
  message?: string;
  created_at?: string;
  updated_at?: string;
};

export type ContactInquiryListApiResponse =
  PaginatedListApiResponse<ContactInquiryListItem>;
