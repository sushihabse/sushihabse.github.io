import { portfolioEn } from './content'

// Editorial Japanese copy. Proper names and official paper titles retain their original spelling.
export const portfolioJa: typeof portfolioEn = {
  ...portfolioEn,
  location: '日本・大阪府',
  nav: ['自己紹介', '技術スキル', '職務経歴', '開発実績', '研究', 'お問い合わせ'],
  hero: {
    eyebrow: '大阪を拠点とするソフトウェア開発者',
    heading: '複雑な課題を、', accent: '役立つソフトウェアへ。',
    description: 'ウデイン・サハブです。大阪でソフトウェア開発者として働いており、4年以上の実務経験を持ち、多様な業界でWebサイト、Webアプリケーション、業務プラットフォーム、社内システムの開発に携わってきました。実践的な開発力に、AI・機械学習の研究で培った視点を組み合わせています。',
  },
  about: {
    heading: '全体を理解し、価値ある仕組みをつくる。',
    description: '使いやすい画面、安定したAPI、それらを支える業務ロジックまで、システム全体を理解することを大切にしています。企業サイト、医療関連Webシステム、EC、社内ソフトウェアなど、要件の把握から実装、公開、継続的な改善まで幅広く経験してきました。',
    secondary: '日本で長期的にキャリアを築くことを目指し、現在は大阪のEst Keyieldz株式会社で、SNS管理SaaSの開発に携わっています。フロントエンド、バックエンド、Web・業務システム、SaaS、業務自動化、AI・データ関連など、幅広い分野で貢献したいと考えています。これまでの経験を生かしながら、課題に応じた新しい技術も積極的に学びます。',
  },
  skills: [
    { ...portfolioEn.skills[0], title: 'フロントエンド・UI開発', note: '実務での開発経験' },
    { ...portfolioEn.skills[1], title: 'バックエンド・システム開発', note: '実務での開発経験' },
    { ...portfolioEn.skills[2], title: 'データ・AI研究', note: '学術・研究での経験' },
    { ...portfolioEn.skills[3], title: 'アプリケーション・運用', note: '実務での開発経験', items: ['Electron.js', 'WordPress', 'MySQL', 'PostgreSQL', 'Git', 'GitHub', 'Jira', 'PyCharm', 'ホスティング・デプロイ', 'WeChatミニプログラム', 'Android関連開発'] },
  ],
  experience: [
    { ...portfolioEn.experience[0], company: 'Est Keyieldz 株式会社', role: 'ソフトウェア開発者', period: '2026年11月 — 現在', place: '日本・大阪 · フルタイム', summary: '複数のSNSアカウント・チャネルを一元管理するSaaSプラットフォームを開発。', details: ['大阪の開発チームの一員として、マルチプラットフォーム対応のSNS管理SaaSの機能を開発。', 'React.jsによる画面開発、Pythonおよび関連技術によるバックエンド・外部サービス連携を担当。', '実装、API連携、テスト、デバッグ、プロダクトの継続的な改善に従事。'] },
    { ...portfolioEn.experience[1], company: '株式会社兆豊グループ（Tyoho Group）', role: 'ソフトウェア開発者', period: '2026年1月 — 2026年9月', place: '日本 · フルタイム', summary: '日本の職場環境で、企業サイト、社内業務アプリケーションの開発・保守に従事。', details: ['Tyoho Group、KingBaby、Ochiba、JIEFのWebサイトの開発・保守を担当。', 'Electron.jsおよび関連Web技術を用いたJIEF Publisher、Tyoho Social Media Publisherの開発に参加。', '要件把握、設計、実装、API・データベース開発、テスト、デバッグ、デプロイ、保守に従事。WeChatミニプログラムやAndroid関連の開発にも対応。'] },
    { ...portfolioEn.experience[2], role: 'フルスタックWeb開発者', period: '2024年1月 — 2025年10月', place: 'リモート', summary: "複数のクライアント向けWebサイト・Webアプリケーションの開発と継続的な運用支援を担当。レスポンシブUI、WordPressのカスタマイズからホスティング、公開、保守まで対応。", details: ["クライアント・企業向けWebサイトを開発・更新。要件やページデザインをもとに、バックエンドと連携するレスポンシブな画面を実装。","WordPressサイトの構築・カスタマイズ、CMSのコンテンツ管理、ページ更新を担当。新規案件と並行して既存サイトを保守。","案件に応じてPHP、Laravel、React、Vue.js、MySQLを使用し、アプリケーション機能、データベース処理、REST API連携を実装。","ドメイン・ホスティング管理、サーバー・ホスティングの保守、Webサイトの公開と技術的な障害対応を担当。","継続的な保守の中で、不具合修正、ページ表示速度・レスポンシブレイアウトの改善、基本的なSEO・サイト最適化に対応。","クライアントの更新依頼を整理し、サイトへの反映と公開後の技術サポートを実施。"] },
    { ...portfolioEn.experience[3], role: 'フルスタック開発者', period: '2024年4月 — 2024年10月', place: 'リモート · 医療関連', summary: "医療・ヘルスケア関連の企業Webサイト・Webシステムを開発・保守。レスポンシブな画面実装、WordPressのコンテンツ管理、バックエンド連携を担当。", details: ["Webページと画面レイアウトを開発・更新し、PC・モバイルに合わせてコンテンツや表示を調整。","WordPressの開発・カスタマイズ、CMS管理、企業サイトの定期的なコンテンツ更新に従事。","関連WebシステムのPHP、JavaScript、REST API、MySQLによる機能を実装・保守。","継続的な保守・技術サポートとして、問題の調査、不具合修正、表示速度や使いやすさの改善を実施。","ATT Designでの業務と並行して、リモートで担当。"] },
    { ...portfolioEn.experience[4], role: 'フロントエンド開発者', period: '2023年2月 — 2023年8月', place: 'ソフトウェア開発', summary: "企業WebサイトとPOSシステムのフロントエンドを実装。レスポンシブデザイン、WordPressの更新、Webサイトの保守に従事。", details: ["HTML、CSS、JavaScript、Bootstrap、jQuery、React、Vueを用いて、Webデザインをレスポンシブなページとして実装。","POSシステムの店舗スタッフ向け画面を開発・改善し、アプリケーション機能と連携。","PHP・WordPressによる企業サイトの開発、カスタマイズ、ページコンテンツの更新に参加。","既存サイトの画面を保守し、レイアウトや機能の不具合修正、モバイルでの使いやすさや表示速度の改善を実施。","サイト更新に伴うフロントエンド・バックエンド連携、公開前の確認、技術的な問題の解決を支援。"] },
    { ...portfolioEn.experience[5], role: 'Laravel開発者', period: '2022年8月 — 2023年1月', place: 'ソフトウェア開発', summary: "マルチベンダー型ECサイトのLaravelバックエンドを開発・保守。機能実装、API連携、データベース処理、継続的なサイト改善を担当。", details: ["ECプラットフォームのPHP・Laravelによる業務ロジック、REST API、MySQLデータベース機能を実装。","Web画面とバックエンドサービスを連携し、サイト機能やデータ処理の変更に対応。","アプリケーションの不具合を調査・修正し、既存機能の保守とバックエンドの性能・安定性の改善を実施。","Git・GitHubでコード変更を管理し、チームでサイト保守や機能更新を進行。","Webアプリケーションのデプロイ、リリース時の問題解決、技術的な保守を支援。"] },
  ],
  projects: [
    { ...portfolioEn.projects[0], name: '深層学習と複数センサーによる気候検知・予測システム', paperTitle: portfolioEn.projects[0].name, description: '複数センサーのデータと深層学習を用いて、翌日の最高気温を予測する研究。', detail: '本研究の論文は未発表です。3,654件・9特徴量のデータを使用し、学習・検証・テストを70%・15%・15%に分割。タイムステップは10、前処理にはMinMaxScalerを使用しました。RNN、LSTM、GRU、BiLSTM、CNN-LSTMを比較し、最終システムにはLSTMを採用。FlaskとChart.jsでアプリケーションと可視化を実装しました。過去の概算評価値：LSTMはMSE 9.28、MAE 2.43、R² 0.876、GRUはMSE 8.98、MAE 2.28、R² 0.880、CNN-LSTMはMSE 10.96、MAE 2.53、R² 0.853。' },
    { ...portfolioEn.projects[1], name: '社内業務ソフトウェア', description: '日本のTyoho Groupで開発に携わった、デスクトップ型の業務アプリケーション。', tech: ['Electron.js', 'JavaScript', 'Web技術'], detail: 'Tyoho Groupのソフトウェア開発者として、JIEF PublisherとTyoho Social Media Publisherの開発に参加。実装、デバッグ、保守、機能改善を担当しました。企業のソースコードや社内実装の詳細は公開していません。' },
    { ...portfolioEn.projects[2], name: 'フードデリバリーWebアプリケーション', description: 'JavaScriptを中心とした技術構成によるフルスタックWebアプリケーション。', detail: 'React、Node.js、MongoDBを使用したフードデリバリーWebアプリケーションです。担当範囲、実装、機能の詳細は、確認後に追記予定です。' },
    { ...portfolioEn.projects[3], name: '顔認識システム', description: 'Pythonを用いて顔認識に取り組むコンピュータビジョンのプロジェクト。', detail: 'PythonとOpenCVを使用した顔認識システムです。実装と評価の詳細は、確認後に追記予定です。' },
    { ...portfolioEn.projects[4], name: '学生出席管理システム', description: '学生の出席管理を対象としたWebベースの管理システム。', detail: 'PHPとMySQLを使用した学生出席管理Webアプリケーションです。担当範囲や機能の詳細は、確認後に追記予定です。' },
    { ...portfolioEn.projects[5], name: 'MiDaSとYOLOを統合した自動運転向け路面損傷・段差検出', paperTitle: portfolioEn.projects[5].name, description: '深度情報を活用し、ポットホールやスピードバンプを検出するコンピュータビジョン研究。', detail: 'MiDaSとYOLOを統合し、自動運転向けに深度情報を考慮したポットホール・スピードバンプ検出を研究しました。論文はIEEE Xploreで公開されています。' },
    { ...portfolioEn.projects[6], name: '深層学習による血液疾患の分類', paperTitle: portfolioEn.projects[6].name, description: '深層学習を用いた医用画像分類に関する学術研究。', tech: ['VGG19', '深層学習'], detail: 'VGG19を使用した血液疾患分類の研究です。研究で報告した正解率は97.83%。論文はIEEE Xploreで公開されています。この数値は研究結果であり、臨床的な有効性を示すものではありません。' },
    { ...portfolioEn.projects[7], name: '自然言語処理と機械学習分類器によるソーシャルメディア投稿検出', paperTitle: portfolioEn.projects[7].name, description: '自然言語処理と機械学習分類器を用いたソーシャルメディア投稿検出の研究。', tech: ['自然言語処理', '機械学習', 'SVM'], detail: '第二著者・研究協力者として参加。ソーシャルメディア投稿検出における機械学習分類器を比較し、評価した手法の中ではSVMが最も高い性能を示しました。論文はIEEE Xploreで公開されています。' },
  ],
  education: [
    { ...portfolioEn.education[0], period: '2024年 — 2025年', school: '西南科技大学（SWUST）', degree: 'ソフトウェア工学の大学院課程で学修', note: '中国 · 2024年3月～2025年12月。所定の課程を修了し、AI・深層学習の研究に従事。日本での就職に伴い中途退学（修士号は未取得）。' },
    { ...portfolioEn.education[1], period: '2018年 — 2023年', school: '湖北工業大学', degree: 'ソフトウェア工学 学士', note: '中国・武漢 · 2018年9月～2023年12月 · GPA 3.56。コロナ禍で一時帰国した期間にはITの実務スキルを磨き、開発者としてのキャリアを開始。' },
    { ...portfolioEn.education[2], period: '2014年 — 2018年', degree: 'コンピュータ技術ディプロマ', note: '2014年4月～2018年2月 · GPA 3.39' },
    { ...portfolioEn.education[3], period: '2011年 — 2013年', degree: '中等教育修了資格（SSC）', note: '2011年4月～2013年3月' },
  ],
  languages: [['ベンガル語', '母語'], ['英語', 'ビジネスレベル'], ['日本語', '2026年12月のJLPT N4に申込済み · N3も学習中'], ['中国語', '基本的な日常会話'], ['ヒンディー語・ウルドゥー語', '日常会話']],
  process: [['01', '課題を理解する', '要件を整理し、重要な仕様を確認してから実装に進みます。認識のずれを防ぎ、解決すべき課題を明確にします。'], ['02', '調べ、試し、つくる', '未経験の技術も調査と検証を重ねて理解し、画面・API・データをつなぐ仕組みを構築します。'], ['03', '検証し、改善する', 'デバッグとテストで動作を確かめ、技術的な詳細を検証します。公開後も保守・改善を継続します。']],
  research: { heading: '探究心を、実験と検証につなげる。', description: 'AI、深層学習、自然言語処理、コンピュータビジョンを研究し、3本の論文がIEEE Xploreで公開されています。Pythonで前処理、モデル学習、評価、可視化に取り組んできました。気候検知・予測に関する論文は未発表です。' },
  ai: { heading: 'AIを活用し、判断は自分で。', description: 'ChatGPT、Claude、Gemini、Grokを、コーディング、デバッグ、調査、文書作成、学習の補助に活用しています。コードの読み書き、業務ロジックの設計、データベース・APIの開発、テストは自ら行います。AIの提案を検証し、技術者として責任を持って判断します。' },
  contact: { heading: '役立つものを、一緒につくりませんか。', description: 'Web・業務システム、AI、データ、新しい技術のプロジェクトなど、ソフトウェア開発に関するご相談や協業のお話を歓迎しています。', pending: '採用、開発のご相談、協業について、LinkedInからお気軽にご連絡ください。' },
}
