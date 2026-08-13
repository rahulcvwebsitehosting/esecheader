"use client";

import { EventFormState } from "@/lib/eventForm";
import { MemoPage } from "./preview/MemoPage";
import { CircularPage } from "./preview/CircularPage";
import { InvitationPage } from "./preview/InvitationPage";

interface DocumentPreviewProps {
  state: EventFormState;
}

export function DocumentPreview({ state }: DocumentPreviewProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="preview-toolbar flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3 print:hidden">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            Live A4 Preview
          </h2>
          <p className="text-xs text-muted-foreground">
            Times New Roman 12pt · A4 (210×297mm) · print-ready
          </p>
        </div>
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Print / Save as PDF
        </button>
      </div>

      {/* Scrollable preview area */}
      <div className="docx-preview-scroll flex-1 overflow-auto bg-muted/40 print:overflow-visible print:bg-white">
        <div className="docx-pages-wrapper print-root">
          <MemoPage s={state} />
          <CircularPage s={state} />
          <InvitationPage s={state} />
        </div>
      </div>
    </div>
  );
}
