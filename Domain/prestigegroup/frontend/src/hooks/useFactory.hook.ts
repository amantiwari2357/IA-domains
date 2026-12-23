import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { AppError, isServerAppError } from "@/lib/api";

export type CreateMutationHookOptions = {
  showSuccessToast?: boolean;
};

export function createMutationHook<TPayload>(
  fn: (payload: TPayload) => Promise<unknown>,
  successMessage: string,
  errorMessage: string,
  options?: CreateMutationHookOptions
) {
  const showSuccessToast = options?.showSuccessToast !== false;

  return () =>
    useMutation({
      mutationFn: fn,
      onSuccess: () => {
        if (showSuccessToast) {
          toast.success(successMessage);
        }
      },
      onError: (err: unknown) => {
        if (isServerAppError(err)) return;
        if (err instanceof AppError && err.statusCode === 422) return;
        const serverMessage =
          err instanceof AppError && err.message?.trim() ? err.message : null;
        toast.error(serverMessage ?? errorMessage);
      },
    });
}