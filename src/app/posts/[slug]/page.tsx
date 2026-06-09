import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

function renderContent(content: string) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={key++} className="text-lg font-black text-gray-900 mt-8 mb-3 pb-2 border-b-2 border-rose-200">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={key++} className="text-base font-bold text-rose-700 mt-5 mb-2">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("---")) {
      elements.push(<hr key={key++} className="border-rose-100 my-5" />);
    } else if (line === "") {
      elements.push(<div key={key++} className="h-2" />);
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={key++} className="border-l-4 border-rose-300 pl-4 py-1 bg-rose-50 rounded-r-xl my-3 text-gray-600 text-sm italic">
          {line.slice(2)}
        </blockquote>
      );
    } else {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      elements.push(
        <p key={key++} className="text-gray-700 leading-relaxed text-[15px]">
          {parts.map((part, j) =>
            part.startsWith("**") && part.endsWith("**")
              ? <strong key={j} className="text-gray-900 font-bold">{part.slice(2, -2)}</strong>
              : part
          )}
        </p>
      );
    }
  }
  return elements;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="max-w-2xl mx-auto">

      {/* パンくず */}
      <div className="text-xs text-gray-400 mb-4 flex items-center gap-1">
        <Link href="/" className="hover:text-rose-600 transition-colors">ホーム</Link>
        <span>›</span>
        <span className="text-gray-500 line-clamp-1">{post.title}</span>
      </div>

      <article>
        {/* タイトルカード */}
        <div className="bg-white rounded-3xl shadow-sm p-6 border border-rose-100 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs bg-rose-100 text-rose-700 px-3 py-0.5 rounded-full font-bold">{post.category}</span>
            <span className="text-xs text-gray-400">{post.date}</span>
          </div>
          <h1 className="text-xl font-black text-gray-900 leading-snug">{post.title}</h1>
        </div>

        {/* 著者プロフィール */}
        <div className="bg-white rounded-2xl shadow-sm p-4 border border-rose-100 mb-4 flex items-center gap-4">
          <span className="text-4xl">👩‍💼</span>
          <div>
            <div className="text-sm font-black text-rose-700">FP母さん</div>
            <div className="text-xs text-gray-500 mt-0.5">FP2級・AFP保有。2児の母。<br />「難しいことを、やさしい言葉で」をモットーに発信中。</div>
          </div>
        </div>

        {/* 本文 */}
        <div className="bg-white rounded-3xl shadow-sm p-6 border border-rose-100 mb-4 space-y-1">
          {renderContent(post.content)}
        </div>

        {/* アフィリエイトバナー */}
        {post.affiliate && (
          <div className="bg-rose-600 rounded-3xl shadow-sm p-6 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-white text-lg">🍀</span>
              <span className="text-white text-sm font-black">FP母さんが実際に使っているサービス</span>
            </div>
            <p className="text-rose-100 text-sm leading-relaxed mb-4">{post.affiliate.comment}</p>
            <a
              href={post.affiliate.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="block w-full text-center bg-white text-rose-700 font-black py-3 px-6 rounded-2xl transition-all hover:bg-rose-50 text-sm shadow"
            >
              {post.affiliate.label} →
            </a>
            <p className="text-rose-200 text-xs mt-3 text-center">※ アフィリエイトリンクを含みます</p>
          </div>
        )}

        {/* 母さんメモ */}
        <div className="bg-white rounded-2xl shadow-sm p-5 border border-rose-100 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">📝</span>
            <span className="text-sm font-black text-gray-700">母さんメモ</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            この記事の内容は一般的な情報提供を目的としています。個別の投資・金融判断はご自身の責任でお願いします。
            「もっと詳しく知りたい」「自分の場合はどうなる？」という方は、FP資格を持つ専門家への相談もおすすめです。
          </p>
        </div>
      </article>

      {/* 戻るボタン */}
      <div className="text-center">
        <Link href="/" className="inline-block text-sm text-rose-600 font-bold hover:underline">
          ← 記事一覧に戻る
        </Link>
      </div>

    </div>
  );
}
