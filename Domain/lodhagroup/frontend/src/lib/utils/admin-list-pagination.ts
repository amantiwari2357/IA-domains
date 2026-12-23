export const ADMIN_LIST_MAX_PER_PAGE = 9;

export function clampAdminListPerPage(perPage?: number): number {
  const v = Number(perPage);
  if (!Number.isFinite(v) || v < 1) return ADMIN_LIST_MAX_PER_PAGE;
  return Math.min(Math.floor(v), ADMIN_LIST_MAX_PER_PAGE);
}

export function normalizeAdminListPage(page?: number): number {
  return Math.max(1, Math.floor(Number(page) || 1));
}
