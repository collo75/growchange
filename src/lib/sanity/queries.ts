import { client } from "./client";

const PAGE_SIZE = 9;

export async function getPosts(page = 1, pageSize = PAGE_SIZE, categorySlug?: string) {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return [];
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const categoryFilter = categorySlug
    ? `&& $categorySlug in categories[]->slug.current`
    : "";
  return client.fetch(
    `*[_type == "post" ${categoryFilter}] | order(publishedAt desc) [$start...$end] {
      _id, title, slug, publishedAt, excerpt,
      mainImage { asset, alt },
      categories[]->{ title, slug },
      author->{ name, image }
    }`,
    { categorySlug, start, end }
  );
}

export async function getPostCount(categorySlug?: string) {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return 0;
  const categoryFilter = categorySlug
    ? `&& $categorySlug in categories[]->slug.current`
    : "";
  const result = await client.fetch(
    `count(*[_type == "post" ${categoryFilter}])`,
    { categorySlug }
  );
  return result as number;
}

export async function getPost(slug: string) {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return null;
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      _id, title, slug, publishedAt, excerpt, body,
      mainImage { asset, alt },
      categories[]->{ _id, title, slug },
      author->{ name, image, credentials, bio },
      seo
    }`,
    { slug }
  );
}

export async function getRelatedPosts(postId: string, categoryIds: string[]) {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return [];
  return client.fetch(
    `*[_type == "post" && _id != $postId && count((categories[]._ref)[@ in $categoryIds]) > 0] | order(publishedAt desc) [0...3] {
      _id, title, slug, publishedAt, excerpt,
      mainImage { asset, alt }
    }`,
    { postId, categoryIds }
  );
}

export async function getCategories() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return [];
  return client.fetch(`*[_type == "category"] | order(title asc) { _id, title, slug }`);
}

export async function getPage(slug: string) {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return null;
  return client.fetch(
    `*[_type == "page" && slug.current == $slug][0] {
      _id, title, slug, description, pageBuilder, seo
    }`,
    { slug }
  );
}

export async function getAllPageSlugs(): Promise<{ slug: string }[]> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return [];
  try {
    const pages = await client.fetch(`*[_type == "page"] { "slug": slug.current }`);
    return pages as { slug: string }[];
  } catch {
    return [];
  }
}

export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return [];
  try {
    const posts = await client.fetch(`*[_type == "post"] { "slug": slug.current }`);
    return posts as { slug: string }[];
  } catch {
    return [];
  }
}
