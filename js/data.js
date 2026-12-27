// js/data.js — content layer (single source of truth for JS-rendered sections)
const PORTFOLIO_DATA = {

  // ── Journey / Timeline ──
  timeline: [
    {
      date: "2025.07", kind: "award",
      title: { ja: "関西ビギナーズハッカソン Vol.7 — 企業賞", en: "Kansai Beginners Hackathon Vol.7 — Corporate Award" },
      body:  { ja: "学習3ヶ月、初対面5人チームで企業賞。（FamLog）", en: "Corporate Award, 3 months into coding, with a team of five strangers. (FamLog)" },
      badge: { kind: "award", label: { ja: "🏆 企業賞", en: "🏆 Corporate Award" } }
    },
    {
      date: "2025.10", kind: "apple",
      title: { ja: "Today at Apple（梅田）", en: "Today at Apple (Umeda)" },
      body:  { ja: "SSCと出会い、Swiftに興味を持ったきっかけ。", en: "Where my interest in Swift and the SSC began." },
      badge: { kind: "apple", label: { ja: " Apple", en: " Apple" } }
    },
    {
      date: "2025.12", kind: "spark", featured: true,
      title: { ja: "Swift 学習を本格スタート", en: "Started Learning Swift" },
      body:  { ja: "最初の一行を書いた月。", en: "The month I wrote my first line of Swift." },
      badge: null
    },
    {
      date: "2026.03", kind: "apple",
      title: { ja: "Swift Student Challenge 2026 — 提出", en: "Swift Student Challenge 2026 — Submitted" },
      body:  { ja: "手話学習アプリSigNinjaを提出。手の形を判定する処理を実装し、実機でしきい値を調整しました。", en: "Submitted SigNinja, a sign language learning app. I built the pose recognition logic and tuned its thresholds on a device." },
      badge: { kind: "apple", label: { ja: " SSC", en: " SSC" } }
    },
    {
      date: "2026.03", kind: "award",
      title: { ja: "近畿大学 特待生 認定", en: "Kindai University — Honor Student" },
      body:  { ja: "1年間の平均90点以上で特待生に認定。", en: "Honor Student — a 90+ average across the full first year." },
      badge: { kind: "award", label: { ja: "🎓 特待生", en: "🎓 Honor Student" } }
    },
    {
      date: "2026.04", kind: "award", featured: true,
      title: { ja: "try! Swift 2026 学生ハッカソン — MIXI特別賞", en: "try! Swift 2026 Student Hackathon — MIXI Special Award" },
      body:  { ja: "チーム最年少のPMとしてMIXI特別賞。（まんがる）", en: "MIXI Special Award as the youngest PM. (Manga-ru)" },
      badge: { kind: "award", label: { ja: "🏆 MIXI特別賞", en: "🏆 MIXI Special Award" } }
    },
    {
      date: "2026.05", kind: "apple",
      title: { ja: "Apple on Campus — 学生スタッフ", en: "Apple on Campus — Student Staff" },
      body:  { ja: "情報学部12名の1人として、近大でのAppleイベントを運営。", en: "One of 12 students chosen to run Apple's on-campus event." },
      badge: { kind: "apple", label: { ja: " Apple", en: " Apple" } }
    },
    {
      date: "2026.07", kind: "apple",
      title: { ja: "Apple on Campus @ オープンキャンパス", en: "Apple on Campus @ Open Campus" },
      body:  { ja: "初対面の学生スタッフ同士が話しやすくなるよう、6〜7月に自主オリエンテーションを計5回開催しました。", en: "I organized five orientation sessions in June and July to help student volunteers get to know one another before the open campus event." },
      badge: { kind: "apple", label: { ja: " Apple", en: " Apple" } }
    },
    {
      date: "2026.08", kind: "intern", featured: true,
      title: { ja: "フェンリル株式会社 — 5days iOSコース 修了", en: "Fenrir Inc. — 5-Day iOS Course, Completed" },
      body:  { ja: "5日間のiOS開発インターンで、メンターからコードのフィードバックを受けながら実装に取り組みました。", en: "During the five-day iOS internship, I worked on implementation and received feedback on my code from a mentor." },
      badge: { kind: "intern", label: { ja: "🛠 インターン修了", en: "🛠 Internship" } }
    },
    {
      date: "2026.08", kind: "mentor",
      title: { ja: "関西ビギナーズハッカソン Vol.8 — 学生メンター", en: "Kansai Beginners Hackathon Vol.8 — Student Mentor" },
      body:  { ja: "UI/UX・要件定義・iOS開発・gitを学生に指導。", en: "Mentored students on UI/UX, requirements, iOS and git." },
      badge: null
    },
    {
      date: "2026.09", kind: "event",
      title: { ja: "iOSDC Japan 2026 — 参加", en: "iOSDC Japan 2026 — Attended" },
      body:  { ja: "日本最大級のiOSカンファレンスに参加。", en: "Attended one of Japan's largest iOS conferences." },
      badge: null
    },
    {
      date: "2026.10", kind: "event",
      title: { ja: "JPHACKS 2026 — FusenLess", en: "JPHACKS 2026 — FusenLess" },
      body: { ja: "チームで紙の本に付箋を残すiOSアプリを開発。ページ番号の認識、本文のOCR、付箋の復元を担当しました。", en: "I worked on page number recognition, text OCR and note restoration for our team’s iOS app for annotating paper books." },
      badge: null
    },
    {
      date: "2026.11", kind: "mentor", featured: true,
      title: { ja: "KitHub — SwiftUIワークショップを自主開催", en: "KitHub — SwiftUI workshop" },
      body: { ja: "参加者が投稿者欄・写真と一言・いいねボタンから一つを選び、タイムラインに組み込む教材を作りました。", en: "I organized a workshop and created starter materials for participants to build an author row, a photo with a caption or a like button, then add it to a timeline." },
      link: { href: "https://github.com/manasuta/AfterSchool-Starter", label: { ja: "教材を見る", en: "View workshop materials" } },
      badge: null
    },
    {
      date: "2026.12", kind: "event", featured: true,
      title: { ja: "CA Tech Lounge FRONTIERS", en: "CA Tech Lounge FRONTIERS" },
      body: { ja: "第1期生に採択されました。2027年1月からプログラムに参加予定です。", en: "I was selected for the inaugural cohort. The program begins in January 2027." },
      badge: null
    }
  ],

  // ── Now / Currently ──
  now: [
    {
      status: "upcoming",
      title: { ja: "CA Tech Lounge FRONTIERS 第1期", en: "CA Tech Lounge FRONTIERS · First cohort" },
      body: { ja: "2027年1月から、第1期生として参加予定です。", en: "I’ll join the first cohort in January 2027." }
    },
    {
      status: "active",
      logo: "assets/images/cypr_logo.png",
      title: { ja: "CYPR — 近大発 iOSチーム 設立", en: "CYPR — Founding an iOS Team at Kindai" },
      body:  { ja: "近大発のiOS開発チームを設立。今は基盤づくりの段階で、メンバーがゲリラLTで知識を共有し合っている。目標は、全員の強みを合わせて1本のアプリをリリースすること。", en: "Founded an iOS team at Kindai. Building our foundation now — members share knowledge through guerrilla lightning talks. The goal: combine everyone's strengths to ship one app." }
    },
    {
      status: "planning",
      title: { ja: "服の色合わせを提案するiOSアプリ", en: "An iOS app for coordinating clothing colors" },
      body: { ja: "友人と、服の色合わせに迷う人向けのアプリを企画中です。気分や季節、天気に合わせて、普段の服で試せる組み合わせを提案する予定です。", en: "A friend and I are planning an app to suggest color combinations for everyday outfits based on mood, season and weather." }
    }
  ]
};
