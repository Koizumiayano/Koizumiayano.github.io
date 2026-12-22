
# コンポーネント設計書

## 1. 設計目的

コンポーネントの責務を明確にし、再利用性、保守性、拡張性の高いUIを構築する。

トップページのスクロール型レイアウトと、各コンテンツの詳細ページを効率的に管理できる構成とする。

## 2. コンポーネント分類

| 分類 | 配置先 | 役割 |
| --- | --- | --- |
| UIコンポーネント | components/ui | 汎用的なUI部品 |
| 共通コンポーネント | components/common | サイト全体で使用するUI |
| レイアウト | layouts | ページ共通の画面構造 |
| セクション | sections | トップページ内の各表示領域 |
| 機能固有コンポーネント | features | 特定の機能に関連するUI |
| ページコンポーネント | pages | 各ページの構築 |

## 3. UIコンポーネント

| コンポーネント | 役割 |
| --- | --- |
| Button | 共通ボタン |
| Card | カードの基本構造 |
| Tag | 技術名やカテゴリの表示 |
| Badge | 状態や分類の表示 |
| MediaImage | 画像表示 |
| EmptyState | データが存在しない場合の表示 |

UIコンポーネントは、特定の制作物や研究などのデータに依存しない設計とする。

## 4. 共通コンポーネント

| コンポーネント | 役割 |
| --- | --- |
| Header | ヘッダー全体の表示 |
| Footer | フッター全体の表示 |
| Navigation | ページ・セクションへの移動 |
| SectionHeading | セクションの見出し |
| PageHeading | ページの見出し |
| BackLink | 一覧などへの戻るリンク |
| ViewAllLink | コンテンツ一覧へのリンク |

## 5. レイアウトコンポーネント

| コンポーネント | 役割 |
| --- | --- |
| RootLayout | 全ページ共通のヘッダー、メイン領域、フッターを構成する |
| DetailLayout | 詳細ページのタイトル、本文などの共通構造を提供する |

## 6. セクションコンポーネント

### セクション一覧

| コンポーネント | セクションID | 役割 |
| --- | --- | --- |
| HeroSection | home | 本人写真、氏名、キャッチコピー |
| AboutSection | about | 自己紹介 |
| ExperienceSection | experience | 経歴・活動経験 |
| ProjectsSection | projects | 主要な開発実績 |
| ResearchSection | research | 主要な研究活動 |
| ActivitySection | activity | 最近の活動記録 |
| ContactSection | contact | GitHub・連絡先 |

### セクションの設計方針

- 各セクションはトップページ内の一つの表示領域を担当する。
- 各セクションに一意のIDを設定する。
- セクションタイトルには共通のSectionHeadingを使用する。
- 制作物、研究、活動の一覧表示にはfeatures内のコンポーネントを使用する。
- トップページと一覧ページでカードの実装を重複させない。

## 7. 機能固有コンポーネント

### 開発実績

| コンポーネント | 役割 |
| --- | --- |
| ProjectCard | 制作物の概要と詳細ページへのリンク |
| ProjectGrid | 制作物のカード一覧 |
| ProjectFilter | 技術別などの絞り込み |
| ProjectDetail | 制作物の詳細情報 |

### 研究活動

| コンポーネント | 役割 |
| --- | --- |
| ResearchCard | 研究内容の概要 |
| ResearchGrid | 研究活動の一覧 |
| ResearchDetail | 研究内容の詳細情報 |

### 活動記録

| コンポーネント | 役割 |
| --- | --- |
| ActivityCard | 写真、活動名、日付、概要 |
| ActivityGallery | カードギャラリー形式の一覧 |
| ActivityFilter | カテゴリや年度による絞り込み |
| ActivityDetail | 活動内容の詳細情報 |

## 8. コンポーネント階層

    App
    └── RootLayout
        ├── Header
        │   └── Navigation
        ├── ルーターの表示領域
        │   ├── HomePage
        │   │   ├── HeroSection
        │   │   ├── AboutSection
        │   │   ├── ExperienceSection
        │   │   ├── ProjectsSection
        │   │   │   └── ProjectGrid
        │   │   │       └── ProjectCard
        │   │   ├── ResearchSection
        │   │   │   └── ResearchGrid
        │   │   │       └── ResearchCard
        │   │   ├── ActivitySection
        │   │   │   └── ActivityGallery
        │   │   │       └── ActivityCard
        │   │   └── ContactSection
        │   │
        │   ├── ProjectsPage
        │   │   └── ProjectGrid
        │   │       └── ProjectCard
        │   ├── ProjectDetailPage
        │   │   └── DetailLayout
        │   │       └── ProjectDetail
        │   ├── ResearchPage
        │   │   └── ResearchGrid
        │   ├── ResearchDetailPage
        │   │   └── DetailLayout
        │   │       └── ResearchDetail
        │   ├── ActivitiesPage
        │   │   └── ActivityGallery
        │   ├── ActivityDetailPage
        │   │   └── DetailLayout
        │   │       └── ActivityDetail
        │   └── NotFoundPage
        └── Footer

## 9. データ・Props設計方針

- コンポーネントは必要なデータをPropsで受け取る。
- 型定義にはTypeScriptを使用する。
- 一覧コンポーネントは表示対象のデータ配列を受け取る。
- カードコンポーネントは個別のデータを受け取る。
- ページやセクション側で、表示件数や表示するコンテンツを決定する。
- コンポーネント内に掲載内容を直接記述しない。

## 10. 再利用方針

トップページと一覧ページでは、同一のカードおよび一覧表示コンポーネントを使用する。

トップページでは主要なデータのみを渡し、一覧ページでは全件またはフィルタリングした結果を渡すことで、表示処理の重複を防止する。

## 11. 状態管理

- 基本的な状態管理にはReactのuseStateを使用する。
- フィルタリング条件は親コンポーネントで管理する。
- 共通化できる処理は必要に応じてカスタムフックに分離する。
- 初期段階では外部の状態管理ライブラリを導入しない。

## 12. 実装ルール

- コンポーネント名はPascalCaseとする。
- カスタムフック名はuseから始める。
- 1コンポーネント1責務を基本とする。
- 共通の色や余白、フォントは一元管理する。
- コンポーネントの過剰な分割を避ける。
- 新しいコンポーネントを作成する前に既存コンポーネントの再利用を検討する。
