
# データ設計書

## 1. 目的

本サイトに掲載するプロフィール、経歴、開発実績、研究活動、活動記録などの情報を構造化して管理する。

コンテンツデータとUIコンポーネントを分離することで、新しい情報を追加する際に既存のUIを変更する必要がない設計とする。

## 2. データ管理方針

- 初期段階ではバックエンドおよびデータベースを使用しない。
- TypeScriptのデータファイルでコンテンツを管理する。
- TypeScriptの型定義によってデータの整合性を確保する。
- トップページ、一覧ページ、詳細ページで同一のデータを利用する。
- データの追加・更新のみで表示内容を変更できる構成とする。
- 各コンテンツに一意のIDを設定する。

## 3. データ管理ディレクトリ

    src/
    ├── data/
    │   ├── profile.ts
    │   ├── experiences.ts
    │   ├── projects.ts
    │   ├── research.ts
    │   ├── activities.ts
    │   └── technologies.ts
    │
    └── types/
        ├── common.ts
        ├── profile.ts
        ├── experience.ts
        ├── project.ts
        ├── research.ts
        ├── activity.ts
        └── technology.ts

## 4. データ一覧

| ファイル | 管理対象 |
| --- | --- |
| profile.ts | プロフィール情報 |
| experiences.ts | 経歴・インターン経験 |
| projects.ts | 開発実績 |
| research.ts | 研究活動 |
| activities.ts | 大学生活・活動記録 |
| technologies.ts | 使用技術の共通マスタ |

## 5. 共通データ設計

### 5.1 メディアデータ

| 項目名 | 型 | 必須 | 内容 |
| --- | --- | --- | --- |
| src | string | ○ | 画像または動画のパス |
| alt | string | ○ | メディアの説明 |
| kind | string | ○ | imageまたはvideo |

### 5.2 外部リンク

| 項目名 | 型 | 必須 | 内容 |
| --- | --- | --- | --- |
| label | string | ○ | リンクの表示名 |
| url | string | ○ | リンク先URL |

### 5.3 共通ルール

- IDは小文字の英数字とハイフンを使用する。
- 日付はYYYY-MM-DDまたはYYYY-MM形式で管理する。
- 公開後のIDは原則変更しない。
- 任意項目が存在しない場合は、該当する表示を省略する。
- 画像や動画は用途ごとのディレクトリに整理する。
- 画像パスはViteの公開ベースパスを考慮して表示する。

## 6. プロフィールデータ

### ファイル名

src/data/profile.ts

### データ項目

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| name | string | 氏名 |
| photo | Media | 本人の写真 |
| affiliation | string | 所属大学・学部 |
| tagline | string | キャッチコピー |
| introduction | string | 自己紹介 |
| interests | string[] | 興味のある分野 |
| goals | string（任意） | 今後の目標 |
| links | ExternalLink[] | GitHub・SNS・連絡先 |

## 7. 経歴データ

### ファイル名

src/data/experiences.ts

### データ項目

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| id | string | 経歴ID |
| title | string | 活動・経験名 |
| organization | string（任意） | 所属企業・団体 |
| startDate | string | 開始日 |
| endDate | string（任意） | 終了日 |
| description | string | 経験内容 |
| links | ExternalLink[]（任意） | 関連リンク |

終了日が指定されていない場合は、継続中の活動として管理する。

経歴は原則として時系列順に表示する。

## 8. 開発実績データ

### ファイル名

src/data/projects.ts

### データ項目

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| id | string | 制作物ID |
| title | string | 制作物名 |
| description | string | 概要 |
| thumbnail | Media | サムネイル |
| date | string | 制作時期 |
| technologies | TechnologyUse[] | 使用技術 |
| featured | boolean（任意） | トップページ掲載フラグ |
| background | string（任意） | 制作背景 |
| problem | string（任意） | 解決したい課題 |
| purpose | string（任意） | 制作目的 |
| features | string[]（任意） | 主な機能 |
| period | string（任意） | 開発期間 |
| team | string（任意） | 開発体制 |
| role | string（任意） | 自身の担当領域 |
| improvements | string[]（任意） | 実装上の工夫 |
| learnings | string[]（任意） | 得られた学び |
| outcomes | string[]（任意） | 開発成果 |
| awards | string[]（任意） | 受賞歴 |
| gallery | Media[]（任意） | 画像・動画 |
| links | ExternalLink[]（任意） | GitHub・デモなど |

## 9. 研究データ

### ファイル名

src/data/research.ts

### データ項目

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| id | string | 研究ID |
| title | string | 研究タイトル |
| description | string | 研究概要 |
| thumbnail | Media | サムネイル |
| date | string | 研究・発表時期 |
| technologies | TechnologyUse[] | 使用技術 |
| featured | boolean（任意） | トップページ掲載フラグ |
| background | string（任意） | 研究背景 |
| purpose | string（任意） | 研究目的 |
| question | string（任意） | 研究課題 |
| method | string（任意） | 提案手法 |
| architecture | string（任意） | システム構成 |
| experiment | string（任意） | 実験方法 |
| results | string（任意） | 研究結果 |
| discussion | string（任意） | 考察 |
| futureWork | string（任意） | 今後の課題 |
| gallery | Media[]（任意） | 図表・画像・動画 |
| links | ExternalLink[]（任意） | 発表資料・関連リンク |

研究結果と考察は区別して記載する。

未公開の研究成果や資料については公開範囲を確認する。

## 10. 活動記録データ

### ファイル名

src/data/activities.ts

### データ項目

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| id | string | 活動ID |
| title | string | 活動名 |
| category | ActivityCategory | 活動カテゴリ |
| date | string | 活動日 |
| thumbnail | Media | ギャラリー用画像 |
| description | string | 活動概要 |
| featured | boolean（任意） | トップページ掲載フラグ |
| background | string（任意） | 活動背景・目的 |
| content | string（任意） | 活動詳細 |
| learnings | string[]（任意） | 活動を通じた学び |
| outcomes | string[]（任意） | 成果・受賞歴 |
| gallery | Media[]（任意） | 活動写真 |
| links | ExternalLink[]（任意） | 関連リンク |
| relatedProjectIds | string[]（任意） | 関連する制作物ID |
| relatedResearchIds | string[]（任意） | 関連する研究ID |

### 活動カテゴリ

| 値 | 表示名 |
| --- | --- |
| hackathon | ハッカソン |
| internship | インターンシップ |
| research | 研究活動 |
| university | 学内活動 |
| community | 団体活動 |
| event | 勉強会・イベント |
| personal-development | 個人開発 |
| other | その他 |

## 11. 技術データ

### ファイル名

src/data/technologies.ts

### データ項目

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| id | string | 技術ID |
| name | string | 技術名 |
| category | string | 技術カテゴリ |
| icon | string（任意） | アイコン画像のパス |
| url | string（任意） | 公式サイトなどのURL |

### 技術カテゴリ

- language：プログラミング言語
- framework：フレームワーク
- library：ライブラリ
- tool：開発ツール
- platform：プラットフォーム
- other：その他

### 使用技術との関連付け

制作物や研究で使用した技術は、技術IDと利用目的によって管理する。

| 項目名 | 型 | 内容 |
| --- | --- | --- |
| technologyId | string | technologiesに登録されている技術ID |
| purpose | string（任意） | その技術を使用した目的 |

技術名やアイコンなどの情報はtechnologies.tsで一元管理し、各制作物に同じ情報を重複して記述しない。

## 12. データの関連性

- 制作物は複数の使用技術を持つことができる。
- 研究は複数の使用技術を持つことができる。
- 活動は複数の制作物や研究に関連付けることができる。
- 関連付けには各コンテンツのIDを使用する。

## 13. ページごとのデータ取得

### トップページ

- featuredがtrueの制作物・研究を抽出して表示する。
- 活動記録は掲載対象の中から最近の活動を表示する。
- 掲載件数はトップページ側で管理する。

### 一覧ページ

- 各コンテンツの全データを取得する。
- 日付順やカテゴリ別に整理する。
- フィルタリング機能を追加した場合は、表示条件に応じてデータを抽出する。

### 詳細ページ

- URLからコンテンツIDを取得する。
- IDに対応するデータを検索する。
- 該当するデータを詳細ページに表示する。
- IDに対応するデータが存在しない場合はNot Foundページを表示する。

## 14. 画像管理

    public/
    └── images/
        ├── profile/
        ├── projects/
        ├── research/
        ├── activities/
        └── technologies/

画像は用途ごとに分類して管理する。

ファイル名は英数字とハイフンを基本とする。

例：

    tab-tidy-thumbnail.webp
    music-lighting-system.webp
    hackathon-2026-12-19.webp

画像は必要に応じて圧縮・最適化する。

## 15. データ更新手順

1. 新しいコンテンツの掲載内容を整理する。
2. 使用する画像を該当ディレクトリに追加する。
3. dataディレクトリ内の対応するファイルにデータを追加する。
4. 必要に応じてtechnologies.tsに技術を追加する。
5. ID・関連IDに重複や参照漏れがないことを確認する。
6. トップページ、一覧ページ、詳細ページの表示を確認する。
7. Lint・ビルドチェックを実行する。
8. コミット・pushを行う。
9. Pull Requestを作成し、CI成功後にマージする。

## 16. データ管理上の注意事項

- 個人情報や認証情報をデータファイルに含めない。
- 掲載内容の正確性を確認する。
- 実績や研究成果の公開範囲に配慮する。
- 第三者の写真や制作物については必要な許諾を得る。
- 不要なデータの重複を避ける。
- データとUIコンポーネントを分離する。
