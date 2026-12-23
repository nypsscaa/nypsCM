/* ══════════════════════════════════════════════════════════════════
   nypsCM 共用設定 —— 所有頁面都從這裡讀
   換學期、換學生名單、改密碼，只要改這個檔案。

   使用這份設定的頁面：
     index.html        課室系統
     routine.html      My Daily Routine 單字複習（6 年級）
     subject.html      My Favorite Subject 科目與所有格（5 年級）
     phonics.html      發音大亂鬥（5、6 年級）
     review.html       段考複習大冒險（5、6 年級，題目在 review-data.js）
     gacha.html        獎品扭蛋機（庫存存在雲端，只用到密碼）
     storybook.html    一年級小書劇場（圖片在 storybook/ 資料夾，配音存雲端，只用到密碼）
     dubbing.html      一年級小小配音員（簡報＋錄音站＋首映會，用 ROSTER['1'] 的名字；插圖在 dubbing-art.js）
   （簡報評量、餐廳點餐、天氣時光機、賴床大作戰已移到 _backup 資料夾，沒有上線）
   ══════════════════════════════════════════════════════════════════ */

export const TEACHER_NAME = 'Ruby';      // 會顯示在控制台與學生待機畫面
export const TEACHER_PASSWORD = 'edu';   // 所有頁面的老師密碼

/* 班級名單：seat = 座號，name = 顯示的名字，en = 英文名（沒有就留空 ''）
   g = 性別（'b' 男生 / 'g' 女生），My Favorite Subject 用來判斷 his / her */
export const ROSTER = {
  '5': [
    { seat: 1, name: 'Jimmy', en: '', g: 'b' },
    { seat: 2, name: 'Larry', en: '', g: 'b' },
    { seat: 3, name: 'Joe',   en: '', g: 'b' },
    { seat: 4, name: 'Riley', en: '', g: 'b' },
    { seat: 5, name: 'Diana', en: '', g: 'g' }
  ],
  /* 一年級生活課（小小配音員用） */
  '1': [
    { seat: 1, name: 'Hanna', en: '' },
    { seat: 2, name: 'Una',   en: '' },
    { seat: 3, name: 'Henry', en: '' },
    { seat: 4, name: 'Sun',   en: '' },
    { seat: 5, name: 'Zona',  en: '' },
    { seat: 6, name: 'Andy',  en: '' }
  ],
  '6': [
    { seat: 1, name: 'Lola',    en: '' },
    { seat: 2, name: 'Charles', en: '' },
    { seat: 3, name: 'Jenny',   en: '' },
    { seat: 4, name: 'Irving',  en: '' },
    { seat: 5, name: 'Tim',     en: '' },
    { seat: 6, name: 'Joana',   en: '' }
  ]
};

/* Firebase（一般不用改） */
export const firebaseConfig = {
  apiKey: "AIzaSyAdKdGniXt6PbHFfxIjyY09bWplPQQufc4",
  authDomain: "nypscm.firebaseapp.com",
  projectId: "nypscm",
  storageBucket: "nypscm.firebasestorage.app",
  messagingSenderId: "775913301411",
  appId: "1:775913301411:web:9d73da7688854865826616"
};
export const APP_ID = "nypscm-class-pro";   // 資料庫路徑，firestore.rules 只開放這個
