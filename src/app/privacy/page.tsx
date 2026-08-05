import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description:
    "当ブログにおける個人情報の取り扱い、アクセス解析ツール、アフィリエイトプログラムの利用について説明しています。",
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

export default function PrivacyPage() {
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
        <h1 className="text-2xl font-black mb-1">プライバシーポリシー</h1>
        <p className="text-rose-100 text-sm">
          当ブログでの個人情報の取り扱いについて
        </p>
      </div>

      <Section title="🔰 基本方針">
        <p>
          「FP母さんが息子に教えたお金の話」（以下、当ブログ）は、閲覧してくださる方の
          プライバシーを尊重し、個人情報の保護に努めます。当ブログにおける
          個人情報の取り扱いについて、以下のとおり定めます。
        </p>
      </Section>

      <Section title="📋 個人情報の取得と利用">
        <p>
          当ブログは、記事の閲覧のみであれば、氏名・住所・電話番号などの
          個人情報の入力を求めることはありません。
        </p>
        <p>
          お問い合わせをいただいた場合に限り、返信のために必要な範囲で
          いただいた情報を利用します。取得した情報を、ご本人の同意なく
          第三者へ提供・販売することはありません。ただし、法令にもとづく
          開示請求があった場合はこの限りではありません。
        </p>
      </Section>

      <Section title="🍪 Cookie（クッキー）について">
        <p>
          当ブログでは、閲覧状況の把握や広告の配信のために Cookie を使用する
          ことがあります。Cookie は、閲覧者を個人として特定する情報を含むもの
          ではありません。
        </p>
        <p>
          Cookie の受け取りは、ブラウザの設定から拒否することができます。
          拒否した場合でも、当ブログの記事は問題なくお読みいただけます。
        </p>
      </Section>

      <Section title="📊 アクセス解析ツールについて">
        <p>
          当ブログでは、サイトの改善のためにアクセス解析ツールを利用することが
          あります。これらのツールは Cookie を使用してトラフィックデータを
          収集しますが、収集されるデータは匿名であり、個人を特定するものでは
          ありません。
        </p>
      </Section>

      <Section title="🔗 アフィリエイトプログラムについて">
        <p>
          <strong className="text-gray-800 font-black">
            当ブログは、アフィリエイトプログラム（第三者が提供する広告配信の仕組み）
            に参加しており、記事内に広告リンクを掲載することがあります。
          </strong>
          リンク経由で商品やサービスのお申し込みがあった場合、当ブログが
          広告主から報酬を受け取ることがあります。
        </p>
        <p>
          広告を含む記事には、その旨を記事内に明示します。
          <strong className="text-gray-800 font-black">
            報酬の有無によって、記事の内容や評価を変えることはしません。
          </strong>
          実際に使って良かったと感じたもの、自分の家庭で試したものだけを
          紹介する方針です。
        </p>
        <p>
          広告配信事業者は、閲覧者の興味に応じた広告を表示するために
          Cookie を使用する場合があります。
        </p>
      </Section>

      <Section title="🔒 免責事項">
        <p>
          当ブログは情報提供を目的としたものであり、特定の金融商品の購入や
          契約を勧誘するものではありません。また、個別の投資判断に対する
          助言（投資助言）を行うものでもありません。
        </p>
        <p>
          詳しくは
          <Link href="/disclaimer" className="text-rose-600 font-black underline mx-1">
            免責事項
          </Link>
          をご確認ください。
        </p>
      </Section>

      <Section title="✉️ お問い合わせ">
        <p>
          当ブログの内容や個人情報の取り扱いについてのお問い合わせは、
          <Link href="/contact" className="text-rose-600 font-black underline mx-1">
            お問い合わせページ
          </Link>
          よりご連絡ください。
        </p>
      </Section>

      <Section title="📝 運営者情報">
        <div className="space-y-2">
          <p>
            <span className="font-black text-gray-800">サイト名：</span>
            FP母さんが息子に教えたお金の話
          </p>
          <p>
            <span className="font-black text-gray-800">運営者：</span>
            FP母さん（FP2級・AFP／日本FP協会認定）
          </p>
          <p>
            <span className="font-black text-gray-800">連絡方法：</span>
            <Link href="/contact" className="text-rose-600 font-black underline">
              お問い合わせページ
            </Link>
            より
          </p>
        </div>
      </Section>

      <Section title="🔄 本ポリシーの変更">
        <p>
          当ブログは、法令の改正やサービスの変更にあわせて、本ポリシーの
          内容を予告なく変更することがあります。変更後の内容は、
          当ページに掲載した時点から効力を持つものとします。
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
