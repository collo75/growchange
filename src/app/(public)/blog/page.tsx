import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPosts, getPostCount, getCategories } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog | GrowChangeStriveThrive",
  description: "Articles and resources on mental health, wellbeing, and personal growth from Loraine Dryden, Counselling Psychologist.",
};

interface BlogPageProps {
  searchParams: Promise<{ page?: string; category?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  const categorySlug = params.category;

  const [posts, totalCount, categories] = await Promise.all([
    getPosts(page, 9, categorySlug),
    getPostCount(categorySlug),
    getCategories(),
  ]);

  const totalPages = Math.ceil(totalCount / 9);

  return (
    <>
      {/* Header */}
      <div className="bg-brand-accent py-12 text-center border-b">
        <h1 className="text-4xl font-light text-text-primary">Blog</h1>
        <p className="text-text-body mt-2">Resources, insights, and reflections on mental wellbeing</p>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12">
        {/* Category filter */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            <Link
              href="/blog"
              className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${!categorySlug ? "bg-teal text-white border-teal" : "border-gray-300 text-text-body hover:border-teal hover:text-teal"}`}
            >
              All
            </Link>
            {categories.map((cat: { _id: string; title: string; slug: { current: string } }) => (
              <Link
                key={cat._id}
                href={`/blog?category=${cat.slug.current}`}
                className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${categorySlug === cat.slug.current ? "bg-teal text-white border-teal" : "border-gray-300 text-text-body hover:border-teal hover:text-teal"}`}
              >
                {cat.title}
              </Link>
            ))}
          </div>
        )}

        {/* Posts grid */}
        {posts.length === 0 ? (
          <div className="text-center py-20 text-text-light">
            <p className="text-lg">No posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: { _id: string; title: string; slug: { current: string }; publishedAt?: string; excerpt?: string; mainImage?: { asset: unknown; alt?: string } }) => (
              <article key={post._id} className="group">
                <Link href={`/blog/${post.slug.current}`}>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-sm mb-4 bg-brand-accent">
                    {post.mainImage?.asset ? (
                      <Image
                        src={urlFor(post.mainImage).width(640).height(360).url()}
                        alt={post.mainImage.alt || post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <Image
                        src="/images/blog-placeholder.jpg"
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <h2 className="text-text-primary font-semibold text-lg mb-2 group-hover:text-teal transition-colors">
                    {post.title}
                  </h2>
                </Link>
                {post.publishedAt && (
                  <p className="text-text-light text-xs mb-2">
                    {new Date(post.publishedAt).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                )}
                {post.excerpt && (
                  <p className="text-text-body text-sm leading-relaxed mb-3 line-clamp-3">{post.excerpt}</p>
                )}
                <Link href={`/blog/${post.slug.current}`} className="text-teal text-sm font-medium hover:text-teal-dark transition-colors">
                  Read more &rarr;
                </Link>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-12">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={`/blog?page=${p}${categorySlug ? `&category=${categorySlug}` : ""}`}
                className={`w-10 h-10 flex items-center justify-center rounded text-sm border transition-colors ${p === page ? "bg-teal text-white border-teal" : "border-gray-300 text-text-body hover:border-teal hover:text-teal"}`}
              >
                {p}
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
