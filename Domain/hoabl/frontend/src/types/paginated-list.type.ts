
export type PaginatedListApiResponse<T> = {
  statusCode: number;
  message: string | null;
  data: T[];
  results?: T[];
  hasNextPage: boolean;
  next: string | null;
  previous: string | null;
  count: number;
};
