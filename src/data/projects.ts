import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "portfolio",
    title: "Portfolio Website",

    summary:
      "自身の開発実績や研究活動、大学生活を紹介するWebサイト。",

    period: "2026年12月〜",
    developmentType: "individual",

    background:
      "自身の活動や開発経験を整理し、就職活動やインターンシップ応募時に紹介できるポートフォリオサイトを制作するため。",

    features: [
      "プロフィール・経歴の表示",
      "外部サービスへのリンク",
      "開発実績の紹介",
    ],

    roles: [
      "要件定義",
      "UIデザイン",
      "コンポーネント設計",
      "フロントエンド開発",
      "GitHubによる開発管理",
      "CIの構築",
    ],

    technologies: [
      {
        technologyId: "react",
        description: "UIコンポーネントの構築",
      },
      {
        technologyId: "typescript",
        description: "型安全な開発とデータ管理",
      },
      {
        technologyId: "vite",
        description: "開発環境とビルド環境の構築",
      },
      {
        technologyId: "tailwindcss",
        description: "スタイリングとデザインの統一",
      },
      {
        technologyId: "github",
        description: "IssueやPull Requestによる開発管理",
      },
      {
        technologyId: "github-actions",
        description: "Lintやビルドチェックの自動化",
      },
    ],

    challenges: [
      "再利用可能なコンポーネントの設計",
      "データとUIの分離",
      "デザイントークンによるデザインの統一",
    ],

    results: [
      "要件定義から実装までの開発プロセスを経験した",
      "GitHubを活用した開発管理について学んだ",
    ],

    futureWorks: [
      "スマートフォンへの表示最適化",
      "制作物や活動記録の継続的な追加",
    ],

    links: [
      {
        label: "GitHubリポジトリ",
        url: "https://github.com/Koizumiayano/Koizumiayano.github.io",
        type: "github",
      },
    ],
  },
];

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id);
}