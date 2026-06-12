import type { MetadataRoute } from "next";

// 検索エンジンへの巡回ルール（全ページ見てOK＋サイトマップの場所）
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://fp-kaasan-money.akimotosatomihappy.workers.dev/sitemap.xml",
  };
}
