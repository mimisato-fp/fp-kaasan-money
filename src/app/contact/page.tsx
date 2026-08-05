import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "記事へのご感想、内容の誤りのご指摘、掲載に関するご相談はこちらからご連絡ください。",
};

const card = {
  border: "3px solid #333",
  boxShadow: "4px 4px 0px #333",
} as const;

const heading = { borderBottom: "3px solid #fda4af" } as const;

// LINE公式アカウント（友だち追加用URL）
const LINE_URL = "https://lin.ee/ZOBe44M";

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div
        className="rounded-2xl p-6 text-white"
        style={{
          background: "linear-gradient(135deg, #f43f5e, #fb923c)",
          border: "3px solid #9f1239",
          boxShadow: "5px 5px 0px #9f1239",
        }}
      >
        <h1 className="text-2xl font-black mb-1">お問い合わせ</h1>
        <p className="text-rose-100 text-sm">お気軽にご連絡ください</p>
      </div>

      <div className="bg-white rounded-2xl p-6" style={card}>
        <h2 className="text-lg font-black text-gray-800 mb-4 pb-2" style={heading}>
          💬 LINEからご連絡ください
        </h2>
        <div className="space-y-4 text-base text-gray-600 leading-relaxed">
          <p>
            記事へのご感想、内容の誤りのご指摘、掲載についてのご相談は、
            LINEの公式アカウントからお受けしています。
          </p>
          <div className="text-center py-2">
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-base text-white font-black px-6 py-3 rounded-full"
              style={{
                background: "#06c755",
                border: "3px solid #04a144",
                boxShadow: "4px 4px 0px #04a144",
              }}
            >
              LINEで問い合わせる →
            </a>
          </div>
          <p className="text-sm text-gray-400 text-center">
            ※ 友だち追加をすると、メッセージを送れるようになります
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6" style={card}>
        <h2 className="text-lg font-black text-gray-800 mb-4 pb-2" style={heading}>
          📮 いただいたご連絡について
        </h2>
        <div className="space-y-3 text-base text-gray-600 leading-relaxed">
          <p>
            いただいた内容は、返信のためだけに利用します。ご本人の同意なく
            第三者に提供することはありません。詳しくは
            <Link href="/privacy" className="text-rose-600 font-black underline mx-1">
              プライバシーポリシー
            </Link>
            をご覧ください。
          </p>
          <p>
            個人で運営しているため、お返事にお時間をいただくことがあります。
            ご了承ください。
          </p>
        </div>
      </div>

      <div
        className="rounded-2xl p-6"
        style={{ background: "#fffbeb", border: "3px solid #fcd34d", boxShadow: "4px 4px 0px #d97706" }}
      >
        <h2 className="text-lg font-black text-gray-800 mb-3">⚠️ お答えできないこと</h2>
        <div className="space-y-2 text-base text-gray-700 leading-relaxed">
          <p>
            筆者はFP2級・AFP認定者ですが、
            <strong className="font-black">
              金融商品取引業（投資助言・代理業）の登録は行っていません。
            </strong>
          </p>
          <p>そのため、次のようなご相談にはお答えできません。</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>どの銘柄・どのファンドを買うべきか</li>
            <li>いま買い時か、売り時か</li>
            <li>特定の保険商品に入るべきか、解約すべきか</li>
          </ul>
          <p className="text-sm">
            制度の仕組みや、手続きの進め方についてのご質問は歓迎です。
            詳しくは
            <Link href="/disclaimer" className="text-rose-600 font-black underline mx-1">
              免責事項
            </Link>
            をご確認ください。
          </p>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/"
          className="inline-block text-sm text-white font-black px-5 py-2 rounded-full"
          style={{
            background: "#e11d48",
            border: "3px solid #9f1239",
            boxShadow: "3px 3px 0px #9f1239",
          }}
        >
          ← 記事一覧に戻る
        </Link>
      </div>
    </div>
  );
}
