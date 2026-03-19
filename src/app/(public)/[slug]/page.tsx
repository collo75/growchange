import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, getAllPageSlugs } from "@/lib/sanity/queries";
import PageBuilder from "@/components/page-builder/PageBuilder";
import { urlFor } from "@/lib/sanity/image";

export const revalidate = 60;

interface DynamicPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllPageSlugs();
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: DynamicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) return {};
  return {
    title: page.seo?.metaTitle || `${page.title} | GrowChangeStriveThrive`,
    description: page.seo?.metaDescription || page.description,
    openGraph: {
      images: page.seo?.ogImage?.asset ? [urlFor(page.seo.ogImage).width(1200).height(630).url()] : [],
    },
  };
}

export default async function DynamicPage({ params }: DynamicPageProps) {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();
  return <PageBuilder blocks={page.pageBuilder || []} />;
}
