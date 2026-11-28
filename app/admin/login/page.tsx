"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function AdminLogin() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const form = new FormData(e.currentTarget);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
      });
      if (signInError) throw signInError;
      router.replace("/admin");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-orb admin-login-orb-one" />
      <div className="admin-login-orb admin-login-orb-two" />
      <div className="admin-login-wrap">
        <Link href="/" className="admin-login-back">← <span>Back to Isuzu Motors</span></Link>
        <section className="admin-login-card" aria-labelledby="admin-login-title">
          <div className="admin-login-brand">
            <span className="admin-login-mark">I</span>
            <span><strong>ISUZU MOTORS</strong><small>SECURE ADMINISTRATION</small></span>
          </div>
          <div className="admin-login-rule"><span /></div>
          <div className="admin-login-kicker">ADMINISTRATOR ACCESS <i /></div>
          <h1 id="admin-login-title">Welcome <em>back.</em></h1>
          <p className="admin-login-description">Sign in with your authorised administrator account to manage the Isuzu Motors marketplace.</p>

          <form className="admin-login-form" onSubmit={submit}>
            <label htmlFor="admin-email">Email address</label>
            <input
              id="admin-email"
              name="email"
              type="email"
              placeholder="name@example.com"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              required
              disabled={busy}
            />

            <div className="admin-login-password-label">
              <label htmlFor="admin-password">Password</label>
              <span>Protected sign-in</span>
            </div>
            <div className="admin-login-password-field">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                disabled={busy}
              />
              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>

            {error && <p className="admin-login-error" role="alert">{error}</p>}
            <button className="admin-login-submit" type="submit" disabled={busy}>
              <span>{busy ? "Authenticating..." : "Sign in to dashboard"}</span>
              <span aria-hidden="true">{busy ? "…" : "↗"}</span>
            </button>
          </form>
          <div className="admin-login-foot"><span className="admin-login-lock">◆</span> Secure access · Isuzu Motors</div>
        </section>
        <p className="admin-login-copyright">© {new Date().getFullYear()} ISUZU MOTORS. AUTHORISED PERSONNEL ONLY.</p>
      </div>
    </main>
  );
}
