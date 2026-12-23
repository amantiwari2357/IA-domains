import { PropertyFullSchema } from "@/schema/properties.schema";
import type { PaginatedListApiResponse } from "@/types/paginated-list.type";
import { z } from "zod";

export type IPropertyFullInfo = z.infer<typeof PropertyFullSchema> & {
  id?: string | number;
};

export type PropertiesListApiResponse =
  PaginatedListApiResponse<IPropertyFullInfo>;