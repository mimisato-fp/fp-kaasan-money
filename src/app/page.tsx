import { getAllPosts } from "@/lib/posts";
import Link from "next/link";

const CATEGORY_STYLE: Record<string, string> = {
  "NISA・投資": "bg-emerald-100 text-emerald-700",
  "節約": "bg-sky-100 text-sky-700",
  "クレジットカード": "bg-violet-100 text-violet-700",
  "FX": "bg-orange-100 text-orange-700",
  "お金の基礎": "bg-rose-100 text-rose-700",
  "体験談": "bg-pink-100 text-pink-700",
};

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="space-y-8">

      {/* ── ヒーロー：母さんの自己紹介 ── */}
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-rose-100">
        {/* 帯 */}
        <div className="bg-rose-600 px-6 py-3">
          <p className="text-white text-xs font-medium tracking-wide">FP2級・AFP保有 ｜ 2児の母</p>
        </div>
        <div className="p-6">
          <div className="flex gap-4 items-start">
            <div className="text-6xl leading-none">👩‍💼</div>
            <div className="flex-1">
              <h1 className="text-lg font-black text-gray-900 leading-snug mb-2">
                「お金のこと、むずかしくないよ」<br />
                <span className="text-rose-600">母さんが息子に話した言葉で、書いています。</span>
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed">
                FP資格を持つ母です。18歳の息子にNISAや金利の話をするうちに気づきました。
                「専門家が書いた記事より、お母さんが話す言葉の方が、ずっと伝わる」と。
                このブログでは、教科書っぽい説明は一切しません。
                息子に話すような言葉で、お金のことを書いていきます。
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {["FP2級", "AFP", "2児の母", "NISA伴走サポート経験あり"].map(tag => (
                  <span key={tag} className="text-xs bg-rose-50 text-rose-600 border border-rose-200 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── このブログでわかること ── */}
      <div className="bg-white rounded-3xl shadow-sm p-6 border border-rose-100">
        <h2 className="text-sm font-black text-gray-700 mb-4">📌 このブログでわかること</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: "🌱", title: "NISAの始め方", desc: "息子と一緒に口座を開いた手順をそのまま紹介" },
            { icon: "💳", title: "お金の節約術", desc: "両親のスマホ代を年20万円節約した実体験" },
            { icon: "📊", title: "FPが教える金利の話", desc: "借金とローンの落とし穴を中学生にも伝えた内容" },
          ].map(item => (
            <div key={item.title} className="bg-rose-50 rounded-2xl p-4">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="text-sm font-bold text-gray-800 mb-1">{item.title}</div>
              <div className="text-xs text-gray-500 leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 母さんからひとこと ── */}
      <div className="relative bg-white rounded-3xl shadow-sm p-6 border border-rose-100">
        <div className="absolute -top-3 left-6 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full">母さんからひとこと</div>
        <div className="flex gap-3 items-start mt-2">
          <span className="text-4xl">💬</span>
          <p className="text-sm text-gray-700 leading-relaxed italic">
            「FPの資格を取って気づいたのは、お金の知識は"持っているだけ"では意味がないということ。
            身近な人に伝えて、はじめて価値が生まれる。このブログがあなたのそばで話す"お金の話し相手"になれたら嬉しいです。」
          </p>
        </div>
      </div>

      {/* ── 記事一覧 ── */}
      <div>
        <h2 className="text-base font-black text-gray-700 mb-4">📝 最新記事</h2>
        <div className="grid gap-4">
          {posts.map((post) => (
            <Link key={post.slug} href={`/posts/${post.slug}`}>
              <article className="bg-white rounded-2xl shadow-sm p-5 border border-rose-100 hover:shadow-md hover:border-rose-300 transition-all cursor-pointer group">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${CATEGORY_STYLE[post.category] ?? "bg-gray-100 text-gray-600"}`}>
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.date}</span>
                </div>
                <h3 className="font-black text-gray-800 leading-snug mb-2 group-hover:text-rose-700 transition-colors">{post.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{post.description}</p>
                <div className="mt-3 text-xs text-rose-500 font-medium">続きを読む →</div>
              </article>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
