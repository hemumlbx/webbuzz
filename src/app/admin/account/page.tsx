"use client";

import { DEFAULT_MIN_PASSWORD_LENGTH } from "@convex-dev/auth/methods/username-password";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { api } from "../../../../convex/_generated/api";
import { Btn, Field, input, PageTitle } from "@/components/admin/ui";

const MESSAGES: Record<string, string> = {
  INVALID_CREDENTIALS: "Your current password is incorrect.",
  RATE_LIMITED: "Too many attempts. Please wait a minute and try again.",
  PASSWORD_TOO_SHORT: `Your new password must be at least ${DEFAULT_MIN_PASSWORD_LENGTH} characters.`,
  PASSWORD_TOO_LONG: "Your new password is too long.",
  PASSWORD_HAS_SURROUNDING_WHITESPACE: "Your new password can't start or end with a space.",
  PASSWORD_TOO_COMMON: "That password is too common. Please choose another.",
  NOT_LOGGED_IN: "Your session has ended. Please sign in again.",
};

export default function AccountPage() {
  const me = useQuery(api.users.me);
  const changePassword = useMutation(api.auth.changePassword);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [others, setOthers] = useState(true);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  return (
    <>
      <PageTitle title="Account" />
      <form
        className="max-w-md space-y-4 rounded-xl bg-white p-6 ring-1 ring-ink-100"
        onSubmit={async (e) => {
          e.preventDefault();
          setPending(true);
          setStatus(null);
          try {
            const r = await changePassword({ currentPassword: current, newPassword: next, signOutOtherSessions: others });
            if (r.success) {
              setCurrent("");
              setNext("");
              setStatus({ ok: true, text: "Your password has been changed." });
            } else {
              setStatus({ ok: false, text: MESSAGES[r.userError.error] ?? "Could not change the password." });
            }
          } catch {
            setStatus({ ok: false, text: "Something went wrong. Please try again." });
          } finally {
            setPending(false);
          }
        }}
      >
        <h2 className="font-semibold text-ink-950">Change password</h2>
        <p className="text-sm text-ink-600">Signed in as <strong>{me?.username}</strong>.</p>
        <input id="username" name="username" type="text" value={me?.username ?? ""} autoComplete="username" readOnly hidden />
        <Field label="Current password">
          <input id="current-password" type="password" className={input} value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" required disabled={pending} />
        </Field>
        <Field label="New password">
          <input id="new-password" type="password" className={input} value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" minLength={DEFAULT_MIN_PASSWORD_LENGTH} required disabled={pending} />
        </Field>
        <label className="flex items-center gap-2 text-sm text-ink-700">
          <input type="checkbox" checked={others} onChange={(e) => setOthers(e.target.checked)} disabled={pending} />
          Sign out on all other devices
        </label>
        {status && <p className={`rounded-lg px-3 py-2 text-sm ${status.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{status.text}</p>}
        <Btn type="submit" disabled={pending}>{pending ? "Saving…" : "Change password"}</Btn>
      </form>
    </>
  );
}
