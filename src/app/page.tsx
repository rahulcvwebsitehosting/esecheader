"use client";

import { useState, useCallback } from "react";
import { defaultFormState, EventFormState } from "@/lib/eventForm";
import { EventForm as EventFormComponent } from "@/components/EventForm";
import { DocumentPreview } from "@/components/DocumentPreview";

export default function Home() {
  const [state, setState] = useState<EventFormState>(defaultFormState);

  const onChange = useCallback((patch: Partial<EventFormState>) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  const onReset = useCallback(() => {
    setState(defaultFormState);
  }, []);

  return (
    <main className="flex h-screen w-screen flex-col overflow-hidden bg-background">
      {/* Top app bar */}
      <header className="app-header flex h-12 shrink-0 items-center justify-between border-b border-border bg-background px-4 print:hidden">
        <div className="flex items-baseline gap-2">
          <h1 className="text-sm font-semibold tracking-tight text-foreground">
            ESEC Event Proposal Generator
          </h1>
          <span className="text-xs text-muted-foreground">
            · Form-driven A4 document preview
          </span>
        </div>
        <div className="hidden text-xs text-muted-foreground sm:block">
          Edit the form on the left, preview updates live on the right.
        </div>
      </header>

      {/* Split screen: form | preview */}
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        {/* Left: form panel */}
        <div className="form-panel min-h-0 h-1/2 w-full border-b border-border md:h-full md:w-[42%] md:border-b-0 md:border-r print:hidden">
          <EventFormComponent state={state} onChange={onChange} onReset={onReset} />
        </div>

        {/* Right: A4 preview */}
        <div className="preview-panel min-h-0 h-1/2 w-full md:h-full md:w-[58%]">
          <DocumentPreview state={state} />
        </div>
      </div>
    </main>
  );
}
