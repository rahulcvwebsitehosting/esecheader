"use client";

import { CollegeHeader, PageFooter } from "./CollegeHeader";
import { EventFormState } from "@/lib/eventForm";
import type { ReactNode } from "react";

/**
 * A4Page — wraps page content in an A4-sized sheet with the college header
 * at the top and the footer pinned at the absolute bottom of the page.
 *
 * Uses mm units so print output is pixel-accurate.
 */
export function A4Page({ children, state }: { children: ReactNode; state: EventFormState }) {
  return (
    <div className="a4-page">
      <CollegeHeader state={state} />
      <div className="a4-body">{children}</div>
      <PageFooter state={state} />
    </div>
  );
}
