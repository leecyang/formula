import { useState } from "react";
import {
  friendlyAuthError,
  normalizeUsername,
  usernameToEmail,
  validatePassword,
} from "./supabase.js";

export function AuthCard({ client }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setPassword("");
    setConfirmation("");
    setMessage("");
  };

  const submit = async (event) => {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);

    try {
      const normalizedUsername = normalizeUsername(username);
      const email = usernameToEmail(normalizedUsername);
      validatePassword(password);

      if (mode === "register" && password !== confirmation) {
        throw new Error("两次输入的密码不一致。");
      }

      if (mode === "register") {
        const { data, error } = await client.auth.signUp({
          email,
          password,
          options: { data: { username: normalizedUsername } },
        });
        if (error) throw error;
        if (!data.session) {
          throw new Error(
            "注册成功但未建立会话。请在 Supabase 中关闭 Confirm Email。",
          );
        }
      } else {
        const { error } = await client.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
    } catch (error) {
      setMessage(
        error.message?.startsWith("用户名") ||
          error.message?.startsWith("密码") ||
          error.message?.startsWith("两次") ||
          error.message?.startsWith("注册成功")
          ? error.message
          : friendlyAuthError(error, mode),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-brand" aria-hidden="true">
          ∑
        </div>
        <p className="auth-eyebrow">每日高数公式训练</p>
        <h1 id="auth-title">公式默写</h1>
        <p className="auth-intro">登录后开始训练，进度会在不同设备间同步。</p>

        <div className="auth-tabs" role="tablist" aria-label="账号操作">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            className={mode === "login" ? "active" : ""}
            onClick={() => switchMode("login")}
          >
            登录
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "register"}
            className={mode === "register" ? "active" : ""}
            onClick={() => switchMode("register")}
          >
            注册
          </button>
        </div>

        <form onSubmit={submit}>
          <label>
            用户名
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              minLength={3}
              maxLength={20}
              pattern="[A-Za-z0-9_]{3,20}"
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="username"
              placeholder="英文、数字或下划线"
              required
            />
          </label>
          <label>
            密码
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              maxLength={64}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              placeholder="8–64 位"
              required
            />
          </label>
          {mode === "register" ? (
            <label>
              再次输入密码
              <input
                type="password"
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                minLength={8}
                maxLength={64}
                autoComplete="new-password"
                required
              />
            </label>
          ) : null}

          {message ? (
            <p className="auth-message" role="alert">
              {message}
            </p>
          ) : null}

          <button className="auth-submit" type="submit" disabled={submitting}>
            {submitting
              ? "请稍候…"
              : mode === "register"
                ? "创建账号并开始"
                : "登录并继续"}
          </button>
        </form>

        <p className="password-warning">
          本站不验证邮箱，也不提供密码找回。请妥善保存密码。
        </p>
      </section>
    </main>
  );
}
