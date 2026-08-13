"use client";

import { useCallback, useState } from "react";
import { FilePenLine, FileSearch } from "lucide-react";
import { defaultFormState, EventFormState } from "@/lib/eventForm";
import { EventForm as EventFormComponent } from "@/components/EventForm";
import { DocumentPreview } from "@/components/DocumentPreview";

export default function Home() {
  const [state, setState] = useState<EventFormState>(defaultFormState);
  const [mobileView, setMobileView] = useState<"form" | "preview">("form");

  const onChange = useCallback((patch: Partial<EventFormState>) => {
    setState((previous) => ({ ...previous, ...patch }));
  }, []);

  const onReset = useCallback(() => setState(defaultFormState), []);

  return (
    <main className="flex h-dvh w-screen flex-col overflow-hidden bg-background">
      <header className="app-header flex min-h-12 shrink-0 items-center justify-between border-b border-amber-200 bg-background px-4 print:hidden">
        <div className="flex min-w-0 items-baseline gap-2">
          <h1 className="truncate text-sm font-semibold tracking-tight text-foreground">ESEC Event Proposal Generator</h1>
          <span className="hidden text-xs text-muted-foreground sm:inline">- Form-driven A4 document preview</span>
        </div>
        <div className="hidden text-xs text-muted-foreground lg:block">Edit the form, preview updates live.</div>
      </header>

      <nav className="app-mobile-nav grid shrink-0 grid-cols-2 gap-1 border-b border-amber-200 bg-amber-50 p-1.5 md:hidden print:hidden" aria-label="Choose form or PDF preview">
        <button
          type="button"
          onClick={() => setMobileView("form")}
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors ${mobileView === "form" ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground hover:bg-amber-100"}`}
          aria-current={mobileView === "form" ? "page" : undefined}
        >
          <FilePenLine size={17} aria-hidden="true" /> Edit form
        </button>
        <button
          type="button"
          onClick={() => setMobileView("preview")}
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md text-sm font-semibold transition-colors ${mobileView === "preview" ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground hover:bg-amber-100"}`}
          aria-current={mobileView === "preview" ? "page" : undefined}
        >
          <FileSearch size={17} aria-hidden="true" /> PDF preview
        </button>
      </nav>

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <div className={`form-panel min-h-0 h-full w-full border-b border-border md:block md:w-[42%] md:border-b-0 md:border-r print:hidden ${mobileView === "form" ? "block" : "hidden"}`}>
          <EventFormComponent state={state} onChange={onChange} onReset={onReset} />
        </div>
        <div className={`preview-panel min-h-0 h-full w-full md:block md:w-[58%] ${mobileView === "preview" ? "block" : "hidden"}`}>
          <DocumentPreview state={state} />
        </div>
      </div>
    </main>
  );
}
