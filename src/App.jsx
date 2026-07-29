import { useCallback, useEffect, useState } from "react";
import { AuthCard } from "./AuthCard.jsx";
import { loadPracticeHistory, recordPracticeResult } from "./progress.js";
import {
  isSupabaseConfigured,
  supabase,
  usernameFromUser,
} from "./supabase.js";
import { TrainingApp } from "./training-app.js";

const LEGACY_PROGRESS_KEY = "formula-recall-history-v1";

try {
  window.localStorage.removeItem(LEGACY_PROGRESS_KEY);
} catch {
  // Supabase Auth reports storage errors separately if session persistence fails.
}

function LoadingCard({ children }) {
  return (
    <main className="loading-shell">
      <div className="loading-card">
        <span className="loading-mark">∫</span>
        <p>{children}</p>
      </div>
    </main>
  );
}

function ConfigurationCard() {
  return (
    <main className="auth-shell">
      <section className="auth-card configuration-card">
        <div className="auth-brand" aria-hidden="true">
          ∑
        </div>
        <h1>需要连接 Supabase</h1>
        <p>
          请根据 <code>.env.example</code> 配置项目 URL 和 publishable key，
          然后重新构建应用。
        </p>
      </section>
    </main>
  );
}

export default function App() {
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [history, setHistory] = useState(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      return undefined;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (!nextSession) setHistory(null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const refreshHistory = useCallback(async () => {
    if (!supabase || !session?.user) return;
    setLoadError("");
    setHistory(null);
    try {
      setHistory(await loadPracticeHistory(supabase));
    } catch {
      setLoadError("无法读取云端进度，请检查网络和数据库配置。");
    }
  }, [session?.user?.id]);

  useEffect(() => {
    if (session?.user) refreshHistory();
  }, [refreshHistory, session?.user]);

  const saveResult = useCallback(
    (payload) => recordPracticeResult(supabase, payload),
    [],
  );

  const signOut = useCallback(async () => {
    setHistory(null);
    await supabase.auth.signOut();
  }, []);

  if (!isSupabaseConfigured) return <ConfigurationCard />;
  if (!authReady) return <LoadingCard>正在检查登录状态…</LoadingCard>;
  if (!session) return <AuthCard client={supabase} />;
  if (loadError) {
    return (
      <main className="auth-shell">
        <section className="auth-card configuration-card">
          <h1>进度读取失败</h1>
          <p role="alert">{loadError}</p>
          <button className="auth-submit" type="button" onClick={refreshHistory}>
            重试
          </button>
          <button className="secondary-action" type="button" onClick={signOut}>
            退出账号
          </button>
        </section>
      </main>
    );
  }
  if (!history) return <LoadingCard>正在同步你的公式本…</LoadingCard>;

  return (
    <TrainingApp
      initialHistory={history}
      onRecordResult={saveResult}
      username={usernameFromUser(session.user)}
      onSignOut={signOut}
    />
  );
}
