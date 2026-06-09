import { getAllPosts } from "@/lib/posts";
import Link from "next/link";

const CATEGORY_CARDS = [
  { icon: "🐷", pre: "お金の", key: "貯め方", color: "#bae6fd", shadow: "#7dd3fc", text: "#0369a1", desc: "節約・固定費削減" },
  { icon: "💼", pre: "お金の", key: "稼ぎ方", color: "#fef08a", shadow: "#fde047", text: "#a16207", desc: "収入を増やす方法" },
  { icon: "📈", pre: "お金の", key: "増やし方", color: "#bbf7d0", shadow: "#86efac", text: "#15803d", desc: "NISA・投資" },
  { icon: "🛡️", pre: "お金の", key: "守り方", color: "#e9d5ff", shadow: "#d8b4fe", text: "#7e22ce", desc: "保険・詐欺対策" },
  { icon: "🛍️", pre: "お金の", key: "使い方", color: "#fecdd3", shadow: "#fda4af", text: "#be123c", desc: "賢い消費・ポイント" },
];

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="space-y-8">

      {/* ── カテゴリカード（リベ大風） ── */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">📚</span>
          <h2 className="text-lg font-black text-gray-700">読みたいテーマから探す</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CATEGORY_CARDS.map(cat => (
            <div
              key={cat.label}
              className="rounded-2xl p-4 cursor-pointer transition-all"
              style={{
                background: cat.color,
                border: `3px solid ${cat.shadow}`,
                boxShadow: `4px 4px 0px ${cat.shadow}`,
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-black leading-tight" style={{color: cat.text}}>
                    <span style={{fontSize:"0.85rem"}}>{cat.pre}</span>
                    <span style={{fontSize:"1.5rem", display:"block"}}>{cat.key}</span>
                  </div>
                  <div className="text-sm mt-1 font-bold" style={{color: cat.text, opacity: 0.75}}>{cat.desc}</div>
                </div>
                <div style={{fontSize:"3rem"}}>{cat.icon}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 母さん紹介カード ── */}
      <div className="bg-white rounded-2xl p-5" style={{border:"3px solid #333", boxShadow:"4px 4px 0px #333"}}>
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-rose-500 text-white text-sm font-black px-3 py-0.5 rounded-full" style={{border:"2px solid #be123c"}}>このブログについて</span>
        </div>
        <div className="flex gap-4 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar2.png" alt="FP母さん" className="shrink-0 w-16 h-16 rounded-full object-cover" />
          <div>
            <div className="font-black text-gray-800 text-base mb-1">FP母さん（FP2級・AFP）</div>
            <p className="text-sm text-gray-600 leading-relaxed">
              「難しいことを、息子に話す言葉で書く」がモットー。<br />
              NISA・節約・投資を体験談ベースで発信中。
            </p>
          </div>
        </div>
        <div className="mt-3 rounded-xl p-3" style={{background:"#fff1f2", border:"2px solid #fecdd3"}}>
          <p className="text-sm text-gray-600 leading-relaxed italic">
            💬 「FPの資格って、身近な人に使ってこそ意味がある。このブログがあなたのお金の話し相手になれたら嬉しいです」
          </p>
        </div>
      </div>

      {/* ── 最新記事 ── */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">✏️</span>
          <h2 className="text-lg font-black text-gray-700">最新記事</h2>
        </div>
        <div className="grid gap-4">
          {posts.map((post) => (
            <Link key={post.slug} href={`/posts/${post.slug}`}>
              <article
                className="bg-white rounded-2xl p-5 cursor-pointer group transition-all"
                style={{border:"3px solid #333", boxShadow:"4px 4px 0px #333"}}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm bg-rose-100 text-rose-700 font-black px-2 py-0.5 rounded-full" style={{border:"1.5px solid #fda4af"}}>
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-400">{post.date}</span>
                </div>
                <h3 className="font-black text-gray-800 leading-snug mb-2 group-hover:text-rose-600 transition-colors text-base">{post.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{post.description}</p>
                <div className="mt-3 inline-block text-sm bg-rose-500 text-white font-black px-3 py-1 rounded-full" style={{border:"2px solid #be123c"}}>
                  続きを読む →
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
