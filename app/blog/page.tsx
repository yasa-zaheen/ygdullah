import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on Tampa Bay real estate: market updates, neighborhood guides, buying and selling tips from Abdullah Mumtaz.",
};

export default function BlogPage() {
  const featured = blogPosts[0];
  const remaining = blogPosts.slice(1);

  return (
    <main id="main" className="bg-canvas">
      {/* Header */}
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <p className="hero-in text-eyebrow text-ash uppercase">Blog</p>
          <h1 className="hero-in hero-in-delay-2 font-display mt-4 max-w-3xl text-[2.8rem] leading-[1.05] font-light text-ink md:text-heading-1">
            Tampa Bay Real Estate Insights
          </h1>
          <p className="hero-in hero-in-delay-3 mt-5 max-w-xl text-body text-stone">
            Market updates, neighborhood guides, and practical advice for
            buyers, sellers, and investors in the Tampa Bay area.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="border-b border-hairline">
        <Link
          href={`/blog/${featured.slug}`}
          className="group block"
        >
          <div className="mx-auto grid max-w-7xl md:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden bg-ink-band-soft md:aspect-auto md:min-h-[480px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center px-5 py-10 md:px-12 md:py-16">
              <p className="text-eyebrow text-primary uppercase">
                {featured.category}
              </p>
              <h2 className="font-display mt-3 text-[2rem] leading-tight font-light text-ink md:text-[2.4rem] group-hover:text-primary transition-colors duration-300">
                {featured.title}
              </h2>
              <p className="mt-4 text-body text-stone line-clamp-3">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex items-center gap-4 text-caption text-ash">
                <span>{featured.date}</span>
                <span>·</span>
                <span>{featured.readTime}</span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* Blog Grid */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {remaining.map((post, index) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`group rise rise-${(index % 3) + 1}`}
              >
                <article className="h-full">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-ink-band-soft">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-5">
                    <p className="text-eyebrow text-primary uppercase">
                      {post.category}
                    </p>
                    <h3 className="font-display mt-2 text-[1.4rem] leading-tight font-light text-ink group-hover:text-primary transition-colors duration-200">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-body-sm text-stone line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-3 text-caption text-ash">
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
