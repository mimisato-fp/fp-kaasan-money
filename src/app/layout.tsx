import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

// サイトの基本情報（検索エンジン・SNSカード用）
const SITE_NAME = "FP母さんが息子に教えたお金の話";
const SITE_DESCRIPTION =
  "FP2級・AFP保有の母が、18歳の息子に伝えたお金の知識をブログにまとめました。NISA・証券口座・節約・投資など、難しくない言葉でわかりやすく解説します。";

export const metadata: Metadata = {
  metadataBase: new URL("https://fp-kaasan-money.akimotosatomihappy.workers.dev"),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`, // 記事ページは「記事名 | サイト名」になる
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "ja_JP",
    images: [{ url: "/avatar2.png" }],
  },
  twitter: {
    card: "summary",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/avatar2.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen" style={{background:"#fff9f5"}}>

        {/* ヘッダー＋ヒーロー一体型 */}
        <header>
          {/* ヒーローバナー */}
          <div style={{background:"#fffbeb", borderBottom:"4px solid #333", position:"relative", overflow:"hidden"}}>


            <div className="max-w-3xl mx-auto px-4 relative">
              {/* ナビ */}
              <div className="flex justify-end gap-4 py-2" style={{borderBottom:"1px solid rgba(0,0,0,0.1)"}}>
                <Link href="/" className="text-xs font-black text-gray-700 hover:text-gray-900 transition-colors">ホーム</Link>
                <Link href="/about" className="text-xs font-black text-gray-700 hover:text-gray-900 transition-colors">母さんとは？</Link>
              </div>

              {/* メインコンテンツ */}
              <div className="flex items-center justify-between gap-2 py-5">
                <div className="flex-1">
                  {/* バッジ */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-xs font-black px-2 py-0.5 rounded" style={{background:"#fff", color:"#333", border:"1.5px solid #333"}}>FP2級・AFP</span>
                    <span className="text-xs font-black px-2 py-0.5 rounded" style={{background:"#fff", color:"#333", border:"1.5px solid #333"}}>2児の母</span>
                  </div>
                  {/* タイトル */}
                  <h1 className="font-black leading-tight mb-2" style={{
                    fontSize:"clamp(1.6rem, 6vw, 2.2rem)",
                    color:"#92400e",
                    letterSpacing:"-0.01em",
                  }}>
                    FP母さんが<br />
                    息子に教えた<br />
                    お金の話
                  </h1>
                  <p className="text-sm leading-relaxed" style={{color:"rgba(0,0,0,0.55)"}}>
                    難しいことを、やさしい言葉で。<br />FP資格を持つ母の体験談ブログ。
                  </p>
                </div>
                {/* キャラ */}
                <div className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/avatar2.png"
                    alt="FP母さん"
                    className="w-24 h-24 sm:w-48 sm:h-48"
                    style={{borderRadius:"50%", objectFit:"cover", objectPosition:"center top"}}
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* メインコンテンツ */}
        <main className="max-w-3xl mx-auto px-4 py-8">
          {children}
        </main>

        {/* フッター */}
        <footer className="bg-white border-t-4 border-rose-400 mt-12">
          <div className="max-w-3xl mx-auto px-4 py-6 text-center">
            <div className="text-2xl mb-2">💰</div>
            <div className="font-black text-rose-500 text-sm mb-3">FP母さんが息子に教えたお金の話</div>

            {/* サイト内リンク（ASP審査・法令対応のため必ず表示） */}
            <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-4">
              <Link href="/about" className="text-xs font-black text-gray-600 hover:text-rose-500 transition-colors">母さんとは？</Link>
              <Link href="/privacy" className="text-xs font-black text-gray-600 hover:text-rose-500 transition-colors">プライバシーポリシー</Link>
              <Link href="/disclaimer" className="text-xs font-black text-gray-600 hover:text-rose-500 transition-colors">免責事項</Link>
              <Link href="/contact" className="text-xs font-black text-gray-600 hover:text-rose-500 transition-colors">お問い合わせ</Link>
            </nav>

            <p className="text-xs text-gray-400 mb-1">本ブログは情報提供を目的としており、個別の投資・金融アドバイスではありません。</p>
            <p className="text-xs text-gray-400 mb-3">当ブログはアフィリエイトプログラムに参加しており、広告を含む記事があります。</p>
            <p className="text-xs text-gray-300">© 2026 FP母さんが息子に教えたお金の話</p>
          </div>
        </footer>

      </body>
    </html>
  );
}
