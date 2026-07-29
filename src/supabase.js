import { createClient } from "@supabase/supabase-js";

export const USERNAME_DOMAIN = "users.formula.invalid";
export const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/;

// These values are public browser credentials, not secrets. Keeping production
// defaults here lets Cloudflare Pages Git builds work even when build variables
// have not been configured; local/preview builds can still override them.
const DEFAULT_SUPABASE_URL = "https://ljdlhrftyspffzlijsfw.supabase.co";
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_svJqT33A18tHYiD-oQKJiQ_xXWzIJiv";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL;
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  DEFAULT_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabasePublishableKey,
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;

export function normalizeUsername(value) {
  return value.normalize("NFKC").trim().toLowerCase();
}

export function validateUsername(value) {
  const username = normalizeUsername(value);
  if (!USERNAME_PATTERN.test(username)) {
    throw new Error("用户名须为 3–20 位英文小写字母、数字或下划线。");
  }
  return username;
}

export function validatePassword(value) {
  if (value.length < 8 || value.length > 64) {
    throw new Error("密码须为 8–64 位。");
  }
  return value;
}

export function usernameToEmail(username) {
  return `${validateUsername(username)}@${USERNAME_DOMAIN}`;
}

export function usernameFromUser(user) {
  const metadataUsername = normalizeUsername(
    String(user?.user_metadata?.username ?? ""),
  );
  if (USERNAME_PATTERN.test(metadataUsername)) return metadataUsername;

  const email = String(user?.email ?? "");
  const suffix = `@${USERNAME_DOMAIN}`;
  return email.endsWith(suffix) ? email.slice(0, -suffix.length) : "用户";
}

export function friendlyAuthError(error, mode) {
  const message = String(error?.message ?? "").toLowerCase();
  if (
    message.includes("already registered") ||
    message.includes("already been registered") ||
    message.includes("user already exists")
  ) {
    return "该用户名已被注册。";
  }
  if (
    message.includes("invalid login credentials") ||
    message.includes("invalid credentials")
  ) {
    return "用户名或密码错误。";
  }
  if (message.includes("rate limit")) {
    return "操作过于频繁，请稍后再试。";
  }
  if (message.includes("fetch") || message.includes("network")) {
    return "无法连接服务器，请检查网络。";
  }
  return mode === "register" ? "注册失败，请稍后重试。" : "登录失败，请稍后重试。";
}
