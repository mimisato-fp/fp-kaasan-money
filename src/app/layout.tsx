import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FP母さんが息子に教えたお金の話",
  description: "FP2級・AFP保有の母が、18歳の息子に伝えたお金の知識をブログにまとめました。NISA・証券口座・節約・投資など、難しくない言葉でわかりやすく解説します。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-rose-50 text-gray-800 min-h-screen">

        {/* ヘッダー */}
        <header className="bg-white shadow-sm">
          <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🍀</span>
              <div>
                <div className="text-sm font-black text-rose-700 leading-tight">FP母さんが息子に教えたお金の話</div>
                <div className="text-xs text-gray-400">FP2級・AFP ｜ 難しくないお金の話</div>
              </div>
            </Link>
            <nav className="flex gap-3 text-xs font-medium text-gray-500">
              <Link href="/" className="hover:text-rose-600 transition-colors">ホーム</Link>
              <Link href="/about" className="hover:text-rose-600 transition-colors">母さんについて</Link>
            </nav>
          </div>
        </header>

        {/* メインコンテンツ */}
        <main className="max-w-3xl mx-auto px-4 py-8">
          {children}
        </main>

        {/* フッター */}
        <footer className="bg-white border-t border-rose-100 mt-16">
          <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🍀</span>
              <div>
                <div className="font-black text-rose-700 text-sm">FP母さんが息子に教えたお金の話</div>
                <div className="text-xs text-gray-400 mt-0.5">FP2級・AFP保有 ｜ 2児の母</div>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              「お金のことって、難しくないんだよ」――息子にそう伝えたくて、このブログを始めました。
              資格や知識は、身近な人の役に立ててこそだと思っています。
            </p>
            <div className="border-t border-gray-100 pt-4 text-xs text-gray-300 space-y-1">
              <p>© 2026 FP母さんが息子に教えたお金の話</p>
              <p>本ブログは情報提供を目的としており、個別の投資・金融アドバイスではありません。金融商品の利用はご自身の判断と責任で行ってください。</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
