"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X, Printer, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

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

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae — Muhammad Haidar Rauf Prayogo"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-border bg-background shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-border bg-secondary/40 shrink-0 print:hidden">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              CV
            </span>
            <span className="text-sm font-medium text-foreground truncate">
              Muhammad Haidar Rauf Prayogo
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border bg-background hover:bg-secondary text-xs font-medium text-foreground transition-colors cursor-pointer"
            >
              <Printer className="size-3.5" />
              <span className="hidden sm:inline">
                {t("Cetak / Simpan PDF", "Print / Save PDF")}
              </span>
            </button>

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

        {/* Scrollable CV Document Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-10 py-6 sm:py-8 text-foreground font-sans space-y-5 text-[13px] sm:text-[13.5px] leading-relaxed">
          {/* Header */}
          <header className="text-center space-y-1.5 pb-3 border-b border-border">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              MUHAMMAD HAIDAR RAUF PRAYOGO
            </h2>
            <p className="text-xs text-muted-foreground">
              <a href="https://wa.me/6282173662010" target="_blank" rel="noreferrer" className="hover:text-foreground hover:underline">
                +6282173662010
              </a>
              {" | "}
              <a href="mailto:raufidnn@gmail.com" className="hover:text-foreground hover:underline">
                raufidnn@gmail.com
              </a>
            </p>
            <p className="text-xs text-muted-foreground">
              <a href="https://linkedin.com/in/haidar-rauf/" target="_blank" rel="noreferrer" className="hover:text-foreground hover:underline">
                linkedin.com/in/haidar-rauf/
              </a>
              {" | "}
              <a href="https://haidarwf.vercel.app" target="_blank" rel="noreferrer" className="hover:text-foreground hover:underline">
                haidarwf.vercel.app
              </a>
            </p>
          </header>

          {/* Education */}
          <section className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border pb-1">
              Education
            </h3>
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-foreground">SMK IDN Boarding School Solo</p>
                <span className="text-xs font-mono text-muted-foreground">
                  Jul 2025 - Jun 2028 (Expected)
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Karanganyar (Solo), Indonesia</p>
              <p className="text-xs italic text-muted-foreground">
                Vocational High School Computer and Network Engineering.
              </p>
              <p className="text-muted-foreground pt-0.5">
                Majoring in Computer and Network Engineering (Teknik Komputer dan Jaringan), covering network infrastructure design, dynamic routing, firewall security, virtualization, and system troubleshooting.
              </p>
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border pb-1">
              Projects
            </h3>

            <div className="space-y-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-foreground inline-flex items-center gap-1.5">
                  <span>DataCheckup – Digital Security &amp; Anti-Phishing Mobile App Concept</span>
                  <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                </p>
                <span className="text-xs font-mono text-muted-foreground">Nov 2026</span>
              </div>
              <p className="text-muted-foreground">
                Conducted end-to-end UX research and UI design in Figma to address digital fraud and phishing risks among smartphone users. Executed secondary research, empathy mapping, user personas, and user journey mapping to define key pain points. Translated insights into prioritized product solutions, user flows, low-fidelity wireframes, and an interactive high-fidelity mobile prototype featuring link/QR scanning, breach checks, and document watermarking.
              </p>
            </div>

            <div className="space-y-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <a
                  href="https://itqan-santrivision.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-foreground hover:underline inline-flex items-center gap-1.5"
                >
                  <span>ITQAN – Integrated Quran Memorization Tracking Platform</span>
                  <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                </a>
                <span className="text-xs font-mono text-muted-foreground">Oct 2026</span>
              </div>
              <p className="text-muted-foreground">
                Co-developed a full-stack web platform using React, Vite, Tailwind CSS, and Supabase (deployed on Vercel) to digitize Quran memorization (mutaba&apos;ah tahfidz) tracking for Islamic schools. Implemented daily ziyadah and muroja&apos;ah logging, halaqoh management, student progress analytics, and automated WhatsApp reporting for parents.
              </p>
            </div>
          </section>

          {/* Skills, Tools & Technologies */}
          <section className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border pb-1">
              Skills, Tools &amp; Technologies
            </h3>
            <div className="space-y-1 text-muted-foreground">
              <p>
                <strong className="text-foreground">UI/UX &amp; Product:</strong> UX Research, User Flow, Wireframing, Prototyping, Product Requirement Document (PRD).
              </p>
              <p>
                <strong className="text-foreground">Tools &amp; technologies:</strong> Cisco Packet Tracer, GNS3, PNETLab, Figma, FigJam, Next.js, React, Vite, Tailwind CSS, PostgreSQL, Supabase, Vercel, GitHub.
              </p>
              <p>
                <strong className="text-foreground">Networking:</strong> Infrastructure design, IP addressing &amp; subnetting, VLANs, routing, MikroTik, firewall, NAT, DHCP &amp; DNS.
              </p>
              <p>
                <strong className="text-foreground">Systems:</strong> Virtualization, Linux administration, network &amp; system troubleshooting.
              </p>
            </div>
          </section>

          {/* Experiences */}
          <section className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border pb-1">
              Experiences
            </h3>

            <div className="space-y-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-foreground">SMP Muhammadiyah 4 Surabaya</p>
                <span className="text-xs font-mono text-muted-foreground">Nov 2026</span>
              </div>
              <p className="text-xs text-muted-foreground">Surabaya, Jawa Timur, Indonesia.</p>
              <p className="text-xs italic text-muted-foreground">IT Mentor - IDN Mengajar</p>
              <p className="text-muted-foreground pt-0.5">
                An educational outreach initiative by IDN Boarding School focused on expanding technological literacy and introducing modern software engineering to students.
              </p>
              <ul className="list-disc pl-5 text-muted-foreground pt-0.5">
                <li>
                  Facilitated interactive workshops on technological literacy and contemporary software engineering fundamentals for middle school students.
                </li>
              </ul>
            </div>

            <div className="space-y-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-foreground">SMP Hang Tuah 1</p>
                <span className="text-xs font-mono text-muted-foreground">Sep 2026 - Oct 2026</span>
              </div>
              <p className="text-xs text-muted-foreground">Surabaya, Jawa Timur, Indonesia.</p>
              <p className="text-xs italic text-muted-foreground">IT Mentor - IDN Mengajar</p>
              <p className="text-muted-foreground pt-0.5">
                An educational outreach program by IDN Boarding School dedicated to empowering middle school students with practical digital skills and modern web development workflows.
              </p>
              <ul className="list-disc pl-5 text-muted-foreground pt-0.5">
                <li>
                  Guided junior high school students in building and launching personal portfolio websites from scratch using AI-assisted workflows and Lovable.dev.
                </li>
              </ul>
            </div>
          </section>

          {/* Certificates */}
          <section className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border pb-1">
              Certificates
            </h3>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-foreground inline-flex items-center gap-1.5">
                <span>MikroTik Certified Network Associate (MTCNA)</span>
                <CheckCircle2 className="size-3.5 text-primary shrink-0" />
              </p>
              <span className="text-xs font-mono text-muted-foreground">Jan 2026 - Jan 2029</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-foreground inline-flex items-center gap-1.5">
                <span>MikroTik Certified Routing Engineer (MTCRE)</span>
                <CheckCircle2 className="size-3.5 text-primary shrink-0" />
              </p>
              <span className="text-xs font-mono text-muted-foreground">Jan 2026 - Jan 2029</span>
            </div>
          </section>

          {/* Awards */}
          <section className="space-y-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border pb-1">
              Awards
            </h3>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-foreground">Best IT Graduate Award of the 6th Generation</p>
              <span className="text-xs font-mono text-muted-foreground">Jun 2025</span>
            </div>
            <p className="text-xs italic text-muted-foreground">Issued by IDN Boarding School</p>
            <p className="text-muted-foreground pt-0.5">
              Recognized as the best IT graduate for achieving top academic scores in technology courses, exhibiting strong problem-solving skills, and consistently leading technical team projects with high dedication during the middle school program.
            </p>
          </section>

          {/* Languages */}
          <section className="space-y-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border pb-1">
              Languages
            </h3>
            <p className="text-muted-foreground">English · Indonesian (Bahasa Indonesia)</p>
          </section>
        </div>
      </div>
    </div>,
    document.body
  );
}
