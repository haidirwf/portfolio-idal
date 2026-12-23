export interface WritingPost {
  slug: string;
  titleId: string;
  titleEn: string;
  summaryId: string;
  summaryEn: string;
  dateId: string;
  dateEn: string;
  readingTime?: string;
  tags: string[];
  contentId: string;
  contentEn: string;
}

// Personal long-form essays and reflections.
// Kept separate from Experience & Milestones (lib/achievements.ts).
export const WRITING_POSTS: WritingPost[] = [];

export function getWritingPosts(): WritingPost[] {
  return WRITING_POSTS;
}

export function getWritingPostBySlug(slug: string): WritingPost | undefined {
  return WRITING_POSTS.find((post) => post.slug === slug);
}
