"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-on-sun px-6 font-semibold text-white hover:underline"
    >
      <Printer aria-hidden="true" className="h-5 w-5" />
      Print or save as PDF
    </button>
  );
}
