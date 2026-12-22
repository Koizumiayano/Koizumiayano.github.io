export type Profile = {
  // 基本情報
  name: string;
  affiliation: string;
  birthday: string;
  hometown: string;
  message: string;

  // メインビジュアル
  tagline: string;
  image: string;
  imageAlt: string;

  // 連絡先
  x: string;
  github: string;
  email: string;
};