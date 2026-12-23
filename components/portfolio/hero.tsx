"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const GREETINGS = ["Halo", "Hello", "Assalamu’alaikum"];

export function Hero() {
  const { t } = useLanguage();
  const [greetingIndex, setGreetingIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-10 sm:py-14 space-y-6">
      {/* Identity row */}
      <div className="flex items-center gap-4 sm:gap-5">
        {/* Avatar */}
        <div className="size-14 sm:size-16 rounded-2xl overflow-hidden border border-border shadow-xs hover:scale-105 transition-transform duration-300 relative shrink-0 bg-secondary">
          <Image
            src="/haidarphoto.webp"
            alt="Muhammad Haidar Rauf Prayogo"
            width={64}
            height={64}
            className="size-full object-cover object-top"
            priority
          />
        </div>

        {/* Greeting + Name + Role */}
        <div className="min-w-0">
          <div className="h-5 overflow-hidden text-xs sm:text-[13px] font-medium text-muted-foreground mb-1">
            <span
              key={greetingIndex}
              className="inline-block animate-in fade-in slide-in-from-bottom-1 duration-300"
            >
              {GREETINGS[greetingIndex]}
            </span>
          </div>

          <h1 className="text-2xl sm:text-[34px] font-semibold tracking-tight leading-tight text-foreground">
            Muhammad Haidar Rauf Prayogo
          </h1>

          <p className="text-xs sm:text-[14.5px] text-muted-foreground mt-1">
            {t("Network Engineer · Siswa TKJ di ", "Network Engineer · Networking Student at ")}
            <a
              href="https://idn.sch.id"
              target="_blank"
              rel="noreferrer"
              className="text-foreground hover:underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
            >
              IDN Boarding School Solo
            </a>
          </p>
        </div>
      </div>

      {/* Lead Paragraph with Natural Voice */}
      <p className="max-w-[620px] text-[15px] sm:text-[17px] leading-[1.7] text-muted-foreground tracking-tight">
        {t(
          "Saya siswa TKJ di IDN Boarding School Solo yang punya antusiasme besar di dunia networking. Sehari-hari suka mengulik konfigurasi router, mendesain lab topologi jaringan, dan membedah alur paket data sampai benar-benar paham cara kerjanya. Pemegang sertifikasi ",
          "A Computer & Network Engineering student at IDN Boarding School Solo with a genuine passion for networking. I spend most of my time tinkering with router configurations, building enterprise lab topologies, and dissecting packet flows to understand how data moves end-to-end. Certified "
        )}
        <span className="inline-flex items-center px-2 py-0.5 mx-0.5 rounded-md border border-border bg-secondary/60 text-xs sm:text-sm font-medium text-foreground">
          MTCNA
        </span>
        {t(" & ", " & ")}
        <span className="inline-flex items-center px-2 py-0.5 mx-0.5 rounded-md border border-border bg-secondary/60 text-xs sm:text-sm font-medium text-foreground">
          MTCRE
        </span>
        {t(".", ".")}
      </p>

      {/* Quick Hero Links */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm font-medium">
        <a
          href="https://wa.me/6282173662010"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-3.5 shrink-0 fill-current"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          <span>{t("Hubungi via WhatsApp", "Chat on WhatsApp")}</span>
        </a>

        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
        >
          <span>{t("Kirim Email", "Email me")}</span>
        </a>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
        >
          <span>{t("Lihat Semua Proyek", "Browse all projects")}</span>
          <ArrowRight className="size-3" />
        </Link>
      </div>
    </section>
  );
}
