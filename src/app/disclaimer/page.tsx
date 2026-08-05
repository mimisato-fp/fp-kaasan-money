import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "免責事項",
  description:
    "当ブログの情報の取り扱い、投資判断に関する注意、著作権について記載しています。当ブログは投資助言を行うものではありません。",
};

const card = {
  border: "3px solid #333",
  boxShadow: "4px 4px 0px #333",
} as const;

const heading = { borderBottom: "3px solid #fda4af" } as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl p-6" style={card}>
      <h2 className="text-lg font-black text-gray-800 mb-4 pb-2" style={heading}>
        {title}
      </h2>
      <div className="space-y-3 text-base text-gray-600 leading-relaxed">{children}</div>
    </div>
  );
}

export default function DisclaimerPage() {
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
        <h1 className="text-2xl font-black mb-1">免責事項</h1>
        <p className="text-rose-100 text-sm">お読みいただく前に、必ずご確認ください</p>
      </div>

      <div
        className="rounded-2xl p-6"
        style={{ background: "#fff1f2", border: "3px solid #f43f5e", boxShadow: "4px 4px 0px #9f1239" }}
      >
        <p className="text-base text-gray-800 leading-relaxed font-black">
          当ブログは、筆者自身の家庭での体験と、FPとして学んだ知識をまとめた
          個人の記録です。特定の金融商品をおすすめするものでも、
          投資助言を行うものでもありません。
        </p>
      </div>

      <Section title="💰 投資・金融に関する情報について">
        <p>
          当ブログでは、NISA・投資信託・保険・家計管理などについて扱っています。
          これらの記事は、あくまで
          <strong className="text-gray-800 font-black">一般的な情報提供および筆者の体験談</strong>
          であり、読者それぞれの状況に合わせた個別の助言ではありません。
        </p>
        <p>
          筆者はFP2級・AFP認定者ですが、
          <strong className="text-gray-800 font-black">
            金融商品取引業（投資助言・代理業）の登録は行っていません。
          </strong>
          そのため、「どの銘柄を買うべきか」「今が買い時か」といった
          個別具体的な投資判断についてお答えすることはできません。
        </p>
        <div
          className="rounded-xl p-4 text-sm"
          style={{ background: "#fffbeb", border: "2px solid #fcd34d" }}
        >
          ⚠️ 投資には元本割れのリスクがあります。金融商品のご契約・
          お申し込みは、必ずご自身で最新の情報をお調べのうえ、
          ご自身の判断と責任において行ってください。
        </div>
      </Section>

      <Section title="📅 情報の正確性について">
        <p>
          記事の内容は、公開時点で筆者が確認した情報にもとづいています。
          税制・社会保障・各種制度・手数料・サービス内容は
          <strong className="text-gray-800 font-black">改定されることがあります。</strong>
        </p>
        <p>
          正確な情報を掲載するよう努めていますが、内容の完全性・最新性を
          保証するものではありません。実際にお手続きされる際は、
          必ず公的機関や各サービスの公式サイトで最新の情報をご確認ください。
        </p>
      </Section>

      <Section title="🔗 外部リンク・広告について">
        <p>
          当ブログには、外部サイトへのリンクおよび広告リンクを掲載することが
          あります。リンク先のサイトで提供される情報・サービスについては、
          当ブログは責任を負いかねます。
        </p>
        <p>
          広告を含む記事には、その旨を記事内に明示しています。詳しくは
          <Link href="/privacy" className="text-rose-600 font-black underline mx-1">
            プライバシーポリシー
          </Link>
          をご確認ください。
        </p>
      </Section>

      <Section title="⚖️ 損害等の責任について">
        <p>
          当ブログの情報を利用したことによって生じたいかなる損害についても、
          当ブログおよび筆者は責任を負いかねます。あらかじめご了承ください。
        </p>
      </Section>

      <Section title="©️ 著作権について">
        <p>
          当ブログに掲載されている文章・画像の著作権は、筆者または
          正当な権利者に帰属します。引用の範囲を超える無断転載・複製は
          お断りしています。
        </p>
        <p>
          引用される場合は、引用元として当ブログ名とURLの明記をお願いします。
        </p>
      </Section>

      <Section title="✉️ お問い合わせ">
        <p>
          記事内容に誤りを見つけられた場合や、掲載内容についてのご相談は、
          <Link href="/contact" className="text-rose-600 font-black underline mx-1">
            お問い合わせページ
          </Link>
          よりご連絡ください。確認のうえ、速やかに対応いたします。
        </p>
        <p className="text-sm text-gray-400">制定日：2026年8月5日</p>
      </Section>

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
