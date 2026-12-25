"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"ready" | "copied" | "failed">("ready");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("ready"), 3000);
  }

  const Icon = state === "copied" ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-2 border-on-sun px-6 font-semibold hover:underline"
    >
      <Icon aria-hidden="true" className="h-5 w-5" />
      <span aria-live="polite">
        {state === "ready" ? "Copy address" : state === "copied" ? "Address copied" : "Select the address to copy it"}
      </span>
    </button>
  );
}
