import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MainWrapper } from "@/components/portfolio/main-wrapper";
import { WRITING_POSTS } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing — Muhammad Haidar Rauf Prayogo",
  description: "Personal long-form essays, reflections, and deep-dive notes.",
};

export default function WritingPage() {
  return (
    <MainWrapper>
      <div className="py-8 sm:py-12 space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        <header className="space-y-2 border-b border-border pb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-primary font-semibold m-0">
            Personal
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground m-0">
            Writing
          </h1>
          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed m-0">
            Long-form essays, personal reflections, and deep dives on whatever I am thinking about.
          </p>
        </header>

        {WRITING_POSTS.length === 0 ? (
          <div className="py-12 px-4 border-y border-border text-center space-y-1.5">
            <p className="text-sm font-medium text-foreground">
              No essays published yet
            </p>
            <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
              This space is separated from Experience &amp; Milestones and reserved for personal writing.
            </p>
          </div>
        ) : (
          <ul className="border-t border-border">
            {WRITING_POSTS.map((post) => (
              <li key={post.slug} className="border-b border-border">
                <Link
                  href={`/writing/${post.slug}`}
                  className="flex items-baseline justify-between gap-4 py-4 group"
                >
                  <div className="space-y-1 min-w-0">
                    <h2 className="text-sm sm:text-[15px] font-medium text-foreground group-hover:underline underline-offset-4">
                      {post.titleEn}
                    </h2>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {post.summaryEn}
                    </p>
                  </div>
                  <time className="font-mono text-xs text-muted-foreground shrink-0">
                    {post.dateEn}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </MainWrapper>
  );
}
