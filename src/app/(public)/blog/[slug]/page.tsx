import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { getPost, getAllPostSlugs, getRelatedPosts } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";

export const revalidate = 60;

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.seo?.metaTitle || `${post.title} | GrowChangeStriveThrive`,
    description: post.seo?.metaDescription || post.excerpt,
    openGraph: {
      images: post.mainImage?.asset ? [urlFor(post.mainImage).width(1200).height(630).url()] : [],
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const relatedPosts = post.categories?.length
    ? await getRelatedPosts(post._id, post.categories.map((c: { _id: string }) => c._id))
    : [];

  return (
    <article>
      {/* Breadcrumb */}
      <div className="bg-brand-accent py-3 border-b">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-text-light">
            <Link href="/" className="hover:text-teal transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-teal transition-colors">Blog</Link>
            <span className="mx-2">›</span>
            <span className="text-text-primary">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero image */}
      {post.mainImage?.asset && (
        <div className="relative w-full h-72 md:h-96">
          <Image
            src={urlFor(post.mainImage).width(1200).height(480).url()}
            alt={post.mainImage.alt || post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Post content */}
      <div className="mx-auto max-w-[800px] px-4 sm:px-6 py-12">
        {/* Categories */}
        {post.categories?.length > 0 && (
          <div className="flex gap-2 mb-4">
            {post.categories.map((cat: { _id: string; title: string; slug: { current: string } }) => (
              <Link
                key={cat._id}
                href={`/blog?category=${cat.slug.current}`}
                className="text-xs bg-teal-light text-teal px-3 py-1 rounded-full hover:bg-teal hover:text-white transition-colors"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        )}

        <h1 className="text-3xl md:text-4xl font-light text-text-primary mb-4">{post.title}</h1>

        {/* Author + Date */}
        <div className="flex items-center gap-4 mb-8 pb-8 border-b">
          {post.author?.image && (
            <div className="relative w-10 h-10 rounded-full overflow-hidden">
              <Image
                src={urlFor(post.author.image).width(80).height(80).url()}
                alt={post.author.name}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div>
            {post.author?.name && (
              <p className="text-text-primary font-medium text-sm">{post.author.name}</p>
            )}
            {post.author?.credentials && (
              <p className="text-text-light text-xs">{post.author.credentials}</p>
            )}
            {post.publishedAt && (
              <p className="text-text-light text-xs">
                {new Date(post.publishedAt).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            )}
          </div>
        </div>

        {/* Body */}
        {post.body && (
          <div className="prose prose-lg max-w-none prose-headings:text-text-primary prose-headings:font-light prose-p:text-text-body prose-a:text-teal prose-a:no-underline hover:prose-a:underline">
            <PortableText value={post.body} />
          </div>
        )}
      </div>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-brand-accent py-12">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-light text-text-primary mb-8">Related Posts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedPosts.map((related: { _id: string; title: string; slug: { current: string }; mainImage?: { asset: unknown; alt?: string }; excerpt?: string }) => (
                <Link key={related._id} href={`/blog/${related.slug.current}`} className="group">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-sm mb-3 bg-white">
                    {related.mainImage?.asset ? (
                      <Image
                        src={urlFor(related.mainImage).width(480).height(270).url()}
                        alt={related.mainImage.alt || related.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <Image src="/images/blog-placeholder.jpg" alt={related.title} fill className="object-cover" />
                    )}
                  </div>
                  <h3 className="text-text-primary font-semibold text-sm group-hover:text-teal transition-colors">{related.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
