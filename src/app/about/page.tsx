import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-5">

      {/* ヘッダー */}
      <div className="bg-rose-600 rounded-3xl p-6 text-white">
        <div className="flex items-center gap-4">
          <span className="text-6xl">👩‍💼</span>
          <div>
            <h1 className="text-xl font-black mb-1">FP母さんとは？</h1>
            <p className="text-rose-100 text-sm">このブログを書いている人の話</p>
          </div>
        </div>
      </div>

      {/* 基本プロフィール */}
      <div className="bg-white rounded-3xl shadow-sm p-6 border border-rose-100">
        <h2 className="text-base font-black text-gray-800 mb-4 pb-2 border-b border-rose-100">📋 プロフィール</h2>
        <div className="space-y-3 text-sm text-gray-600">
          {[
            { label: "資格", value: "FP2級・AFP（日本FP協会認定）" },
            { label: "家族", value: "2児の母" },
            { label: "活動", value: "個人向けFP相談・身近な人へのお金のサポート" },
            { label: "得意分野", value: "NISA・証券口座・家計管理・スマホ代節約" },
          ].map(item => (
            <div key={item.label} className="flex gap-3">
              <span className="text-rose-600 font-bold w-16 shrink-0">{item.label}</span>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* このブログを始めたきっかけ */}
      <div className="bg-white rounded-3xl shadow-sm p-6 border border-rose-100">
        <h2 className="text-base font-black text-gray-800 mb-4 pb-2 border-b border-rose-100">💡 このブログを始めたきっかけ</h2>
        <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
          <p>18歳になった息子から、ある日こう聞かれました。</p>
          <blockquote className="border-l-4 border-rose-300 pl-4 py-1 bg-rose-50 rounded-r-xl italic text-gray-700">
            「お母さん、NISAって何？やった方がいいの？」
          </blockquote>
          <p>
            FP資格を持っているのに、いざ息子に説明しようとしたら気づきました。
            「教科書みたいな説明しか出てこない」と。
          </p>
          <p>
            息子にわかる言葉で話せるよう、一晩かけて考え直しました。
            そのとき生まれた「やさしい言葉で伝えるお金の話」が、このブログです。
          </p>
          <p>
            FP資格は、持っているだけでは意味がない。
            <strong className="text-gray-800">身近な人に伝えてはじめて価値が生まれる</strong>と思っています。
          </p>
        </div>
      </div>

      {/* 実績 */}
      <div className="bg-white rounded-3xl shadow-sm p-6 border border-rose-100">
        <h2 className="text-base font-black text-gray-800 mb-4 pb-2 border-b border-rose-100">🏅 FP母さんの実績</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: "👨‍👩‍👦", title: "家族へのお金サポート", desc: "身近な家族に、お金の知識をわかりやすく伝える活動" },
            { icon: "📈", title: "NISA口座開設サポート", desc: "知人2名のNISA開始まで伴走サポート（各3回）" },
            { icon: "📱", title: "スマホ代節約支援", desc: "両親のキャリア乗り換えで年間約21万円節約" },
            { icon: "👨‍👩‍👦", title: "息子へのお金教育", desc: "18歳の息子に支出管理・金利・NISA等を伝授" },
          ].map(item => (
            <div key={item.title} className="bg-rose-50 rounded-2xl p-4">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="text-sm font-bold text-gray-800 mb-1">{item.title}</div>
              <div className="text-xs text-gray-500 leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* メッセージ */}
      <div className="bg-rose-600 rounded-3xl p-6 text-white">
        <div className="flex gap-3 items-start">
          <span className="text-3xl">💬</span>
          <div>
            <p className="text-sm leading-relaxed text-rose-50">
              「お金のことって、勉強しなきゃいけないのはわかってる。でも難しくて…」
              そんな方のそばで話す、お金の相談相手になりたいと思っています。
              一緒に、少しずつ学んでいきましょう。
            </p>
            <p className="text-rose-200 text-xs mt-3 font-bold">― FP母さんより</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link href="/" className="inline-block text-sm text-rose-600 font-bold hover:underline">
          ← 記事一覧に戻る
        </Link>
      </div>

    </div>
  );
}
