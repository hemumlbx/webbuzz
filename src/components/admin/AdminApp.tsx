"use client";

import { ConvexAuthProvider, useAuthActions } from "@convex-dev/auth/react";
import { DEFAULT_MIN_PASSWORD_LENGTH } from "@convex-dev/auth/methods/username-password";
import { useSignInWithUsernamePassword, useSignUpWithUsernamePassword } from "@convex-dev/auth/methods/username-password/react";
import { Authenticated, AuthLoading, ConvexReactClient, Unauthenticated, useQuery } from "convex/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { api } from "../../../convex/_generated/api";
import { Btn, Field, input, Spinner } from "./ui";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
const convex = convexUrl ? new ConvexReactClient(convexUrl) : null;

export function AdminApp({ children }: { children: ReactNode }) {
  if (!convex) {
    return <p className="p-10 text-ink-600">The admin panel needs NEXT_PUBLIC_CONVEX_URL to be set.</p>;
  }
  return (
    <ConvexAuthProvider
      client={convex}
      storageNamespace="webbuzz-admin"
      api={{ refreshSession: api.auth.refreshSession, signOut: api.auth.signOut, isAuthenticated: api.auth.isAuthenticated }}
    >
      <div className="min-h-screen bg-ink-50">
        <AuthLoading><Spinner /></AuthLoading>
        <Unauthenticated><SignIn /></Unauthenticated>
        <Authenticated><Shell>{children}</Shell></Authenticated>
      </div>
    </ConvexAuthProvider>
  );
}

const NAV = [
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/insights", label: "Insights" },
  { href: "/admin/account", label: "Account" },
];

function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const me = useQuery(api.users.me);
  const newCount = useQuery(api.leads.newCount);
  const { signOut } = useAuthActions();
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink-100 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src="/webbuzz-logo.png" alt="WebBuzz" width={112} height={40} className="h-8 w-auto" />
            <span className="rounded-full bg-ink-950 px-2.5 py-0.5 text-xs font-semibold text-white">Admin</span>
          </Link>
          <nav className="flex gap-1">
            {NAV.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <Link key={n.href} href={n.href} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-brand-50 text-brand-700" : "text-ink-600 hover:bg-ink-50 hover:text-ink-950"}`}>
                  {n.label}
                  {n.href === "/admin/enquiries" && !!newCount && (
                    <span className="rounded-full bg-brand-500 px-1.5 py-0.5 text-[0.7rem] font-bold leading-none text-white">{newCount >= 100 ? "99+" : newCount}</span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-3 text-sm">
            <Link href="/" target="_blank" className="hidden text-ink-500 hover:text-ink-950 sm:block">View site ↗</Link>
            <span className="hidden text-ink-400 sm:block">{me?.username}</span>
            <Btn variant="secondary" onClick={() => void signOut()}>Sign out</Btn>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8">{children}</main>
    </>
  );
}

function SignIn() {
  const signupOpen = useQuery(api.users.signupOpen);
  const { signIn, pending: signingIn } = useSignInWithUsernamePassword(api.auth);
  const { signUp, pending: signingUp } = useSignUpWithUsernamePassword(api.auth);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const creating = signupOpen === true;
  const pending = signingIn || signingUp;

  return (
    <div className="flex min-h-screen items-center justify-center p-5">
      <form
        className="w-full max-w-sm rounded-2xl border border-ink-100 bg-white p-8 shadow-xl shadow-ink-900/5"
        onSubmit={async (e) => {
          e.preventDefault();
          setError(null);
          const result = creating ? await signUp({ username, password }) : await signIn({ username, password });
          if (result.status === "complete") return;
          const u = result.userError as { error: string; minimumLength?: number; retryAfterMs?: number };
          setError(
            {
              USER_NOT_FOUND: "Incorrect username or password.",
              INVALID_CREDENTIALS: "Incorrect username or password.",
              RATE_LIMITED: `Too many attempts. Try again in ${Math.ceil((u.retryAfterMs ?? 60000) / 1000)} seconds.`,
              PASSWORD_TOO_SHORT: `Password must be at least ${u.minimumLength} characters.`,
              PASSWORD_TOO_COMMON: "That password is too common. Please choose another.",
              USERNAME_TAKEN: "That username is already taken.",
            }[u.error] ?? (creating ? "Could not create the account. Sign-up may be closed." : "Something went wrong. Please try again."),
          );
        }}
      >
        <Image src="/webbuzz-logo.png" alt="WebBuzz" width={140} height={50} className="h-10 w-auto" />
        <h1 className="mt-6 font-display text-xl font-bold text-ink-950">{creating ? "Create the admin account" : "Sign in to admin"}</h1>
        {creating && <p className="mt-2 text-sm text-ink-600">This is a one-time step. Once created, nobody else can sign up.</p>}
        <div className="mt-6 space-y-4">
          <Field label="Username">
            <input id="username" name="username" className={input} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required disabled={pending} />
          </Field>
          <Field label="Password">
            <input
              id="password"
              name="password"
              type="password"
              className={input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={creating ? "new-password" : "current-password"}
              minLength={creating ? DEFAULT_MIN_PASSWORD_LENGTH : undefined}
              required
              disabled={pending}
            />
          </Field>
        </div>
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <Btn type="submit" disabled={pending || signupOpen === undefined} className="mt-6 w-full py-2.5">
          {pending ? "Please wait…" : creating ? "Create account" : "Sign in"}
        </Btn>
      </form>
    </div>
  );
}
