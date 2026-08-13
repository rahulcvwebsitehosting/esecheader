"use client";

import { EventFormState } from "@/lib/eventForm";
import { Download } from "lucide-react";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { CircularPage } from "./preview/CircularPage";
import { InvitationPage } from "./preview/InvitationPage";
import { MemoPage } from "./preview/MemoPage";

interface DocumentPreviewProps {
  state: EventFormState;
}

type PdfWindow = Window & {
  html2canvas?: (element: HTMLElement, options: Record<string, unknown>) => Promise<HTMLCanvasElement>;
  jspdf?: { jsPDF: new (options: Record<string, unknown>) => {
    addPage: (format: string, orientation: string) => void;
    addImage: (...args: unknown[]) => void;
    save: (filename: string) => void;
  } };
};

const scriptPromises = new Map<string, Promise<void>>();

const loadScript = (src: string, ready: () => boolean) => {
  if (ready()) return Promise.resolve();
  const pending = scriptPromises.get(src);
  if (pending) return pending;
  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => ready() ? resolve() : reject(new Error(`${src} did not initialize`));
    script.onerror = () => reject(new Error(`${src} failed to load`));
    document.head.appendChild(script);
  }).catch(error => {
    scriptPromises.delete(src);
    throw error;
  });
  scriptPromises.set(src, promise);
  return promise;
};

export function DocumentPreview({ state }: DocumentPreviewProps) {
  const previewAreaRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadPdf = async () => {
    const wrapper = previewAreaRef.current?.querySelector<HTMLElement>(".docx-pages-wrapper");
    if (!wrapper || isDownloading) return;

    setIsDownloading(true);
    const previousZoom = wrapper.style.zoom;
    try {
      const pdfWindow = window as PdfWindow;
      await Promise.all([
        loadScript("/vendor/html2canvas.min.js", () => Boolean(pdfWindow.html2canvas)),
        loadScript("/vendor/jspdf.umd.min.js", () => Boolean(pdfWindow.jspdf?.jsPDF)),
      ]);
      const html2canvas = pdfWindow.html2canvas;
      const JsPdf = pdfWindow.jspdf?.jsPDF;
      if (!html2canvas || !JsPdf) throw new Error("PDF libraries are unavailable");

      wrapper.classList.add("pdf-exporting");
      wrapper.style.zoom = "1";
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      const pages = Array.from(wrapper.querySelectorAll<HTMLElement>(".a4-page"));
      const pdf = new JsPdf({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      for (let index = 0; index < pages.length; index += 1) {
        const exportHost = document.createElement("div");
        exportHost.className = "pdf-export-host";
        const exportPage = pages[index].cloneNode(true) as HTMLElement;
        exportHost.appendChild(exportPage);
        document.body.appendChild(exportHost);
        const canvas = await html2canvas(exportPage, {
          backgroundColor: "#ffffff", scale: 1.5, useCORS: true, logging: false,
          onclone: (clonedDocument: Document) => {
            const exportStyles = clonedDocument.createElement("style");
            exportStyles.textContent = `
              html, body { background: #fff !important; color: #000 !important; }
              .a4-page, .a4-page * {
                color: #000 !important;
                border-color: #000 !important;
                outline-color: #000 !important;
                text-decoration-color: #000 !important;
                box-shadow: none !important;
              }
              .a4-page, .docx-budget-table th { background: #fff !important; }
            `;
            clonedDocument.head.appendChild(exportStyles);
          },
        }).finally(() => exportHost.remove());
        if (index > 0) pdf.addPage("a4", "portrait");
        pdf.addImage(canvas.toDataURL("image/jpeg", 0.94), "JPEG", 0, 0, 210, 297, undefined, "FAST");
      }
      pdf.save("ESEC-event-proposal.pdf");
    } catch (error) {
      console.error("PDF download failed", error);
      window.alert("The PDF could not be generated. Please try again.");
    } finally {
      wrapper.classList.remove("pdf-exporting");
      wrapper.style.zoom = previousZoom;
      setIsDownloading(false);
    }
  };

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
          onClick={downloadPdf}
          disabled={isDownloading}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Download aria-hidden="true" size={15} />
          <span>{isDownloading ? "Creating PDF..." : "Download PDF"}</span>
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
