import { IDeveloperFullInfo } from "@/schema/developer.schema";
import type { PaginatedListApiResponse } from "@/types/paginated-list.type";
import { z } from "zod";

export type IDeveloperFullInfo = z.infer<typeof IDeveloperFullInfo> & {
  id?: string | number;
};

export type DevelopersListApiResponse =
  PaginatedListApiResponse<IDeveloperFullInfo>;  