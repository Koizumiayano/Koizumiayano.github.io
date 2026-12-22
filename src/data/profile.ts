import type { Profile } from "../types/profile";

export const profile: Profile = {
  // 基本情報
  name: "小泉 綾乃/Koizumi Ayano",

  affiliation: "武蔵野大学 データサイエンス学部 2年",
  birthday: "5月1日",
  hometown: "茨城県東海村",
  message: "日進月歩",

  // メインビジュアル
  tagline: "なんか、書く！！！キャッチコピー",
  image: `${import.meta.env.BASE_URL}images/profile/portrait.jpg`,
  imageAlt: "小泉綾乃のプロフィール写真",


  x: "https://x.com/k_07010?s=11",
  github: "https://github.com/Koizumiayano",
  email: "s2522010@stu.musashino-u.ac.jp",
};