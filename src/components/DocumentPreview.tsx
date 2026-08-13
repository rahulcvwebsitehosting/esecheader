"use client";

import { EventFormState } from "@/lib/eventForm";
import { Printer } from "lucide-react";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { CircularPage } from "./preview/CircularPage";
import { InvitationPage } from "./preview/InvitationPage";
import { MemoPage } from "./preview/MemoPage";

interface DocumentPreviewProps {
  state: EventFormState;
}

export function DocumentPreview({ state }: DocumentPreviewProps) {
  const previewAreaRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(1);

  useEffect(() => {
    const previewArea = previewAreaRef.current;
    if (!previewArea) return;
    const updateScale = () => {
      // 210mm at the browser's standard 96dpi is about 794px.
      const availableWidth = Math.max(previewArea.clientWidth - 24, 280);
      setPreviewScale(Math.min(1, availableWidth / 794));
    };
    const observer = new ResizeObserver(updateScale);
    observer.observe(previewArea);
    updateScale();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="preview-toolbar flex shrink-0 items-center justify-between gap-3 border-b border-border bg-muted/30 px-3 py-3 print:hidden sm:px-4">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">Live A4 Preview</h2>
          <p className="truncate text-xs text-muted-foreground">Times New Roman 12pt - A4 (210 x 297mm) - print-ready</p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Printer aria-hidden="true" size={15} />
          <span className="hidden sm:inline">Print / Save as PDF</span>
          <span className="sm:hidden">Print</span>
        </button>
      </div>

      <div ref={previewAreaRef} className="docx-preview-scroll min-h-0 flex-1 overflow-auto bg-muted/40 print:overflow-visible print:bg-white">
        <div
          className="docx-pages-wrapper print-root"
          style={{ "--preview-scale": previewScale } as CSSProperties}
        >
          <MemoPage s={state} />
          <CircularPage s={state} />
          <InvitationPage s={state} />
        </div>
      </div>
    </div>
  );
}
