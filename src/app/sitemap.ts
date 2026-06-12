import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

const BASE_URL = "https://fp-kaasan-money.akimotosatomihappy.workers.dev";

// Googleへの「サイトの案内図」。新しい記事を追加すると自動でここにも載る
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((post) => ({
    url: `${BASE_URL}/posts/${post.slug}`,
    lastModified: post.date,
  }));

  return [
    { url: BASE_URL, lastModified: new Date().toISOString().slice(0, 10) },
    { url: `${BASE_URL}/about` },
    ...posts,
  ];
}
