import { toast } from "react-hot-toast";


export async function shareOrCopyUrl(url: string, title: string): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    if (navigator.share) {
      await navigator.share({ title, url });
      return;
    }
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    if (name === "AbortError") return;
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
      return;
    }
  } catch {
    
  }

  toast.error("Sharing is not supported on this device");
}
