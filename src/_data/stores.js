// ============================================================================
//  店舗データ  stores.js
// ----------------------------------------------------------------------------
//  このファイルだけを編集すれば、店舗ページが自動で作られます。
//  HTML の知識は不要です。" " で囲まれた部分の文字だけを書き換えてください。
//
//  【編集するときの3つの約束】
//   1. " " （ダブルクォート）は消さない。中の文字だけを書き換える
//   2. 行の最後の , （カンマ）は消さない
//   3. 日本語の " " ではなく、半角の " " を使う（"" ←これ）
//
//  保存 → GitHub にコミットすると、数分で自動的にサイトに反映されます。
// ============================================================================
//
//  ■ 社内名称 → ページの対応表
//
//    このリポジトリ／サイトは burger.halal-food-wagyu.com です。
//    社内名称は自由記入です。社内で呼んでいる名前をそのまま入れてください。
//    （このリポジトリでは、同じ地名でフロア違いの別店舗があるため
//      たまたま全店フロア付きになっています。付けるかどうかは店舗ごとに自由です）
//
//      浅草商店街1F   →  /tokyo/asakusa-shotengai/
//      新大久保1F     →  /tokyo/shin-okubo/
//      東銀座1F       →  /tokyo/higashi-ginza/
//      お初天神1F     →  /osaka/ohatsu-tenjin/
//      黒門市場       →  /osaka/kuromon-market/
//      京都駅前1F     →  /kyoto/kyoto-station/
//      京都河原町2F   →  /kyoto/kyoto-kawaramachi/
//      清水坂1F       →  /kyoto/kiyomizuzaka/
//      先斗町2F       →  /kyoto/pontocho/
//      嵐山2F         →  /kyoto/arashiyama/
//      錦市場1F       →  /kyoto/nishiki-market/
//      伏見稲荷1F     →  /kyoto/fushimi-inari/
//      五条坂1F       →  /kyoto/gojozaka/
//      五条坂4F       →  /kyoto/gojozaka-4f/
//      祇園四条       →  /kyoto/gion/
//      近鉄奈良       →  /nara/kintetsu-nara/
//      大淀南         →  /osaka/oyodominami/
//      明治神宮       →  /tokyo/meiji-jingu/
//      広島駅         →  /hiroshima/hiroshima-station/
//      道頓堀東通1F   →  /osaka/dotonbori-higashidori/
//      ロンドン       →  /london/soho/   ※明洞デザイン（store-myeongdong.njk）
//
//  ■ 新しい店舗を追加する手順
//
//   1. 下の【コピペ用テンプレート】を丸ごとコピー
//   2. このファイルの一番下、いちばん最後の "};" のすぐ上に貼り付け
//   3. 値を書き換えて保存
//
//  ■【コピペ用テンプレート】ここから ↓（// を外して使ってください）
//
//   // ─────────────────────────────────────────────
//   // ○○店   →  /tokyo/○○/
//   // ─────────────────────────────────────────────
//   {
//     // --- 社内名称（社内での呼び名。ページには出ません）---
//     internal_name: "渋谷",         // 社内で呼んでいる名前をそのまま入れてください（自由記入）
//                                   //   「渋谷のLPを直して」と言えば店舗を特定できるようにするためのものです
//                                   //   同じ地名で複数ある場合だけ "渋谷1F" のように区別が付く形にしてください
//
//     // --- 店名 ---
//     name: "ここに店名（Googleマップの登録名をそのままコピー。英語＋中国語つなげたままでOK）",
//     name_short: "ここに管理用の短い名前（例: Asakusa。ページには出ません）",
//
//     // --- URL（ページのアドレスになります）---
//     region: "tokyo",              // tokyo / kyoto / osaka など。URLの前半になります
//     slug: "shibuya",              // URLの後半。半角英数字とハイフンのみ
//                                   //   → 上の例なら /tokyo/shibuya/ になります
//
//     // --- ページ内の地名表示 ---
//     area_label: "SHIBUYA · TOKYO",      // ヒーロー画像の上に出る小さな文字
//     city: "Shibuya",                    // 「We're Waiting for You in ○○」の○○
//     hero_headline_place: "Tokyo's Shibuya",  // 大見出しの1行目
//
//     // --- 住所・最寄り駅 ---
//     address_jp: "〒150-0002 東京都渋谷区渋谷１丁目１−１",   // 日本語住所（管理用）
//     address_en: "1-1 Shibuya 1-chome, Shibuya-ku, Tokyo 150-0002, Japan",  // ページに出る住所
//     station_en: "Shibuya Station",      // 最寄り駅
//     station_note: "Shibuya, Shibuya-ku",// 町名・区名
//
//     // --- 営業時間 ---
//     hours: "11:00 — 23:00",             // 深夜1時までなら "11:00 — 25:00" と書きます
//     hours_note: "Open Daily",           // 補足（例: "Open Daily · until 1:00 AM"）
//     hours_special: "",                  // 特定曜日だけ違う場合のみ記入。無ければ ""
//
//     // --- 曜日ごとに時間が違う場合だけ書きます（同じなら書かなくてOK）---
//     hours_lines: [],                    // 例: 金土日だけ7時開店、月〜木は8時開店のとき
//                                         //   hours_lines: [
//                                         //     { days: "Fri – Sun", time: "7:00 — 25:00" },
//                                         //     { days: "Mon – Thu", time: "8:00 — 25:00" },
//                                         //   ],
//                                         //   ※ 書くと HOURS 欄が曜日ごとの2行表示になります
//                                         //   ※ 空 [] のままなら、上の hours がそのまま1行で出ます
//
//     // --- モーニング（朝食・ブランチ）---
//     morning: false,                     // モーニングがある店だけ true に変える
//     morning_hours: "",                  // 例: "8:00 — 13:00"
//     morning_note: "",                   // 例: "L.O. 12:30"
//     morning_lines: [],                  // モーニングも曜日で時間が違う場合だけ書きます
//                                         //   morning_lines: [
//                                         //     { days: "Fri – Sun", time: "7:00 — 13:00" },
//                                         //     { days: "Mon – Thu", time: "8:00 — 13:00" },
//                                         //   ],
//                                         //   ※ 空 [] のままなら morning_hours が1行で出ます
//
//     // --- 電話番号 ---
//     tel_display: "03-1234-5678",        // 画面に表示される番号（ハイフンあり）
//     tel_raw: "81312345678",             // タップ発信用。先頭の0を取り、頭に81を付ける
//                                         //   03-1234-5678 → 81312345678
//
//     // --- リンク ---
//     reserve_system: "tablecheck",       // 予約導線の種類。このLPは全店 "tablecheck" のままでOK
//     tablecheck_url: "",                 // TableCheckの予約URL。無ければ "" （電話予約ボタンになります）
//     maps_link: "",                      // Googleマップの共有URL（https://maps.app.goo.gl/... ）
//     maps_embed: "",                     // Googleマップ「地図を埋め込む」で出る <iframe src="..."> の
//                                         //   " " の中身のURLだけを貼る。iframeタグごとは貼らない
//     instagram_url: "",                  // 店舗アカウント。空なら公式アカウントが使われます
//
//     // --- Googleレビュー ---
//     google_rating: "",                  // 例: "4.8"。空にするとレビュー欄ごと非表示になります
//     google_count: "",                   // 例: "1,046"
//     google_rating_img: "assets/google_rating.jpg",  // レビュー画面のスクショ画像
//
//     // --- ヒーロー写真 ---
//     hero_photos: [],                    // 空なら黒背景。入れる場合は下のように書きます
//                                         //   hero_photos: [
//                                         //     "assets/hero_shibuya_1.jpg",
//                                         //     "assets/hero_shibuya_2.jpg",
//                                         //   ],
//   },
//
//  ■【コピペ用テンプレート】ここまで ↑
//
//  ■ 画像の置き場所
//    画像はこのフォルダではなく、リポジトリ直下の assets/ に入れてください。
//    ファイル名は半角英数字とハイフンのみ（日本語・スペースは使えません）。
//
// ============================================================================

// 全店舗の共通設定。各店舗で値を書けば、そちらが優先されます。
const defaults = {
  instagram_official: "https://www.instagram.com/5w_tokyo_official/",  // Instagram未設定店のリンク先
  google_rating: "",
  google_count: "",
  google_rating_img: "assets/google_rating.jpg",
  tripadvisor_img: "assets/tripadvisor.jpg",
  morning: false,
  morning_hours: "",
  morning_note: "",
  hours_lines: [],     // 曜日ごとに営業時間が違う店だけ、店舗側で上書きします
  morning_lines: [],   // 曜日ごとにモーニング時間が違う店だけ、店舗側で上書きします
};

const domain = "https://burger.halal-food-wagyu.com";

// ============================================================================
//  店舗一覧（ここから下に店舗を追加していきます）
// ============================================================================
const stores = [
  // ─────────────────────────────────────────────
  // 浅草商店街店   →  /tokyo/asakusa-shotengai/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "浅草商店街1F",

    // --- 店名 ---
    name: "Wagyu Steak Hamburger (Halal Vegan Gluten Free) Asakusa Restaurant 浅草 和牛 餐厅",
    name_short: "Asakusa Shotengai",

    // --- URL（ページのアドレスになります） ---
    region: "tokyo",
    slug: "asakusa-shotengai",

    // --- ページ内の地名表示 ---
    area_label: "ASAKUSA · TOKYO",
    city: "Asakusa",
    hero_headline_place: "Tokyo's Asakusa",

    // --- 住所・最寄り駅 ---
    address_jp: "〒111-0032 東京都台東区浅草２丁目２６−４",
    address_en: "26-4 Asakusa 2-chome, Taito-ku, Tokyo 111-0032, Japan",
    station_en: "Asakusa Station",
    station_note: "Asakusa, Taito-ku",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "03-3844-8764",
    tel_raw: "81338448764",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/fXbRutAYbfwRURvb8",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3041.1465698468437!2d139.7915157!3d35.7166131!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188f7f6725d0bf%3A0x39af2212744db3fa!2zV2FneXUgU3RlYWsgSGFtYnVyZ2VyIChIYWxhbCBWZWdhbiBHbHV0ZW4gRnJlZSkgQXNha3VzYSBSZXN0YXVyYW50IOa1heiNiSDlkozniZsg6aSQ5Y6F!5e0!3m2!1sja!2sjp!4v1778839909309!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/asakusa_5w_tokyo?igsh=MWtucGx3eHZ0b2h0aQ==",

    // --- Googleレビュー ---
    google_rating: "4.8",
    google_count: "3,461",
    google_rating_img: "assets/asakusa_review.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [
      "assets/hero_asakusa-shotengai_1.jpg",
      "assets/hero_asakusa-shotengai_2.jpg",
      "assets/hero_asakusa-shotengai_3.jpg",
    ],
  },

  // ─────────────────────────────────────────────
  // 京都駅前店   →  /kyoto/kyoto-station/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "京都駅前1F",

    // --- 店名 ---
    name: "Wagyu Steak Hamburger (Halal Vegan Gluten Free) Kyoto Station Restaurant 京都 和牛 牛排",
    name_short: "Kyoto Ekimae",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "kyoto-station",

    // --- ページ内の地名表示 ---
    area_label: "KYOTO STATION · KYOTO",
    city: "Kyoto",
    hero_headline_place: "Kyoto Station",

    // --- 住所・最寄り駅 ---
    address_jp: "〒601-8017 京都府京都市南区東九条北烏丸町３−３１",
    address_en: "3-31 Higashikujo Kitakarasuma-cho, Minami-ku, Kyoto-shi, Kyoto 601-8017, Japan",
    station_en: "JR Kyoto Station",
    station_note: "Higashikujo, Minami-ku",

    // --- 営業時間 ---
    hours: "8:00 — 25:00",
    hours_note: "Open Daily · until 1:00 AM · Morning & Brunch 8:00 — 13:00",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: true,
    morning_hours: "8:00 — 13:00",
    morning_note: "L.O. 12:30",

    // --- 電話番号 ---
    tel_display: "080-2983-0026",
    tel_raw: "818029830026",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/FWXEbcpzn2UBsP5R9",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d191.80962803300258!2d135.758567!3d34.9813969!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60010914c6123c99%3A0xce2cb01951e322a2!2zV2FneXUgU3RlYWsgSGFtYnVyZ2VyIChIYWxhbCBWZWdhbiBHbHV0ZW4gRnJlZSkgS3lvdG8gU3RhdGlvbiBSZXN0YXVyYW50IOS6rOmDvSDlkozniZsg54mb5o6S!5e0!3m2!1sja!2sjp!4v1778840662153!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/kyoto_beeftei?igsh=MWh0cXF3ajY3ZGZmNw==",

    // --- Googleレビュー ---
    google_rating: "4.6",
    google_count: "1,563",
    google_rating_img: "assets/kyotostation_review.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [
      "assets/hero_kyoto-station_1.jpg",
      "assets/hero_kyoto-station_2.jpg",
    ],
  },

  // ─────────────────────────────────────────────
  // 京都河原町店   →  /kyoto/kyoto-kawaramachi/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "京都河原町2F",

    // --- 店名 ---
    name: "Kyoto Restaurant Wagyu Steak Hamburger (Halal Vegan Gluten Free) Kawaramachi 京都 和牛 牛排",
    name_short: "Kyoto Kawaramachi",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "kyoto-kawaramachi",

    // --- ページ内の地名表示 ---
    area_label: "KAWARAMACHI · KYOTO",
    city: "Kyoto",
    hero_headline_place: "Kyoto Kawaramachi",

    // --- 住所・最寄り駅 ---
    address_jp: "〒604-8034 京都府京都市中京区松ケ枝町４５６ ２F",
    address_en: "2F, 456 Matsugaecho, Nakagyo-ku, Kyoto-shi, Kyoto 604-8034, Japan",
    station_en: "Kyoto Kawaramachi",
    station_note: "Matsugaecho, Nakagyo-ku",

    // --- 営業時間 ---
    hours: "11:00 — 25:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "090-7262-6058",
    tel_raw: "819072626058",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/nANKvRW8xDvM6DC2A",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3067.972209755835!2d135.7679637!3d35.007585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x600109eb0b6e9e0d%3A0x396abcf92231069c!2zS3lvdG8gUmVzdGF1cmFudCBXYWd5dSBTdGVhayBIYW1idXJnZXIgKEhhbGFsIFZlZ2FuIEdsdXRlbiBGcmVlKSBLYXdhcmFtYWNoaSDkuqzpg70g5ZKM54mbIOeJm-aOkg!5e0!3m2!1sja!2sjp!4v1778840775753!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/kyoto_beeftei?igsh=MWh0cXF3ajY3ZGZmNw==",

    // --- Googleレビュー ---
    google_rating: "4.7",
    google_count: "2,206",
    google_rating_img: "assets/kawaramachi_review.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [
      "assets/hero_kyoto-kawaramachi_1.jpg",
      "assets/hero_kyoto-kawaramachi_2.jpg",
    ],
  },

  // ─────────────────────────────────────────────
  // お初天神店   →  /osaka/ohatsu-tenjin/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "お初天神1F",

    // --- 店名 ---
    name: "Wagyu Steak & Hamburger (Halal Gluten Free) Osaka Station Restaurant",
    name_short: "Ohatsu Tenjin",

    // --- URL（ページのアドレスになります） ---
    region: "osaka",
    slug: "ohatsu-tenjin",

    // --- ページ内の地名表示 ---
    area_label: "OHATSU TENJIN · OSAKA",
    city: "Osaka",
    hero_headline_place: "Osaka Ohatsu Tenjin",

    // --- 住所・最寄り駅 ---
    address_jp: "〒530-0057 大阪府大阪市北区曾根崎２丁目１４−５ エムケー曽根崎ビル 1F",
    address_en: "1F, MK Sonezaki Building, 2-14-5 Sonezaki, Kita-ku, Osaka-shi, Osaka 530-0057, Japan",
    station_en: "Osaka Station",
    station_note: "Sonezaki, Kita-ku",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "Open Daily · until 1:00 AM",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "090-2411-0668",
    tel_raw: "819024110668",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/ycVUMzupbrTkH5K49",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d208.43404903499732!2d135.50131916090282!3d34.70092857295818!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000e737d3d79fad%3A0x34aa836911c15bd3!2sWagyu%20Steak%20%26%20Hamburger%20(Halal%20Gluten%20Free)%20Osaka%20Station%20Restaurant!5e0!3m2!1sja!2sjp!4v1778840872907!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "4.8",
    google_count: "1,046",
    google_rating_img: "assets/ohatsutenjin_review.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [
      "assets/hero_ohatsu-tenjin_1.jpg",
      "assets/hero_ohatsu-tenjin_2.jpg",
      "assets/hero_ohatsu-tenjin_3.jpg",
    ],
  },

  // ─────────────────────────────────────────────
  // 新大久保店   →  /tokyo/shin-okubo/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "新大久保1F",

    // --- 店名 ---
    name: "Wagyu Steak & Hamburger Pizza (Halal Vegan Gluten Free) Kabuki Shin Okubo Restaurant 新宿 和牛 拉面 餐厅",
    name_short: "Shin-Okubo",

    // --- URL（ページのアドレスになります） ---
    region: "tokyo",
    slug: "shin-okubo",

    // --- ページ内の地名表示 ---
    area_label: "SHIN-OKUBO · TOKYO",
    city: "Tokyo",
    hero_headline_place: "Tokyo Shin-Okubo",

    // --- 住所・最寄り駅 ---
    address_jp: "〒169-0073 東京都新宿区百人町１丁目１−２８ 1F",
    address_en: "1F, 1-28 Hyakunincho 1-chome, Shinjuku-ku, Tokyo 169-0073, Japan",
    station_en: "Shin-Okubo",
    station_note: "Hyakunincho, Shinjuku-ku",

    // --- 営業時間 ---
    hours: "11:00 — 25:00",
    hours_note: "Open Daily · until 1:00 AM",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "090-2265-7102",
    tel_raw: "819022657102",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/ENuVfdJZuARJvQjn7",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d760.4621575436136!2d139.7020532!3d35.698213!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188d0a84c996ff%3A0xa473959440d7db81!2zV2FneXUgU3RlYWsgJiBIYW1idXJnZXIgUGl6emEgKEhhbGFsIFZlZ2FuIEdsdXRlbiBGcmVlKSBLYWJ1a2kgU2hpbiBPa3VibyBSZXN0YXVyYW50IOaWsOWuvyDlkozniZsg5ouJ6Z2iIOmkkOWOhQ!5e0!3m2!1sja!2sjp!4v1778840962512!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/shinjuku_5w_tokyo?igsh=MW01OGZ5YXhvaWNsZw==",

    // --- Googleレビュー ---
    google_rating: "4.9",
    google_count: "1,112",
    google_rating_img: "assets/shinokubo_review.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [
      "assets/hero_shin-okubo_1.jpg",
      "assets/hero_shin-okubo_2.jpg",
    ],
  },

  // ─────────────────────────────────────────────
  // 清水坂店   →  /kyoto/kiyomizuzaka/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "清水坂1F",

    // --- 店名 ---
    name: "Wagyu & Vegan Hamburger (Halal Gluten Free) 和牛汉堡 Kiyomizu Temple Restaurant",
    name_short: "Kiyomizuzaka",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "kiyomizuzaka",

    // --- ページ内の地名表示 ---
    area_label: "KIYOMIZU TEMPLE · KYOTO",
    city: "Kyoto",
    hero_headline_place: "Kyoto Kiyomizu",

    // --- 住所・最寄り駅 ---
    address_jp: "〒605-0862 京都府京都市東山区清水４丁目１４５−１ １F",
    address_en: "1F, 145-1 Kiyomizu 4-chome, Higashiyama-ku, Kyoto-shi, Kyoto 605-0862, Japan",
    station_en: "Kiyomizu Temple",
    station_note: "Kiyomizu, Higashiyama-ku",

    // --- 営業時間 ---
    hours: "10:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "070-3524-6548",
    tel_raw: "817035246548",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/wjXaMLqBmmHEDqQH8",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d191.7720639052673!2d135.7774029!3d34.9974298!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6001096c31b78bf7%3A0xa3d8830499cb8d38!2sWagyu%20%26%20Vegan%20Hamburger%20(Halal%20Gluten%20Free)%20%E5%92%8C%E7%89%9B%E6%B1%89%E5%A0%A1%20Kiyomizu%20Temple%20Restaurant!5e0!3m2!1sja!2sjp!4v1778841131814!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/kiyomizutemple_wagyu?igsh=dDNzZHFlYzZlZ3Zy",

    // --- Googleレビュー ---
    google_rating: "4.5",
    google_count: "638",
    google_rating_img: "assets/kiyomizu_review.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [
      "assets/hero_kiyomizuzaka_1.jpg",
      "assets/hero_kiyomizuzaka_2.jpg",
    ],
  },

  // ─────────────────────────────────────────────
  // 先斗町店   →  /kyoto/pontocho/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "先斗町2F",

    // --- 店名 ---
    name: "Wagyu Hamburger Steak Halal Vegan Kawaramachi Restaurant 京都美食",
    name_short: "Pontocho",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "pontocho",

    // --- ページ内の地名表示 ---
    area_label: "PONTOCHO · KYOTO",
    city: "Kyoto",
    hero_headline_place: "Kyoto Pontocho",

    // --- 住所・最寄り駅 ---
    address_jp: "〒604-8016 京都府京都市中京区下樵木町１９１−９ ２F",
    address_en: "2F, 191-9 Shimokorikicho, Nakagyo-ku, Kyoto-shi, Kyoto 604-8016, Japan",
    station_en: "Pontocho",
    station_note: "Shimokorikicho, Nakagyo-ku",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "080-6295-0185",
    tel_raw: "818062950185",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/AUdW6VdgHGQYwJAf7",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3068.002921492206!2d135.7709998!3d35.00676610000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x600109f8ec8e546d%3A0xb4bace007b0c3c15!2zV2FneXUgSGFsYWwgSGFtYnVyZ2VyICYgU3RlYWsgUG9udG8gUmVzdGF1cmFudCDkuqzpg70g5YWI5paX55S6IOWSjOeJmyDppJDljoU!5e0!3m2!1sja!2sjp!4v1778841232824!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "4.8",
    google_count: "1,080",
    google_rating_img: "assets/pontocho_review.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [
      "assets/hero_pontocho_1.jpg",
      "assets/hero_pontocho_2.jpg",
    ],
  },

  // ─────────────────────────────────────────────
  // 嵐山店   →  /kyoto/arashiyama/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "嵐山2F",

    // --- 店名 ---
    name: "Wagyu Steak & Hamburger (Halal Vegan Gluten free) Arashiyama 和牛牛排 汉堡 岚山",
    name_short: "Arashiyama",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "arashiyama",

    // --- ページ内の地名表示 ---
    area_label: "ARASHIYAMA · KYOTO",
    city: "Kyoto",
    hero_headline_place: "Kyoto Arashiyama",

    // --- 住所・最寄り駅 ---
    address_jp: "〒616-8384 京都府京都市右京区嵯峨天龍寺造路町３７−３ 嵐山まつもとビル 2階",
    address_en: "2F, Arashiyama Matsumoto Building, 37-3 Saga Tenryuji Tsukurimichi-cho, Ukyo-ku, Kyoto-shi, Kyoto 616-8384, Japan",
    station_en: "Arashiyama",
    station_note: "Saga, Ukyo-ku",

    // --- 営業時間 ---
    hours: "9:00 — 19:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "090-1180-7623",
    tel_raw: "819011807623",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/a631nd44vdsBEFZu6",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d244.65173791376475!2d135.6776938!3d35.0143079!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6001a99212dffc35%3A0xf645c30a9a0b98e8!2zV2FneXUgU3RlYWsgJiBIYW1idXJnZXIgKEhhbGFsIFZlZ2FuIEdsdXRlbiBmcmVlKSBBcmFzaGl5YW1hIOWSjOeJm-eJm-aOkiDmsYnloKEg5bKa5bGx!5e0!3m2!1sja!2sjp!4v1782899640237!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 錦市場店   →  /kyoto/nishiki-market/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "錦市場1F",

    // --- 店名 ---
    name: "Wagyu Hamburger Halal Kobe Beef Vegan Food Nishiki Market Restaurant 锦市场和牛餐厅",
    name_short: "Nishiki Market",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "nishiki-market",

    // --- ページ内の地名表示 ---
    area_label: "NISHIKI MARKET · KYOTO",
    city: "Kyoto",
    hero_headline_place: "Kyoto Nishiki Market",

    // --- 住所・最寄り駅 ---
    address_jp: "〒604-8057 京都府京都市中京区梅屋町５０１ １ F",
    address_en: "1F, 501 Umeyacho, Nakagyo-ku, Kyoto-shi, Kyoto 604-8057, Japan",
    station_en: "Nishiki Market",
    station_note: "Umeyacho, Nakagyo-ku",

    // --- 営業時間 ---
    hours: "10:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "080-1477-1038",
    tel_raw: "818014771038",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/pBA2XjY1NKAEfoEo6",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423.0350056540081!2d135.7651216168885!3d35.005047035111254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x600109937ec645bf%3A0x41ce30c34337b619!2zV2FneXUgSGFtYnVyZ2VyIEhhbGFsIEtvYmUgQmVlZiBWZWdhbiBGb29kIE5pc2hpa2kgTWFya2V0IFJlc3RhdXJhbnQg6ZSm5biC5Zy65ZKM54mb6aSQ5Y6F!5e0!3m2!1sja!2sjp!4v1788510058869!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 東銀座店   →  /tokyo/higashi-ginza/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "東銀座1F",

    // --- 店名 ---
    name: "Japanese Food Wagyu Beef (Halal) Ramen Hamburger Ginza Restaurant 5W-Tokyo (东京和牛拉麺)",
    name_short: "Ginza",

    // --- URL（ページのアドレスになります） ---
    region: "tokyo",
    slug: "higashi-ginza",

    // --- ページ内の地名表示 ---
    area_label: "GINZA · TOKYO",
    city: "Ginza",
    hero_headline_place: "Tokyo's Ginza",

    // --- 住所・最寄り駅 ---
    address_jp: "〒104-0061 東京都中央区銀座３丁目１２−１６",
    address_en: "12-16 Ginza 3-chome, Chuo-ku, Tokyo 104-0061, Japan",
    station_en: "Higashi-Ginza Station",
    station_note: "Ginza, Chuo-ku",

    // --- 営業時間 ---
    hours: "8:00 — 25:00",
    hours_note: "Open Daily · until 1:00 AM · Morning & Brunch until 13:00",
    hours_special: "",

    // --- 曜日ごとの営業時間 ---
    hours_lines: [],

    // --- モーニング（朝食・ブランチ） ---
    morning: true,
    morning_hours: "8:00 — 13:00",
    morning_note: "L.O. 12:30",

    // --- 曜日ごとのモーニング時間 ---
    morning_lines: [],

    // --- 電話番号 ---
    tel_display: "03-6278-7139",
    tel_raw: "81362787139",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/5kbrAvzrYVzqDRR88",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1620.6251859301601!2d139.76779941143224!3d35.67083662872174!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b8a1b1f7ca7%3A0x8d81bba28006abf!2zSmFwYW5lc2UgRm9vZCBXYWd5dSBCZWVmIChIYWxhbCkgUmFtZW4gSGFtYnVyZ2VyIEdpbnphIFJlc3RhdXJhbnQgNVctVG9reW8gKOS4nOS6rOWSjOeJm-aLiem6uik!5e0!3m2!1sja!2sjp!4v1788768792606!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 伏見稲荷店   →  /kyoto/fushimi-inari/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "伏見稲荷1F",

    // --- 店名 ---
    name: "Wagyu Steak Hamburger Halal Kobe Beef Vegan Fushimi Inari Restaurant 和牛伏见稻荷餐厅",
    name_short: "Fushimi-inari",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "fushimi-inari",

    // --- ページ内の地名表示 ---
    area_label: "FUSHIMI · KYOTO",
    city: "Fushimi",
    hero_headline_place: "Kyoto's Fushimi",

    // --- 住所・最寄り駅 ---
    address_jp: "〒612-0806 京都府京都市伏見区深草開土町２０ 1F",
    address_en: "1F, 20 Fukakusa Kaidocho, Fushimi-ku, Kyoto 612-0806, Japan",
    station_en: "Inari Station,Fushimi-Inari Station",
    station_note: "Kaidocho, Fushimi-ku",

    // --- 営業時間 ---
    hours: "8:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "080-2147-5290",
    tel_raw: "818021475290",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/Gj7z8tkkfi2DeaHD9",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4295.522449971176!2d135.773778!3d34.9682511!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60010f2f82a16acb%3A0xf7a862de393a5393!2zV2FneXUgU3RlYWsgSGFtYnVyZ2VyIEhhbGFsIEtvYmUgQmVlZiBWZWdhbiBGdXNoaW1pIEluYXJpIFJlc3RhdXJhbnQg5ZKM54mb5LyP6KeB56i76I236aSQ5Y6F!5e0!3m2!1sja!2sjp!4v1788507911643!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 黒門市場店   →  /osaka/kuromon-market/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "黒門市場",

    // --- 店名 ---
    name: "Kobe Beef Wagyu Halal Steak Hamburger Vegan Kuromon Market Restaurant 神户牛肉餐厅",
    name_short: "Kuromon Market",

    // --- URL（ページのアドレスになります） ---
    region: "osaka",
    slug: "kuromon-market",

    // --- ページ内の地名表示 ---
    area_label: "KUROMON MARKET · OSAKA",
    city: "Osaka",
    hero_headline_place: "Osaka Kuromon Market",

    // --- 住所・最寄り駅 ---
    address_jp: "〒542-0073 大阪府大阪市中央区日本橋１丁目１７−９",
    address_en: "17-9 Nipponbashi 1-chome, Chuo-ku, Osaka-shi, Osaka 542-0073, Japan",
    station_en: "Nippombashi Station",
    station_note: "Nipponbashi, Chuo-ku",

    // --- 営業時間 ---
    hours: "10:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "080-2226-6495",
    tel_raw: "818022266495",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/RH7DC96Y8ZrMbsfa9",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d410.1925327116332!2d135.5064025434511!3d34.66631173029866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000e7193b5269b5%3A0xde029b0881fc94d4!2zS29iZSBCZWVmIFdhZ3l1IEhhbGFsIFN0ZWFrIEhhbWJ1cmdlciBWZWdhbiBLdXJvbW9uIE1hcmtldCBSZXN0YXVyYW50IOelnuaIt-eJm-iCiemkkOWOhQ!5e0!3m2!1sja!2sjp!4v1788510298712!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 五条坂1F店   →  /kyoto/gojozaka/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "五条坂1F",

    // --- 店名 ---
    name: "Wagyu Hamburger Kobe Beef Gojozaka Halal Vegan Gluten Free Restaurant 京都美食",
    name_short: "Gojozaka",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "gojozaka",

    // --- ページ内の地名表示 ---
    area_label: "GOJOZAKA · KYOTO",
    city: "Kyoto",
    hero_headline_place: "Kyoto Gojozaka",

    // --- 住所・最寄り駅 ---
    address_jp: "〒605-0864 京都府京都市東山区遊行前町５５９−１ 1F",
    address_en: "559-1 Yugyomaecho, Higashiyama-ku, Kyoto-shi, Kyoto 605-0864, Japan",
    station_en: "Kiyomizu-Gojo Station",
    station_note: "Yugyomaecho, Higashiyama-ku",

    // --- 営業時間 ---
    hours: "9:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "090-8994-4593",
    tel_raw: "819089944593",

    // --- リンク ---
    reserve_system: "tablecheck",       // "tablecheck"（外部予約サイト）/ "form"（自社フォーム）。このLPは全店 tablecheck
    tablecheck_url: "",                 // 未開設。空のままだと自動で「電話予約」ボタンになります
    maps_link: "https://maps.app.goo.gl/EFBNfkuAxWFrKpPH7",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1183.8839443991349!2d135.77619444903846!3d34.994574191158975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x600109127a619cc9%3A0xad3311dfc3d9c703!2sWagyu%20Hamburger!5e0!3m2!1sja!2sjp!4v1790660684693!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 五条坂4F店   →  /kyoto/gojozaka-4f/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "五条坂4F",

    // --- 店名 ---
    name: "Hamburger Wagyu Halal Kobe Beef Kyoto Restaurant",
    name_short: "Gojozaka 4F",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "gojozaka-4f",

    // --- ページ内の地名表示 ---
    area_label: "GOJOZAKA · KYOTO",
    city: "Kyoto",
    hero_headline_place: "Kyoto Gojozaka",

    // --- 住所・最寄り駅 ---
    address_jp: "〒605-0864 京都府京都市東山区遊行前町５５９−３ ４F",
    address_en: "4F, 559-3 Yugyomaecho, Higashiyama-ku, Kyoto-shi, Kyoto 605-0864, Japan",
    station_en: "Kiyomizu-Gojo Station",
    station_note: "Yugyomaecho, Higashiyama-ku",

    // --- 営業時間 ---
    hours: "9:00 — 23:00",              // 五条坂1F（GOTS五条坂バーガー・ラーメン）に合わせた
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "090-4650-5368",
    tel_raw: "819046505368",

    // --- リンク ---
    reserve_system: "tablecheck",
    tablecheck_url: "",                 // 未開設。空のままなので「電話で予約」ボタンになります
    maps_link: "",                      // GB開設後にGoogleマップの共有URLを入れる
    maps_embed: "",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 道玄坂1F店   →  /tokyo/dogenzaka/
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "道玄坂1F",

    // --- 店名 ---
    name: "Wagyu Steak & Hamburger (Halal Vegan Gluten free) Shibuya Restaurant 涩谷 和牛 餐厅",
    name_short: "Dogenzaka",

    // --- URL（ページのアドレスになります） ---
    region: "tokyo",
    slug: "dogenzaka",

    // --- ページ内の地名表示 ---
    area_label: "DOGENZAKA · TOKYO",
    city: "Tokyo",
    hero_headline_place: "Shibuya Dogenzaka",

    // --- 住所・最寄り駅 ---
    address_jp: "〒150-0043 東京都渋谷区道玄坂２丁目２５−１２ 通 ホテルインディゴ東京渋谷 1F",
    address_en: "1F, Hotel Indigo Tokyo Shibuya, 2-25-12 Dogenzaka, Shibuya-ku, Tokyo 150-0043, Japan",
    station_en: "Shibuya Station",
    station_note: "Dogenzaka, Shibuya-ku",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "090-9750-8252",
    tel_raw: "819097508252",

    // --- リンク ---
    reserve_system: "tablecheck",
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/G3MeGY4BVboUxVYMA",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1620.849976870516!2d139.69644088096413!3d35.65976343120024!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188d88255f46d9%3A0x178977c5bb48b891!2zV2FneXUgU3RlYWsgJiBIYW1idXJnZXIgKEhhbGFsIFZlZ2FuIEdsdXRlbiBmcmVlKSBTaGlidXlhIFJlc3RhdXJhbnQg5rap6LC3IOWSjOeJmyDppJDljoU!5e0!3m2!1sja!2sjp!4v1789362487782!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 祇園四条店   →  /kyoto/gion/
  //   旧 omakase 祇園店（sushi）の業態変更。住所・電話・地図は omakase 時代と同じ
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "祇園四条",

    // --- 店名 ---
    name: "Wagyu Hamburger Kobe Beef Halal Vegan Gion Restaurant 京都美食",
    name_short: "Gion",

    // --- URL（ページのアドレスになります） ---
    region: "kyoto",
    slug: "gion",

    // --- ページ内の地名表示 ---
    area_label: "GION · KYOTO",
    city: "Kyoto",
    hero_headline_place: "Kyoto Gion",

    // --- 住所・最寄り駅 ---
    address_jp: "〒605-0078 京都府京都市東山区富永町１３５",
    address_en: "135 Tominaga-cho, Higashiyama-ku, Kyoto-shi, Kyoto 605-0078, Japan",
    station_en: "Gion-Shijo Station",
    station_note: "Tominaga-cho, Higashiyama-ku",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "070-3527-8163",
    tel_raw: "817035278163",

    // --- リンク ---
    reserve_system: "tablecheck",
    tablecheck_url: "",  // omakase 祇園店と共用（2026-09 リダイレクト後URLを確認済み）
    maps_link: "https://maps.app.goo.gl/TbMo3qDpCAJdZxQ28",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1633.39!2d135.7737978!3d35.0043878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x600109a786ed6fa1%3A0xab65ce235f13f050!2sWagyu%20Hamburger%20Kobe%20Beef%20Halal%20Vegan%20Gion%20Restaurant%20%E4%BA%AC%E9%83%BD%E7%BE%8E%E9%A3%9F!5e0!3m2!1sja!2sjp!4v1789603200000!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 近鉄奈良店   →  /nara/kintetsu-nara/
  //   2026-09-30 頃オープン予定。Googleビジネスプロフィール開設前のため
  //   maps_link / maps_embed / google_rating は空。開設後に追記してください。
  //   営業時間は暫定値（確定したら hours / hours_note を書き換え）。
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "近鉄奈良",

    // --- 店名 ---
    name: "Wagyu Steak Hamburger Halal Kobe Beef Vegan 奈良美食 Nara Park Restaurant",
    name_short: "Nara",

    // --- URL（ページのアドレスになります） ---
    region: "nara",
    slug: "kintetsu-nara",

    // --- ページ内の地名表示 ---
    area_label: "NARA PARK · NARA",
    city: "Nara",
    hero_headline_place: "Nara Park",

    // --- 住所・最寄り駅 ---
    address_jp: "〒630-8225 奈良県奈良市西御門町１１−１１ プライムビル 3F",
    address_en: "Prime Building 3F, 11-11 Nishimikado-cho, Nara-shi, Nara 630-8225, Japan",
    station_en: "Kintetsu Nara Station",
    station_note: "Nishimikado-cho, Nara-shi",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "090-5485-9656",
    tel_raw: "819054859656",

    // --- リンク ---
    reserve_system: "tablecheck",
    tablecheck_url: "",                 // 未開設。空のままなので「電話で予約」ボタンになります
    maps_link: "",                      // GB開設後に 共有→リンクをコピー の URL を貼る
    maps_embed: "",                     // GB開設後に 共有→地図を埋め込む の src の中身だけを貼る
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },

  // ─────────────────────────────────────────────
  // 大淀南店   →  /osaka/oyodominami/
  //   2026-10-05 頃オープン予定。Googleビジネスプロフィール開設前のため
  //   maps_link / maps_embed / google_rating は空。開設後に追記してください。
  //   営業時間は暫定値（確定したら hours / hours_note を書き換え）。
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "大淀南",

    // --- 店名 ---
    name: "Wagyu Hamburger Steak Halal Kobe Beef Vegan Gluten Free Umeda Restaurant 大阪和牛餐厅",
    name_short: "Umeda",

    // --- URL（ページのアドレスになります） ---
    region: "osaka",
    slug: "oyodominami",

    // --- ページ内の地名表示 ---
    area_label: "UMEDA · OSAKA",
    city: "Osaka",
    hero_headline_place: "Osaka Umeda",

    // --- 住所・最寄り駅 ---
    address_jp: "〒531-0075 大阪府大阪市北区大淀南１丁目４−１",
    address_en: "1-4-1 Oyodominami, Kita-ku, Osaka-shi, Osaka 531-0075, Japan",
    station_en: "Umeda / Osaka Station",
    station_note: "Oyodominami, Kita-ku",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "090-2196-7059",
    tel_raw: "819021967059",

    // --- リンク ---
    reserve_system: "tablecheck",
    tablecheck_url: "",                 // 未開設。空のままなので「電話で予約」ボタンになります
    maps_link: "",                      // GB開設後に 共有→リンクをコピー の URL を貼る
    maps_embed: "",                     // GB開設後に 共有→地図を埋め込む の src の中身だけを貼る
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },
  // ─────────────────────────────────────────────
  // 明治神宮店   →  /tokyo/meiji-jingu/
  //   2026-10-10 以降オープン予定。GB開設済み（2026-09-29 地図設定）。
  //   google_rating はレビューが付いたら追記してください。
  //   TableCheck未開設のため tablecheck_url は空（電話予約ボタン）。
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "明治神宮",

    // --- 店名 ---
    name: "Wagyu Halal Kobe Beef Steak Hamburger Ramen Vegan 涩谷美食 Meiji Jingu Restaurant",
    name_short: "Meiji Jingu",

    // --- URL（ページのアドレスになります） ---
    region: "tokyo",
    slug: "meiji-jingu",

    // --- ページ内の地名表示 ---
    area_label: "HARAJUKU · TOKYO",
    city: "Tokyo",
    hero_headline_place: "Harajuku Meiji Jingu",

    // --- 住所・最寄り駅 ---
    address_jp: "〒150-0001 東京都渋谷区神宮前６丁目６−６ 穏田1st.ビル 2F",
    address_en: "Onden 1st. Bldg. 2F, 6-6-6 Jingumae, Shibuya-ku, Tokyo 150-0001, Japan",
    station_en: "Meiji-jingumae (Harajuku) Station",
    station_note: "Jingumae, Shibuya-ku",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "080-2891-5195",
    tel_raw: "818028915195",

    // --- リンク ---
    reserve_system: "tablecheck",
    tablecheck_url: "",                 // 未開設。空のままなので「電話で予約」ボタンになります
    maps_link: "https://maps.app.goo.gl/7Lo3xtgUw4X7Bh3w8",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d655.6625099956428!2d139.7051641012305!3d35.66744804019843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188db12d336ca7%3A0xc543e4b5c5d4d4c8!2sWagyu%20Halal%20Kobe%20Beef%20Steak%20Hamburger%20Ramen%20Vegan%20%E6%B6%A9%E8%B0%B7%E7%BE%8E%E9%A3%9F%20Meiji%20Jingu%20Restaurant!5e0!3m2!1sja!2sjp!4v1792027464034!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },
  // ─────────────────────────────────────────────
  // 広島駅店   →  /hiroshima/hiroshima-station/
  //   GB開設済み（2026-10-06 地図設定）。google_rating はレビューが付いたら追記してください。
  //   TableCheck未開設のため tablecheck_url は空（電話予約ボタン）。
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "広島駅",

    // --- 店名 ---
    name: "Wagyu Hamburger Steak Kobe Beef Halal Vegan Hiroshima Restaurant 广岛美食",
    name_short: "Hiroshima Station",

    // --- URL（ページのアドレスになります） ---
    region: "hiroshima",
    slug: "hiroshima-station",

    // --- ページ内の地名表示 ---
    area_label: "HIROSHIMA STATION · HIROSHIMA",
    city: "Hiroshima",
    hero_headline_place: "Hiroshima Station",

    // --- 住所・最寄り駅 ---
    address_jp: "〒732-0822 広島県広島市南区松原町２−６２ 広島JPビルディング 2階",
    address_en: "Hiroshima JP Building 2F, 2-62 Matsubara-cho, Minami-ku, Hiroshima-shi, Hiroshima 732-0822, Japan",
    station_en: "Hiroshima Station",
    station_note: "Matsubara-cho, Minami-ku",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "080-2530-3290",
    tel_raw: "818025303290",

    // --- リンク ---
    reserve_system: "tablecheck",
    tablecheck_url: "",                 // 未開設。空のままなので「電話で予約」ボタンになります
    maps_link: "https://maps.app.goo.gl/w7tPEfRTbjwyr5Tp8",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1507.157087572845!2d132.47344738580014!3d34.39801724550818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x355a9fcd708f8071%3A0x6fd36abb6052e38f!2sWagyu%20Hamburger%20Steak%20Kobe%20Beef%20Halal%20Vegan%20Hiroshima%20Restaurant%20%E5%B9%BF%E5%B2%9B%E7%BE%8E%E9%A3%9F!5e0!3m2!1sja!2sjp!4v1791272078027!5m2!1sja!2sjp",
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },
  // ─────────────────────────────────────────────
  // 道頓堀東通1F店   →  /osaka/dotonbori-higashidori/
  //   準備中（Notion「店舗&GB」⭐️道頓堀東通1Fバーガー / GB状態: 準備中）。
  //   同じビルの2Fラーメン・3Fステーキと同じ slug で各業態LPを用意している。
  //   ★ 住所 2026-11-27・電話 2026-11-30 確定。地図（GB開設後）・営業時間・最寄り駅は確定待ち（下の TODO）。
  // ─────────────────────────────────────────────
  {
    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "道頓堀東通1F",

    // --- 店名 ---（Notion の GB店名そのまま）
    name: "Wagyu Hamburger Kobe Beef Dotonbori Halal Vegan Gluten Free Restaurant 大阪美食",
    name_short: "Dotonbori Higashidori",

    // --- URL（ページのアドレスになります） ---
    region: "osaka",
    slug: "dotonbori-higashidori",

    // --- ページ内の地名表示 ---
    area_label: "DOTONBORI · OSAKA",
    city: "Dotonbori",
    hero_headline_place: "Osaka's Dotonbori",

    // --- 住所・最寄り駅 ---
    address_jp: "〒542-0071 大阪府大阪市中央区道頓堀１丁目３−２４ 1F",
    address_en: "1F, 1-3-24 Dotonbori, Chuo-ku, Osaka-shi, Osaka 542-0071, Japan",
    station_en: "Namba Station",        // TODO: 要確認（日本橋駅のほうが近ければ差し替え）
    station_note: "Dotonbori, Chuo-ku",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",             // TODO: 要確認（仮で他店と同じ時間）
    hours_note: "Open Daily",
    hours_special: "",

    // --- モーニング（朝食・ブランチ） ---
    morning: false,
    morning_hours: "",
    morning_note: "",

    // --- 電話番号 ---
    tel_display: "080-8294-2405",
    tel_raw: "818082942405",

    // --- リンク ---
    reserve_system: "tablecheck",
    tablecheck_url: "",                 // 未開設。空のままなので「電話で予約」ボタンになります
    maps_link: "",                      // GB開設後に 共有→リンクをコピー の URL を貼る
    maps_embed: "",                     // GB開設後に 共有→地図を埋め込む の src の中身だけを貼る
    instagram_url: "https://www.instagram.com/5w_tokyo_official/",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_rating_img: "assets/google_rating.jpg",

    // --- ヒーロー写真 ---
    hero_photos: [],
  },
  // ─────────────────────────────────────────────
  // ロンドン店   →  /london/soho/
  //   ★ この店舗だけ「明洞バーガー」と同じデザイン（design: "myeongdong"）。
  //     見た目は src/store-myeongdong.njk（korea リポジトリから移植）で作られ、
  //     項目名も他の店舗と違います（name_full_en / hero_image / copy など）。
  //   準備中（Notion「店舗&GB」⭐️ロンドン①バーガー / GB状態: 準備中 / オープン予定 2026-12-16）。
  //   電話（Notion: 12/2取得予定）・地図（GB開設後）・営業時間は確定待ち（下の TODO）。
  //   電話番号は英国なので tel_raw は「先頭の0を取って 44 を付ける」（例: 020 1234 5678 → 442012345678）。
  //   tel_raw も tablecheck_url も空の間は、予約／電話ボタンは自動で非表示になります。
  //   写真は明洞バーガーのもの（ステーキとバーガーのみ）を仮で使用。差し替えは assets/london/ へ。
  // ─────────────────────────────────────────────
  {
    design: "myeongdong",

    // --- 社内名称（社内での呼び名。自由記入。ページには出ません） ---
    internal_name: "ロンドン",

    // --- URL（ページのアドレスになります） ---
    region: "london",
    slug: "soho",

    // --- 店名 ---（Notion の GB店名そのまま）
    name_full_en: "Wagyu Burger Steak London Halal Restaurant",
    name_short: "London Soho",     // オープニング演出で大きく出る名前

    // --- 立地 ---
    city: "London",
    pref: "Soho",
    address_en: "Ground, 42 Rupert Street, London",   // Notion「GB住所」
    address_postal: "W1D 6DP",
    //   正式な住所（Notion）: Basement, ground, first, second, third floors, 42 Rupert Street, London W1D 6DP

    // --- 連絡先 ---
    tel_display: "",                // TODO: 取得後に記入（Notion「GB電話」）
    tel_raw: "",                    // TODO: 英国番号は 44 + 先頭0を除いた番号

    // --- 営業 ---
    hours: "11:00 – 23:00",         // TODO: 仮（確定したら opens / closes も合わせて変更）
    hours_note: "",

    // --- 予約・地図 ---
    reserve_system: "tablecheck",
    tablecheck_url: "",             // Notion「Table check」は "-"（未開設）
    maps_link: "",                  // GB開設後に 共有→リンクをコピー の URL を貼る
    maps_embed: "",                 // GB開設後に 共有→地図を埋め込む の src の中身だけを貼る

    // --- 店舗情報 ---
    payment_note: "Cash · Credit card",
    seats: "80 seats",              // Notion「席数」
    seats_note: "",

    // --- 構造化データ（Google検索対策）---
    address_country: "GB",
    currency: "GBP",
    price_range: "",
    opens: "11:00",                 // TODO: 仮
    closes: "23:00",                // TODO: 仮
    geo_lat: "",
    geo_lng: "",
    serves_cuisine: ["Burger", "Steak", "Wagyu", "Halal"],

    // --- 画像 ---（明洞バーガーの写真を仮で使用。ピザは無いので外している）
    hero_image: "/assets/london/hero.jpg",
    gallery_images: [
      { img: "/assets/london/steak.jpg",        label: "Wagyu steak" },
      { img: "/assets/london/steak-burger.jpg", label: "Steak & wagyu burger" },
    ],

    // --- Tripadvisor ---（明洞と同じく銀座本店の実績として掲載）
    tripadvisor: {
      image: "/assets/tripadvisor.jpg",
      headline: "Our Ginza flagship store ranked <em>No.1</em> in the Gourmet &amp; Restaurant category in Tokyo on Tripadvisor.",
      // ⚠ 銀座本店のランキングであり「この店舗」の実績ではない旨を必ず明記
      note: "August 2025 – March 2026 · Among 103,647 restaurants. This No.1 ranking refers to our Ginza flagship store in Tokyo, not this location.",
      url: "",
    },

    // --- 文言 ---（明洞バーガーの文言からピザを外したもの）
    copy: {
      meta_desc: "Wagyu Burger Steak London Halal Restaurant — halal wagyu burgers and steak in Soho, London.",
      og_desc: "Halal wagyu burgers and steak in Soho, London.",
      hero_kicker: "WAGYU",
      hero_sub: "Halal · Burger · Steak",
      philosophy_title: "Three principles<br>One fire",
      philosophy_lead: "Every plate is built on three uncompromising commitments — to craft, to faith, and to the quality of the wagyu itself.",
      pillars: [
        { num: "01", title: "Halal Muslim Friendly", text: "Every ingredient, utensil and process — uncompromisingly, transparently halal-friendly." },
        { num: "02", title: "Vegan & Gluten Free", text: "A full plant-based Food set option." },
        { num: "03", title: "Premium Wagyu", text: "Carefully selected wagyu — in the steak and in the patty." },
      ],
      gallery_eyebrow: "The Plate",
      gallery_title: "A study in detail",
      gallery_label: "The signature plate",
      halal_text: "A halal-friendly menu with vegan and gluten-free options, designed so every guest can enjoy authentic wagyu with confidence.",
    },
  },
];

// ============================================================================
//  ここから下はプログラムです。編集しないでください。
// ============================================================================
const merged = stores.map((store) => {
  const m = { ...defaults, ...store };
  if (!m.instagram_url) m.instagram_url = m.instagram_official;
  return m;
});

// 明洞デザイン（design: "myeongdong"）の店舗は src/store-myeongdong.njk で、
// それ以外は src/store.njk で生成する
const brand = {
  brand_name: "Halal Wagyu Burger",
  meta_pixel_id: "",
  tiktok_pixel_id: "",
};

export default {
  domain,
  defaults,
  brand,
  stores: merged.filter((s) => s.design !== "myeongdong"),
  myeongdong_stores: stores.filter((s) => s.design === "myeongdong"),
};
