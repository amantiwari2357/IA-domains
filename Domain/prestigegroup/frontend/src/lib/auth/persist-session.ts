import {
  persistTokensToStorage,
} from "@/lib/auth/token-storage";

export type AgentLoginData = {
  user?: string;
  superuser?: boolean;
  access?: string;
  access_token?: string;
  token?: string;
  refresh?: string;
  refresh_token?: string;
  user_type?: string;
};

function setClientCookie(name: string, value: string, maxAgeSec: number) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSec}; SameSite=Lax`;
}

function pickToken(data: AgentLoginData | null | undefined): {
  access: string;
  refresh: string;
} {
  if (!data) return { access: "", refresh: "" };
  const access = String(
    data.access ?? data.access_token ?? data.token ?? "",
  ).trim();
  const refresh = String(data.refresh ?? data.refresh_token ?? "").trim();
  return { access, refresh };
}

export async function persistAgentSession(
  data: AgentLoginData | null | undefined,
  rememberMe = false,
) {
  const { access, refresh } = pickToken(data);
  if (!access) return;

  const accessMaxAge = rememberMe ? 60 * 60 * 24 * 7 : 60 * 60 * 8;
  const refreshMaxAge = 60 * 60 * 24 * 7;

  persistTokensToStorage({
    access,
    refresh,
    userType: "AGENT",
  });
  setClientCookie("access_token", access, accessMaxAge);
  if (refresh) {
    setClientCookie("refresh_token", refresh, refreshMaxAge);
  }
  setClientCookie("user_type", "AGENT", accessMaxAge);

  try {
    await fetch("/api/auth/set-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access,
        refresh,
        user_type: "AGENT",
        rememberMe,
      }),
    });
  } catch {
    
  }
}
