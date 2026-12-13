import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import portrait from "@/assets/abdullah-mumtaz.png";
import { getBlogPost, getAllBlogSlugs, blogPosts } from "@/lib/blog";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post Not Found" };
  
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  
  if (!post) {
    notFound();
  }

  // Get related posts (same category, excluding current)
  const related = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2);

  return (
    <main id="main" className="bg-canvas">
      {/* Hero */}
      <section className="bg-surface">
        <div className="mx-auto max-w-4xl px-5 pt-16 pb-12 md:px-8 md:pt-24 md:pb-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-caption text-stone transition-colors hover:text-ink"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          <p className="hero-in mt-8 text-eyebrow text-primary uppercase">
            {post.category}
          </p>
          <h1 className="hero-in hero-in-delay-2 font-display mt-4 text-[2.4rem] leading-[1.1] font-light text-ink md:text-[3rem]">
            {post.title}
          </h1>
          <p className="hero-in hero-in-delay-3 mt-6 text-lead text-stone">
            {post.excerpt}
          </p>

          {/* Author */}
          <div className="hero-in hero-in-delay-4 mt-10 flex items-center gap-4">
            <div className="relative h-12 w-12 overflow-hidden rounded-full bg-surface-grey">
              <Image
                src={portrait}
                alt={post.author.name}
                fill
                className="object-cover object-[center_15%]"
              />
            </div>
            <div>
              <p className="text-body font-medium text-ink">{post.author.name}</p>
              <p className="text-caption text-ash">
                {post.date} · {post.readTime}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-surface pb-12 md:pb-16">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="rise relative aspect-[2/1] overflow-hidden rounded-lg bg-ink-band-soft md:rounded-xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <article className="bg-canvas">
        <div className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-20">
          <div
            className="prose prose-lg prose-ink max-w-none
              prose-headings:font-display prose-headings:font-light prose-headings:text-ink
              prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-[1.65rem]
              prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-[1.3rem]
              prose-p:text-stone prose-p:leading-relaxed
              prose-strong:text-ink prose-strong:font-medium
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-ul:text-stone prose-ol:text-stone
              prose-li:marker:text-ash
              prose-blockquote:border-primary prose-blockquote:text-stone prose-blockquote:font-normal prose-blockquote:not-italic"
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>
        </div>
      </article>

      {/* Author CTA */}
      <section className="border-t border-hairline bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-surface-grey">
              <Image
                src={portrait}
                alt={post.author.name}
                fill
                className="object-cover object-[center_15%]"
              />
            </div>
            <div>
              <p className="text-eyebrow text-ash uppercase">Written by</p>
              <p className="font-display mt-1 text-[1.5rem] font-light text-ink">
                {post.author.name}
              </p>
              <p className="mt-2 text-body-sm text-stone">
                {post.author.title} helping families buy, sell, and relocate
                across Tampa Bay with honest advice and a calm process.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-primary px-5 text-button text-on-primary transition-opacity hover:opacity-90"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="border-t border-hairline bg-canvas">
          <div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
            <h2 className="font-display text-[1.65rem] font-light text-ink">
              More in {post.category}
            </h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {related.map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="group"
                >
                  <article>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-ink-band-soft">
                      <Image
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-display mt-4 text-[1.3rem] leading-tight font-light text-ink group-hover:text-primary transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="mt-2 text-caption text-ash">
                      {relatedPost.readTime}
                    </p>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
