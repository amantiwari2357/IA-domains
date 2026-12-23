export type AdminContactTableRow = {
  id?: string | number;
  full_name: string;
  email: string;
  phone: string;
  page_url?: string | null;
  profile_image: string;
  state: string | null;
  city: string | null;
};
