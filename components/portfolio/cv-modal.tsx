"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, Download, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

const CV_PDF_URL = "/cv/CV_HAIDAR_29DEC.pdf";
const CV_IMAGE_URL = "/cv/cv-preview.webp";

export function CvModal({ open, onClose }: CvModalProps) {
  const { t } = useLanguage();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open || !mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae — Muhammad Haidar Rauf Prayogo"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl border border-border bg-background shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-border bg-secondary/40 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              CV
            </span>
            <span className="text-sm font-medium text-foreground truncate">
              Muhammad Haidar Rauf Prayogo
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={CV_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-lg border border-border bg-background hover:bg-secondary text-xs font-medium text-foreground transition-colors"
              aria-label={t("Buka PDF", "Open PDF")}
            >
              <ExternalLink className="size-3.5" />
              <span className="hidden sm:inline">{t("Buka PDF", "Open PDF")}</span>
            </a>

            <a
              href={CV_PDF_URL}
              download="CV_HAIDAR_29DEC.pdf"
              className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-lg bg-foreground text-background hover:opacity-90 text-xs font-medium transition-opacity"
              aria-label={t("Unduh PDF", "Download PDF")}
            >
              <Download className="size-3.5" />
              <span className="hidden sm:inline">{t("Unduh", "Download")}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label={t("Tutup CV", "Close CV")}
              className="grid place-items-center size-8 rounded-lg border border-border bg-background hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Original CV Image */}
        <div className="flex-1 overflow-y-auto bg-neutral-200/70 dark:bg-neutral-900/80 p-3 sm:p-5">
          <div className="mx-auto max-w-[780px] rounded-lg overflow-hidden shadow-md bg-white border border-border/60">
            <Image
              src={CV_IMAGE_URL}
              alt="CV Muhammad Haidar Rauf Prayogo"
              width={1653}
              height={2339}
              sizes="(max-width: 768px) 95vw, 760px"
              className="w-full h-auto block"
              priority
            />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
