import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FP母さんが息子に教えたお金の話",
  description: "FP2級・AFP保有の母が、18歳の息子に伝えたお金の知識をブログにまとめました。NISA・証券口座・節約・投資など、難しくない言葉でわかりやすく解説します。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen" style={{background:"#fff9f5"}}>

        {/* ヘッダー＋ヒーロー一体型 */}
        <header>
          {/* ヒーローバナー */}
          <div style={{background:"#fff", borderBottom:"4px solid #333", position:"relative", overflow:"hidden"}}>

            {/* 上部カラーバー */}
            <div style={{background:"#f9c900", height:"8px"}} />

            <div className="max-w-3xl mx-auto px-4 relative">
              {/* ナビ */}
              <div className="flex justify-end gap-4 py-2" style={{borderBottom:"1px solid #f0f0f0"}}>
                <Link href="/" className="text-xs font-black text-gray-500 hover:text-rose-500 transition-colors">ホーム</Link>
                <Link href="/about" className="text-xs font-black text-gray-500 hover:text-rose-500 transition-colors">母さんとは？</Link>
              </div>

              {/* メインコンテンツ */}
              <div className="flex items-center justify-between gap-2 py-5">
                <div className="flex-1">
                  {/* バッジ */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-xs font-black px-2 py-0.5 rounded" style={{background:"#fecdd3", color:"#be123c"}}>FP2級・AFP</span>
                    <span className="text-xs font-black px-2 py-0.5 rounded" style={{background:"#fef08a", color:"#a16207"}}>2児の母</span>
                  </div>
                  {/* タイトル */}
                  <h1 className="font-black leading-tight mb-2" style={{fontSize:"clamp(1.4rem, 5vw, 2rem)", color:"#1c1917", letterSpacing:"-0.02em"}}>
                    FP母さんが<br />
                    <span style={{color:"#f97316"}}>息子に教えた</span><br />
                    お金の話
                  </h1>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    難しいことを、やさしい言葉で。<br />FP資格を持つ母の体験談ブログ。
                  </p>
                </div>
                {/* キャラ */}
                <div className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/avatar2.png"
                    alt="FP母さん"
                    className="w-32 h-32"
                    style={{borderRadius:"50%", objectFit:"cover", objectPosition:"center top"}}
                  />
                </div>
              </div>

              {/* 下部カラーライン */}
              <div className="flex" style={{height:"6px", marginLeft:"-1rem", marginRight:"-1rem"}}>
                <div style={{flex:1, background:"#fecdd3"}} />
                <div style={{flex:1, background:"#fde68a"}} />
                <div style={{flex:1, background:"#bbf7d0"}} />
                <div style={{flex:1, background:"#e9d5ff"}} />
                <div style={{flex:1, background:"#bae6fd"}} />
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
            <div className="font-black text-rose-500 text-sm mb-1">FP母さんが息子に教えたお金の話</div>
            <p className="text-xs text-gray-400 mb-3">本ブログは情報提供を目的としており、個別の投資・金融アドバイスではありません。</p>
            <p className="text-xs text-gray-300">© 2026 FP母さんが息子に教えたお金の話</p>
          </div>
        </footer>

      </body>
    </html>
  );
}
