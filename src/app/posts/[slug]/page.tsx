import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// 記事ごとの検索エンジン・SNSカード用情報
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/posts/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      url: `/posts/${post.slug}`,
      images: [{ url: "/avatar2.png" }],
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: post.description,
    },
  };
}

// **太字** を <strong> に変換する（見出し以外のすべてで使う）
function inline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={j} className="text-gray-900 font-black">{part.slice(2, -2)}</strong>
      : <span key={j}>{part}</span>
  );
}

function renderContent(content: string) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;
  let tableRowIndex = 0; // 表の何行目か（0行目を見出し扱いにする）

  for (const line of lines) {
    // 表以外の行が来たら、表のカウントをリセット
    if (!line.startsWith("|")) tableRowIndex = 0;

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={key++} className="text-lg font-black text-gray-900 mt-8 mb-3 pb-2" style={{borderBottom:"3px solid #fda4af"}}>
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={key++} className="text-base font-black text-rose-600 mt-5 mb-2">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("---")) {
      elements.push(<hr key={key++} className="border-rose-100 my-5" />);
    } else if (line === "") {
      elements.push(<div key={key++} className="h-2" />);
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={key++} className="my-3 text-gray-600 text-sm italic rounded-xl p-3" style={{borderLeft:"4px solid #fda4af", background:"#fff1f2"}}>
          {inline(line.slice(2))}
        </blockquote>
      );
    } else if (line.startsWith("|")) {
      // テーブル行（|---|---| のような区切り行はスキップ）
      const cells = line.split("|").slice(1, -1);
      const isSeparator = cells.length > 0 && cells.every(c => /^[-:\s]+$/.test(c));
      if (!isSeparator) {
        const isHeader = tableRowIndex === 0;
        elements.push(
          <div
            key={key++}
            className="flex gap-3 text-sm py-2"
            style={{
              borderBottom: "1px solid #fce7f3",
              background: isHeader ? "#fff1f2" : undefined,
            }}
          >
            {cells.map((cell, i) => (
              <div
                key={i}
                className={`flex-1 ${isHeader ? "text-rose-700 font-black" : i === 0 ? "text-gray-900 font-bold" : "text-gray-700"}`}
              >
                {inline(cell.trim())}
              </div>
            ))}
          </div>
        );
        tableRowIndex++;
      }
    } else if (/^[-*]\s/.test(line)) {
      // 箇条書き
      elements.push(
        <div key={key++} className="flex gap-2 text-[15px] leading-relaxed py-0.5">
          <span className="text-rose-400 font-black shrink-0">・</span>
          <span className="text-gray-700">{inline(line.replace(/^[-*]\s+/, ""))}</span>
        </div>
      );
    } else if (/^\d+\.\s/.test(line)) {
      // 番号つきリスト
      const num = line.match(/^(\d+)\./)?.[1] ?? "";
      elements.push(
        <div key={key++} className="flex gap-2 text-[15px] leading-relaxed py-0.5">
          <span className="text-rose-500 font-black shrink-0">{num}.</span>
          <span className="text-gray-700">{inline(line.replace(/^\d+\.\s+/, ""))}</span>
        </div>
      );
    } else {
      elements.push(
        <p key={key++} className="text-gray-700 leading-relaxed text-[15px]">
          {inline(line)}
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
        <div className="bg-white rounded-2xl p-6 mb-4" style={{border:"3px solid #333", boxShadow:"5px 5px 0px #333"}}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs bg-rose-100 text-rose-700 font-black px-3 py-0.5 rounded-full" style={{border:"1.5px solid #fda4af"}}>{post.category}</span>
            <span className="text-xs text-gray-400">{post.date}</span>
          </div>
          <h1 className="text-xl font-black text-gray-900 leading-snug">{post.title}</h1>
        </div>

        {/* 著者プロフィール */}
        <div className="bg-white rounded-2xl p-4 mb-4 flex items-center gap-4" style={{border:"3px solid #333", boxShadow:"4px 4px 0px #333"}}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/avatar2.png"
            alt="FP母さん"
            className="shrink-0 w-12 h-12 rounded-full object-cover"
            style={{}}
          />
          <div>
            <div className="text-sm font-black text-rose-600">FP母さん</div>
            <div className="text-xs text-gray-500 mt-0.5">FP2級・AFP保有。「難しいことを、やさしい言葉で」がモットー。</div>
          </div>
        </div>

        {/* 本文 */}
        <div className="bg-white rounded-2xl p-6 mb-4 space-y-1" style={{border:"3px solid #333", boxShadow:"4px 4px 0px #333"}}>
          {renderContent(post.content)}
        </div>

        {/* アフィリエイトバナー */}
        {post.affiliate && (
          <div className="rounded-2xl p-6 mb-4" style={{background:"#fff1f2", border:"3px solid #e11d48", boxShadow:"5px 5px 0px #e11d48"}}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">🍀</span>
              <span className="text-rose-700 text-sm font-black">FP母さんが実際に使っているサービス</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{post.affiliate.comment}</p>
            <a
              href={post.affiliate.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="block w-full text-center text-white font-black py-3 px-6 rounded-xl text-sm transition-all"
              style={{background:"#e11d48", border:"3px solid #9f1239", boxShadow:"3px 3px 0px #9f1239"}}
            >
              {post.affiliate.label} →
            </a>
            <p className="text-gray-400 text-xs mt-3 text-center">※ アフィリエイトリンクを含みます</p>
          </div>
        )}

        {/* 母さんメモ */}
        <div className="bg-white rounded-2xl p-5 mb-6" style={{border:"3px solid #333", boxShadow:"4px 4px 0px #333"}}>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">📝</span>
            <span className="text-sm font-black text-gray-700">母さんメモ</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            この記事の内容は一般的な情報提供を目的としています。個別の投資・金融判断はご自身の責任でお願いします。
            「もっと詳しく知りたい」という方は、FP資格を持つ専門家への相談もおすすめです。
          </p>
        </div>
      </article>

      {/* 戻るボタン */}
      <div className="text-center">
        <Link
          href="/"
          className="inline-block text-sm text-white font-black px-5 py-2 rounded-full transition-all"
          style={{background:"#e11d48", border:"3px solid #9f1239", boxShadow:"3px 3px 0px #9f1239"}}
        >
          ← 記事一覧に戻る
        </Link>
      </div>

    </div>
  );
}
