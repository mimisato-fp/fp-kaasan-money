import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-5">

      {/* ヘッダー */}
      <div className="rounded-2xl p-6 text-white" style={{background:"linear-gradient(135deg, #f43f5e, #fb923c)", border:"3px solid #9f1239", boxShadow:"5px 5px 0px #9f1239"}}>
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/avatar2.png"
            alt="FP母さん"
            className="w-20 h-20 rounded-full shrink-0 object-cover"
            style={{boxShadow:"3px 3px 0 rgba(0,0,0,0.2)"}}
          />
          <div>
            <h1 className="text-2xl font-black mb-1">FP母さんとは？</h1>
            <p className="text-rose-100 text-base">このブログを書いている人の話</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {["FP2級", "AFP", "2児の母"].map(tag => (
                <span key={tag} className="text-xs bg-white text-rose-600 font-black px-2 py-0.5 rounded-full">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 基本プロフィール */}
      <div className="bg-white rounded-2xl p-6" style={{border:"3px solid #333", boxShadow:"4px 4px 0px #333"}}>
        <h2 className="text-lg font-black text-gray-800 mb-4 pb-2" style={{borderBottom:"3px solid #fda4af"}}>📋 プロフィール</h2>
        <div className="space-y-3 text-base text-gray-600">
          {[
            { label: "資格", value: "FP2級・AFP（日本FP協会認定）" },
            { label: "家族", value: "2児の母" },
            { label: "活動", value: "個人向けFP相談・身近な人へのお金のサポート" },
            { label: "得意分野", value: "NISA・証券口座・家計管理・スマホ代節約" },
          ].map(item => (
            <div key={item.label} className="flex gap-3 items-start">
              <span className="text-rose-600 font-black w-20 shrink-0 text-xs bg-rose-50 rounded-lg px-2 py-1 text-center" style={{border:"1.5px solid #fda4af"}}>{item.label}</span>
              <span className="leading-relaxed pt-0.5">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* このブログを始めたきっかけ */}
      <div className="bg-white rounded-2xl p-6" style={{border:"3px solid #333", boxShadow:"4px 4px 0px #333"}}>
        <h2 className="text-lg font-black text-gray-800 mb-4 pb-2" style={{borderBottom:"3px solid #fda4af"}}>💡 このブログを始めたきっかけ</h2>
        <div className="space-y-3 text-base text-gray-600 leading-relaxed">
          <p>18歳になった息子から、ある日こう聞かれました。</p>
          <blockquote className="rounded-xl p-3 italic text-gray-700 text-base" style={{borderLeft:"4px solid #f43f5e", background:"#fff1f2"}}>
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
            <strong className="text-gray-800 font-black">身近な人に伝えてはじめて価値が生まれる</strong>と思っています。
          </p>
        </div>
      </div>

      {/* 実績 */}
      <div className="bg-white rounded-2xl p-6" style={{border:"3px solid #333", boxShadow:"4px 4px 0px #333"}}>
        <h2 className="text-lg font-black text-gray-800 mb-4 pb-2" style={{borderBottom:"3px solid #fda4af"}}>🏅 FP母さんの実績</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: "📈", title: "NISA口座開設サポート", desc: "知人2名のNISA開始まで伴走サポート（各3回）", color: "#dcfce7", border: "#86efac" },
            { icon: "📱", title: "スマホ代節約支援", desc: "両親のキャリア乗り換えで年間6万円節約", color: "#e0f2fe", border: "#7dd3fc" },
            { icon: "👨‍👦", title: "息子へのお金教育", desc: "18歳の息子に支出管理・金利・NISAを伝授", color: "#fef9c3", border: "#fde047" },
            { icon: "💬", title: "FP相談サポート", desc: "家族・身近な人へのお金相談に対応", color: "#fce7f3", border: "#f9a8d4" },
          ].map(item => (
            <div key={item.title} className="rounded-xl p-4" style={{background: item.color, border:`2px solid ${item.border}`}}>
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="text-base font-black text-gray-800 mb-1">{item.title}</div>
              <div className="text-sm text-gray-600 leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* メッセージ */}
      <div className="rounded-2xl p-6 text-white" style={{background:"linear-gradient(135deg, #f43f5e, #fb923c)", border:"3px solid #9f1239", boxShadow:"5px 5px 0px #9f1239"}}>
        <div className="flex gap-3 items-start">
          <span className="text-3xl">💬</span>
          <div>
            <p className="text-base leading-relaxed text-rose-50">
              「お金のことって、勉強しなきゃいけないのはわかってる。でも難しくて…」
              そんな方のそばで話す、お金の相談相手になりたいと思っています。
              一緒に、少しずつ学んでいきましょう。
            </p>
            <p className="text-rose-200 text-xs mt-3 font-black">― FP母さんより</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/"
          className="inline-block text-sm text-white font-black px-5 py-2 rounded-full"
          style={{background:"#e11d48", border:"3px solid #9f1239", boxShadow:"3px 3px 0px #9f1239"}}
        >
          ← 記事一覧に戻る
        </Link>
      </div>

    </div>
  );
}
