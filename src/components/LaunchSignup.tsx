"use client";

import { useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";

// Netlify Forms. The form is registered by public/__forms.html, so the form
// name and field names here must match that file.
const FORM_NAME = "koi-pond-launch";
const ENDPOINT = "/__forms.html";

type Status = "idle" | "sending" | "done" | "error";

export default function LaunchSignup({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      setStatus(res.ok ? "done" : "error");
      if (res.ok) trackEvent("launch_signup", { form: FORM_NAME });
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p role="status" className="border border-white/10 bg-white/5 p-6 text-base text-white">
        Got it. I’ll email you when the pond is out.
      </p>
    );
  }

  return (
    <form
      name={FORM_NAME}
      method="POST"
      action={ENDPOINT}
      onSubmit={submit}
      className="border border-white/10 bg-white/5 p-6 text-base"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p hidden>
        <label>
          Leave this empty: <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <label htmlFor="launch-email" className="block font-semibold text-white">
        Tell me when it’s out
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="launch-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-describedby="launch-note"
          className="min-w-0 flex-1 border border-white/20 bg-gray-950 px-4 py-3 text-white placeholder:text-gray-500 focus:border-blue-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-500 disabled:opacity-60"
        >
          {status === "sending" ? "Sending" : "Email me"}
        </button>
      </div>
      <p id="launch-note" className="mt-3 text-sm text-gray-400">
        One email when it’s released, and nothing else.
      </p>
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-white">
          That didn’t go through. Try again, or email me at{" "}
          <a href={`mailto:${email}`} className="text-blue-400 underline underline-offset-4">
            {email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
