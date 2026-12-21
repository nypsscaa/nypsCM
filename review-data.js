/* ══════════════════════════════════════════════════════════════════
   段考複習大冒險 —— 題庫
   改題目只要改這個檔案。review.html?grade=5 / review.html?grade=6

   題型 t：
     mc     選擇題        opts 選項、a 正解的位置（從 0 開始）
     spell  聽音拼字      say 唸出的字、a 正確拼法（只給格子提示）
     order  排順序        items 寫正確順序，平板上會自動打亂
     sort   分類到籃子    bins 籃子名稱、words [字, 第幾個籃子]
     tap    點出句子裡的字 sent 句子、a 要點的字
     write  寫句子（第 4 關，平板手寫、老師評分）frame 挖空的句子結構、model 參考答案
     read   唸唸看（老師點人唸、當場給分）words 單字、sent 句子
   其他欄位：q 題目、pic 圖示、say 大螢幕要唸的內容（寫成陣列會一個一個慢慢唸）、tip 講解卡、old: true 代表穿插的舊內容
   ══════════════════════════════════════════════════════════════════ */

export const BANK = {
/* ───────────────────────────── 5 年級 ───────────────────────────── */
'5': {
  title: 'Boka 的校園一週', en: 'A Week at School', icon: '🏫',
  range: 'WW5 Unit 3 A Fun Day（星期）＋ Unit 4 My Favorite Subject（科目）',
  map: [
    { day: 'Monday',    story: 'Boka 的課表被咖啡潑到了，快來救援！' },
    { day: 'Tuesday',   story: '音樂教室裡藏著長短母音寶藏' },
    { day: 'Wednesday', story: '校園一日，跟同學用英文聊天' },
    { day: 'Thursday',  story: '寫一張卡片給筆友' },
    { day: 'Friday',    story: 'Boss 關：閱讀大挑戰！' }
  ],
  levels: [
    null,
    { ic: '🔤', zh: '單字', en: 'Words', name: '課表救援隊', items: [
      { t: 'mc', q: 'I like to run and play ball. My favorite subject is ___.', opts: ['PE', 'art', 'music'], a: 0, tip: '跑步、打球 → PE 體育課' },
      { t: 'mc', q: 'I can sing and dance in ___ class.', opts: ['math', 'music', 'science'], a: 1, tip: '唱歌、跳舞 → music 音樂課' },
      { t: 'mc', q: 'Amy likes to draw. Her favorite subject is ___.', opts: ['Chinese', 'social studies', 'art'], a: 2, tip: '畫畫 → art 美術課' },
      { t: 'mc', q: 'Ten and five is fifteen. We are in ___ class.', opts: ['math', 'English', 'PE'], a: 0, tip: '算數字 → math 數學課' },
      { t: 'mc', q: 'Frogs, rabbits, and flowers! It\'s ___ class.', opts: ['music', 'science', 'Chinese'], a: 1, tip: '觀察動物和植物 → science 自然課' },
      { t: 'mc', q: 'Kevin reads A, B, C books. His favorite subject is ___.', opts: ['English', 'math', 'PE'], a: 0, tip: 'A、B、C → English 英語課' },
      { t: 'spell', q: '聽聽看，拼出這個星期', say: 'Wednesday', a: 'Wednesday', tip: 'Wed-nes-day：中間的 d 不發音，第一個字母大寫' },
      { t: 'spell', q: '聽聽看，拼出這個星期', say: 'Thursday', a: 'Thursday', tip: 'Thursday 星期四：th 開頭，ur 念 /ɜː/' },
      { t: 'spell', q: '聽聽看，拼出這個科目', say: 'science', a: 'science', tip: 'sci-ence：s 後面有個不發音的 c' },
      { t: 'order', q: '把一週排好順序（從星期日開始）', items: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], tip: '課本的一週從 Sunday 開始，到 Saturday 結束' },
      { t: 'mc', q: 'Monday, Tuesday, ___, Thursday', opts: ['Friday', 'Wednesday', 'Sunday'], a: 1, tip: 'Tuesday 的下一天是 Wednesday' },
      { t: 'mc', q: "It's math time. I need a ___.", opts: ['ruler', 'kite', 'doll'], a: 0, old: true, tip: 'ruler 尺（4 上文具）；kite、doll 是玩具（3 上）' }
    ]},
    { ic: '🔊', zh: '發音', en: 'Phonics', name: '長短母音尋寶', items: [
      { t: 'sort', hide: true, q: '只能用聽的！a、e、i：短母音還是長母音？', say: ['One. cap.', 'Two. cape.', 'Three. bed.', 'Four. feet.', 'Five. kit.', 'Six. kite.'], bins: ['short 短母音', 'long 長母音'], words: [['cap', 0], ['cape', 1], ['bed', 0], ['feet', 1], ['kit', 0], ['kite', 1]], tip: 'cap、bed、kit 是短母音；cape、feet、kite 是長母音（念字母本身的音）' },
      { t: 'sort', hide: true, q: '只能用聽的！o、u：短母音還是長母音？', say: ['One. hop.', 'Two. hope.', 'Three. cub.', 'Four. cube.', 'Five. not.', 'Six. note.'], bins: ['short 短母音', 'long 長母音'], words: [['hop', 0], ['hope', 1], ['cub', 0], ['cube', 1], ['not', 0], ['note', 1]], tip: '字尾加 e（silent e），前面的母音就變長音：hop → hope、cub → cube' },
      { t: 'mc', q: '聽聽看，你聽到哪一個字？', say: 'cape', opts: ['cap', 'cape', 'cup'], a: 1, tip: 'cape 的 a 是長音 /eɪ/；cap 是短音 /æ/' },
      { t: 'mc', q: '聽聽看，你聽到哪一個字？', say: 'hop', opts: ['hop', 'hope', 'hip'], a: 0, tip: 'hop 是短音 o；hope 是長音 o' },
      { t: 'mc', q: '聽聽看，你聽到哪一個字？', say: 'cube', opts: ['cub', 'cube', 'cab'], a: 1, tip: 'cube 的 u 是長音 /juː/' },
      { t: 'mc', q: '聽聽看，r _ _ n 中間要填什麼？', say: 'rain', opts: ['ai', 'ay', 'a_e'], a: 0, tip: 'ai 在字中間（rain），ay 在字尾（day）' },
      { t: 'mc', q: '聽聽看，tr _ _ 要填什麼？', say: 'tree', opts: ['ee', 'ea', 'e_e'], a: 0, tip: 'tree 樹：ee' },
      { t: 'mc', q: '聽聽看，n _ _ _ t 要填什麼？', say: 'night', opts: ['igh', 'ie', 'i_e'], a: 0, tip: 'night 晚上：igh，gh 不發音' },
      { t: 'mc', q: '聽聽看，c _ _ t 要填什麼？', say: 'coat', opts: ['oa', 'o_e', 'ow'], a: 0, tip: 'coat 外套：oa 在字中間' },
      { t: 'mc', q: 'bl _ _ 要填什麼？（顏色 blue）', say: 'blue', opts: ['ue', 'ui', 'u_e'], a: 0, old: true, tip: 'ue 常在字尾：blue、true、clue' },
      { t: 'tap', q: '點出所有「長母音」的字', say: 'Jake has a red cap and a blue kite.', sent: 'Jake has a red cap and a blue kite.', a: ['Jake', 'blue', 'kite'], tip: 'Jake、blue、kite 是長母音；has、red、cap 是短母音' },
      { t: 'tap', q: '點出所有「短母音」的字', say: 'Ten big cats sit on my bed.', sent: 'Ten big cats sit on my bed.', a: ['Ten', 'big', 'cats', 'sit', 'on', 'bed'], tip: 'my 是長音 i，不是短母音喔！' },
      { t: 'read', q: '唸唸看！老師點到你，就大聲唸出來', words: ['cap', 'cape', 'kit', 'kite', 'hop', 'hope', 'cub', 'cube', 'rain', 'tree', 'night', 'boat'], sent: 'Jake has a red cap and a blue kite.', tip: '短母音短短的；長母音念字母本身的名字' }
    ]},
    { ic: '💬', zh: '句子', en: 'Sentences', name: '校園一日情境', items: [
      { t: 'mc', q: "今天是星期三。Amy 問：Is it Tuesday today?", pic: '📅 WED', opts: ["Yes, it is.", "No, it isn't. It's Wednesday.", "No, it isn't. It's Tuesday."], a: 1, tip: 'No 的回答後面，要補上正確的星期' },
      { t: 'order', q: '重組句子', items: ["What's", 'your', 'favorite', 'subject', '?'], join: ' ', tip: "What's ＋ your / his / her ＋ favorite subject?" },
      { t: 'mc', q: "Amy 想問 Kevin 的事：What's ( ___ ) favorite subject?", pic: '👦❓', opts: ['he', 'his', 'him'], a: 1, tip: '「他的」用 his：What\'s his favorite subject?' },
      { t: 'mc', q: "What's her favorite subject?", pic: '👧🎨', opts: ['She favorite subject is art.', 'Her favorite subject is art.', 'His favorite subject is art.'], a: 1, tip: '女生用 Her，男生用 His' },
      { t: 'mc', q: "錯誤偵探：What's she favorite subject? 哪裡要改？", pic: '🕵️', opts: ["What's → What", 'she → her', 'subject → subjects'], a: 1, tip: '「她的」要用 her，不是 she' },
      { t: 'mc', q: '大寫偵探：哪一句完全正確？', pic: '🕵️', opts: ["it's monday today.", "It's monday today.", "It's Monday today."], a: 2, tip: '句子開頭大寫，星期也要大寫' },
      { t: 'order', q: '把對話排好順序', items: ['A: What day is today?', "B: It's Friday.", "A: Yay! What's your favorite subject?", 'B: My favorite subject is music.'], tip: '先問星期、回答，再問最喜歡的科目' },
      { t: 'mc', q: 'Do you like math?', pic: '😣➗', opts: ['Yes, I do.', "No, I don't.", "No, I'm not."], a: 1, old: true, tip: "Do you like...? 用 Yes, I do. / No, I don't. 回答" },
      { t: 'mc', q: 'Does Kevin like science?', pic: '😄🔬', opts: ['Yes, he does.', 'Yes, he is.', "No, he doesn't."], a: 0, old: true, tip: 'Does 問，就用 does / doesn\'t 回答' },
      { t: 'mc', q: '音樂課開始了。What time is it?', pic: '🕥🎵', opts: ["It's ten o'clock.", "It's ten thirty.", "It's eleven thirty."], a: 1, old: true, tip: '10:30 念 ten thirty（4 上）' },
      { t: 'mc', q: '上課遲到了，你要說？', pic: '🏃💨🚪', opts: ["Sorry, I'm late.", 'Watch out!', 'Have fun!'], a: 0, old: true, tip: "Sorry, I'm late. 對不起，我遲到了（3 下）" },
      { t: 'mc', q: '要帶全班去上 PE，你要說？', pic: '🧍🧍🧍', opts: ["Line up, please. Let's go!", 'Help!', "I'm done."], a: 0, old: true, tip: "Line up, please. 請排隊；Let's go! 我們走吧（4 上）" }
    ]},
    { ic: '✏️', zh: '寫句子', en: 'Writing', name: '寫給筆友', items: [
      { t: 'write', q: '寫出你最喜歡的科目', pic: '⭐', frame: 'My ________ ________ is ________.', model: 'My favorite subject is ___.', tip: 'My favorite subject is ＋ 科目.' },
      { t: 'write', q: '看圖，寫出他最喜歡的科目', pic: '👦🎨', frame: '________ favorite subject ________ ________.', model: 'His favorite subject is art.', tip: '男生用 His' },
      { t: 'write', q: '看日曆回答：What day is today?', pic: '📅 THU', frame: "________ ________.", model: "It's Thursday.", tip: "It's ＋ 星期（大寫）." },
      { t: 'write', q: '同學問 "Is it Friday today?"，但今天是星期二，你怎麼回答？', pic: '📅 TUE', frame: "No, it ________. ________ ________.", model: "No, it isn't. It's Tuesday.", tip: '說 No 之後，要補上正確的星期' },
      { t: 'write', q: '介紹一位好朋友最喜歡的科目', pic: '🧑‍🤝‍🧑', frame: '________ ________ subject ________ ________.', model: 'His / Her favorite subject is ___.', tip: '男生 His、女生 Her' },
      { t: 'write', q: '挑戰：寫一個問句，問同學喜不喜歡某個科目', pic: '❓', frame: '________ you ________ ________?', model: 'Do you like science?', old: true, tip: 'Do you like ＋ 科目 ?' }
    ]}
  ],
  reading: {
    name: '閱讀大挑戰', passages: [
      { kind: '便條 Note', skill: 'Find Details 找出細節', title: "Mom's Note",
        skillTip: '先看題目在問「哪一天、幾個、在哪裡」，再回文章圈答案。小心！文章出現兩個星期，要看清楚哪一個才是 today。',
        note: '筆記欄：把題目問的「星期、數字、位置」在文章裡圈起來。',
        blocks: [
          { k: 'p', s: ['Hi Boka,'] },
          { k: 'p', s: ['Is it Thursday today?', "No, it isn't.", "It's Friday!", "It's Fruit Day（水果日）."] },
          { k: 'p', s: ['You need three bananas and two apples.', 'Your sister needs four oranges.'] },
          { k: 'p', s: ['The bananas are on the desk.', 'The apples are in the box.'] },
          { k: 'p', s: ['The oranges?', "They're under the chair!"] },
          { k: 'p', s: ['Have fun!', 'See you!'] },
          { k: 'p', s: ['Mom'] }
        ],
        qs: [
          { q: 'What day is today?', opts: ['Thursday', 'Friday', 'Monday'], a: 1, ev: [3], tip: '"Is it Thursday today? No, it isn\'t." 所以不是 Thursday！' },
          { q: 'How many apples does Boka need?', opts: ['two', 'three', 'four'], a: 0, ev: [5], tip: 'three 是香蕉、four 是姊姊的柳丁，要看清楚是誰、是什麼' },
          { q: 'Where are the oranges?', opts: ['on the desk', 'in the box', 'under the chair'], a: 2, ev: [10], tip: 'The oranges? → They\'re under the chair!' },
          { q: 'Which is NOT true?', opts: ['Boka needs three bananas.', "Boka's sister needs four apples.", 'The apples are in the box.'], a: 1, ev: [6], tip: '姊姊需要的是四個 oranges，不是 apples' }
        ]},
      { kind: '課表 Chart', skill: 'Take Notes 做筆記', title: "Boka's Class Schedule",
        skillTip: '讀表格時，把題目要找的科目用色筆圈起來，數一數、寫在旁邊。',
        note: '筆記欄：用兩種顏色，圈出課表上所有的 PE 和 art。',
        table: { head: ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          rows: [['1', 'Chinese', 'English', 'math', 'Chinese', 'music'],
                 ['2', 'math', 'PE', 'science', 'art', 'English'],
                 ['3', 'English', 'social studies', 'Chinese', 'PE', 'art']] },
        blocks: [
          { k: 'chat', s: ['Boka: My favorite subject is PE.', "I'm happy on Tuesday and Thursday."] },
          { k: 'chat', s: ['Amy: My favorite subject is art.', 'Is it Thursday today?', "No, it isn't.", "It's Wednesday.", "I'm sad."] }
        ],
        qs: [
          { q: 'Boka is happy on Tuesday and Thursday. Why?（為什麼）', opts: ['PE is on Tuesday and Thursday.', 'Art is on Tuesday and Thursday.', 'Music is on Tuesday and Thursday.'], a: 0, ev: [0, 1], col: [2, 4], tip: 'Boka 最喜歡 PE，課表上 Tuesday、Thursday 都有 PE' },
          { q: 'Amy is sad today. Why?（為什麼）', opts: ["It's Wednesday. No art today.", "It's Thursday. No art today.", "It's Wednesday. No PE today."], a: 0, ev: [5, 6], col: [3], tip: "It's Wednesday. → 看 Wednesday 那一欄：math、science、Chinese，沒有 art" },
          { q: "It's Friday today. What's Boka's second subject?", opts: ['music', 'English', 'art'], a: 1, col: [5], tip: 'Friday 那一欄，第 2 堂是 English' },
          { q: "Boka's favorite subject and Amy's favorite subject are on the same day. What day is it?（同一天）", opts: ['Tuesday', 'Thursday', 'Friday'], a: 1, col: [4], tip: 'Thursday：第 2 堂 art、第 3 堂 PE' }
        ]},
      { kind: '聊天訊息 Chat', skill: 'Compare and Contrast 比較和對比', title: 'Group Chat',
        skillTip: '畫三欄 Kevin｜Amy｜Jello，把每個人的資料寫進去。一樣的打 ○，不一樣的打 △。',
        note: '筆記欄：畫三欄比較表 Kevin｜Amy｜Jello（最喜歡的科目、喜不喜歡 math、會不會唱歌）。',
        blocks: [{ k: 'chat', s: [
          "Amy: Hi Kevin! Hi Jello! What's your favorite subject?",
          'Kevin: My favorite subject is science. How about you, Amy?',
          'Amy: My favorite subject is music. I can sing and dance!',
          "Jello: Me too! My favorite subject is music. I can't sing. I can dance.",
          'Kevin: Cool! Do you like math?',
          "Amy: No, I don't.",
          'Jello: Yes, I do. Math is great!',
          'Kevin: Me too!'] }],
        qs: [
          { q: "What's Jello's favorite subject?", opts: ['science', 'music', 'math'], a: 1, ev: [3], tip: 'Jello: My favorite subject is music.' },
          { q: 'Who likes math?', opts: ['Amy and Kevin', 'Kevin and Jello', 'Amy and Jello'], a: 1, ev: [6, 7], tip: 'Kevin 最後說 Me too! 意思是「我也喜歡 math」' },
          { q: 'Which is TRUE?', opts: ['Jello can sing.', 'Amy and Jello like music.', "Kevin doesn't like math."], a: 1, ev: [2, 3], tip: 'Amy 和 Jello 最喜歡的科目都是 music' },
          { q: 'Amy and Jello are different. How?（哪裡不一樣）', opts: ["Amy can sing. Jello can't sing.", 'Amy likes science. Jello likes music.', "Amy likes math. Jello doesn't."], a: 0, ev: [2, 3], tip: "Amy: I can sing. / Jello: I can't sing." }
        ]},
      { kind: '海報 Poster', skill: 'Sequence 排序', title: 'FUN DAY!',
        skillTip: '找時間當線索，在每個活動旁邊標上 1、2、3。還要注意：天氣會改變活動喔！',
        note: '筆記欄：在每個活動旁邊標上順序 1、2、3……',
        blocks: [
          { k: 'title', s: ['FUN DAY!（趣味日）　Saturday'] },
          { k: 'list', s: ['9:00　Line up, please.', '9:30　Sing and dance', '10:00　Fruit salad time! You need two apples and one banana.',
            '11:00　☀️ Fly a kite　/　🌧️ Draw（下雨就改成畫畫）', '12:00　Lunch: hot dogs, hamburgers, and juice', '1:00　See you!'] },
          { k: 'chat', s: ["Kevin: How's the weather on Saturday?", "Amy: It's rainy."] }
        ],
        qs: [
          { q: "It's eleven o'clock. What are Kevin and Amy doing?", opts: ["They're flying a kite.", "They're drawing.", "They're eating lunch."], a: 1, ev: [4, 8], tip: '11:00 晴天放風箏、下雨畫畫 → Amy 說 It\'s rainy.' },
          { q: 'Kevin is eating a hamburger. What time is it?', opts: ["It's eleven o'clock.", "It's twelve o'clock.", "It's one o'clock."], a: 1, ev: [5], tip: '12:00 Lunch: hot dogs, hamburgers...' },
          { q: 'Kevin and Amy need fruit for fruit salad. How many apples do they need?', opts: ['two', 'three', 'four'], a: 2, ev: [3], tip: '一個人 two apples，兩個人就是 four' },
          { t: 'order', q: 'Put them in order.（依時間排好）', items: ['Sing and dance', 'Fruit salad', 'Fly a kite / Draw', 'Lunch'], tip: '9:30 → 10:00 → 11:00 → 12:00' }
        ]},
      { kind: '日記 Diary', skill: 'Visualize 想像', title: "Boka's Diary",
        skillTip: '每讀完一句，就在腦中畫出來：天氣、地點、每個人在做什麼。',
        note: '筆記欄：畫出 Boka 的家，每個人在哪裡、在做什麼。',
        blocks: [
          { k: 'title', s: ["Boka's Diary"] },
          { k: 'p', s: ["It's Wednesday.", "It's windy and cold.", "I'm in the bedroom.", "I'm sad."] },
          { k: 'p', s: ['Mom is in the kitchen.', "She's cooking.", 'My sister is in the living room.', "She's reading."] },
          { k: 'p', s: ['My father?', "He's sleeping!", 'I want PE today!', 'I can run and swim.'] }
        ],
        qs: [
          { q: "How's the weather?", opts: ["It's windy and cold.", "It's sunny and hot.", "It's rainy."], a: 0, ev: [2], tip: "It's windy and cold." },
          { q: "Where is Boka's sister? What is she doing?", opts: ["She's in the living room. She's reading.", "She's in the kitchen. She's cooking.", "She's in the bedroom. She's sleeping."], a: 0, ev: [7, 8], tip: "My sister is in the living room. She's reading." },
          { q: 'Which is NOT true?', opts: ['Mom is cooking.', "Boka's father is reading.", 'Boka is in the bedroom.'], a: 1, ev: [10], tip: '爸爸在睡覺；在看書的是姊姊' },
          { q: 'Look at Passage 2（翻回第 2 篇課表）. Why is Boka sad?（為什麼）', opts: ["It's Wednesday. No PE today.", "It's Wednesday. No art today.", "It's rainy today."], a: 0, ev: [1, 11], tip: "It's Wednesday. 第 2 篇課表的星期三沒有 PE，而 Boka 最喜歡 PE" }
        ]}
    ]
  }
},

/* ───────────────────────────── 6 年級 ───────────────────────────── */
'6': {
  title: 'Kevin 的一天', en: 'A Day with Kevin', icon: '⏰',
  range: 'WW7 Unit 3 From Farm to Table（食物）＋ Unit 4 A Call in the Morning（生活作息）',
  map: [
    { day: '6:30',  story: '起床！早餐店缺貨，幫忙補貨' },
    { day: '7:30',  story: '上學路上，聲音冒險島' },
    { day: '12:00', story: '午餐時間，到餐廳點餐' },
    { day: '20:00', story: '回家寫日記' },
    { day: '21:00', story: 'Boss 關：睡前閱讀大挑戰！' }
  ],
  levels: [
    null,
    { ic: '🔤', zh: '單字', en: 'Words', name: '早餐店補貨', items: [
      { t: 'mc', q: "Kevin has a toothache. He can't eat steak. He'd like some ___.", opts: ['soup', 'pizza', 'French fries'], a: 0, tip: '牙痛不能咬 → soup 湯' },
      { t: 'mc', q: 'We have ___ with Grandma on Chinese New Year.', opts: ['dumplings', 'French fries', 'steak'], a: 0, tip: '過年和家人吃 dumplings 水餃' },
      { t: 'mc', q: "I'd like a hamburger and some ___, please.", opts: ['French fries', 'soup', 'rice'], a: 0, tip: '漢堡＋薯條 French fries' },
      { t: 'mc', q: "It's seven o'clock in the morning. I'm hungry. I ___.", opts: ['have breakfast', 'go to bed', 'go home'], a: 0, tip: '早上肚子餓 → have breakfast' },
      { t: 'mc', q: 'Bye, teacher! See you! I ___ at four.', opts: ['go home', 'get up', 'have breakfast'], a: 0, tip: '跟老師說再見 → go home 回家' },
      { t: 'mc', q: 'Good night, Mom! I ___ at ten.', opts: ['go to school', 'go to bed', 'have lunch'], a: 1, tip: 'Good night 晚安 → go to bed' },
      { t: 'mc', q: 'Math and English! I do my ___ at seven.', opts: ['homework', 'breakfast', 'school'], a: 0, tip: 'do my homework 寫功課' },
      { t: 'spell', q: '聽聽看，拼出這個食物', say: 'pizza', a: 'pizza', tip: 'pi-zza：兩個 z' },
      { t: 'spell', q: '聽聽看，拼出這個食物', say: 'sandwiches', a: 'sandwiches', tip: 'sandwich 字尾是 ch，複數要加 es' },
      { t: 'spell', q: '聽聽看，拼出這個字', say: 'breakfast', a: 'breakfast', tip: 'break ＋ fast：ea 在這裡念 /ɛ/' },
      { t: 'order', q: '幫 Kevin 把一天排好順序', items: ['get up', 'have breakfast', 'go to school', 'have lunch', 'go home', 'do my homework', 'have dinner', 'go to bed'], tip: '早上 → 中午 → 晚上' },
      { t: 'mc', q: 'Where can you have dinner?', opts: ['restaurant', 'post office', 'bank'], a: 0, old: true, tip: 'restaurant 餐廳（5 下地點）' }
    ]},
    { ic: '🔊', zh: '發音', en: 'Phonics', name: '聲音冒險島', items: [
      { t: 'sort', hide: true, q: '只能用聽的！每個字是 /ɔɪ/ 還是 /aʊ/？', say: ['One. coin.', 'Two. boy.', 'Three. house.', 'Four. toy.', 'Five. cow.', 'Six. cloud.'], bins: ['/ɔɪ/ (oi, oy)', '/aʊ/ (ou, ow)'], words: [['coin', 0], ['boy', 0], ['house', 1], ['toy', 0], ['cow', 1], ['cloud', 1]], tip: 'coin、boy、toy 是 /ɔɪ/；house、cow、cloud 是 /aʊ/' },
      { t: 'mc', q: '聽聽看，b _ _ 要填什麼？', say: 'boy', opts: ['oi', 'oy'], a: 1, tip: '在字尾 → oy' },
      { t: 'mc', q: '聽聽看，c _ _ n 要填什麼？', say: 'coin', opts: ['oi', 'oy'], a: 0, tip: '在字中間 → oi' },
      { t: 'mc', q: '聽聽看，你聽到哪一個字？', say: 'house', opts: ['house', 'horse', 'hose'], a: 0, tip: 'house 的 ou 念 /aʊ/；horse 是 or' },
      { t: 'mc', q: '聽聽看，你聽到哪一個字？', say: 'cow', opts: ['cow', 'car', 'corn'], a: 0, tip: 'cow 的 ow 念 /aʊ/；car 是 ar、corn 是 or' },
      { t: 'sort', q: 'ow 有兩種念法！聽聽看分一分', bins: ['/aʊ/ 像 cow', '/oʊ/ 像 snow'], words: [['town', 0], ['brown', 0], ['slow', 1], ['bowl', 1]], old: true, tip: '/oʊ/ 的 ow 是 5 上學過的長音 o' },
      { t: 'tap', q: '點出所有 /ɔɪ/ 和 /aʊ/ 的字', say: 'The boy has a toy cow in his house.', sent: 'The boy has a toy cow in his house.', a: ['boy', 'toy', 'cow', 'house'], tip: 'boy、toy 是 /ɔɪ/；cow、house 是 /aʊ/' },
      { t: 'mc', q: '聽聽看，n _ _ se 要填什麼？', say: 'nurse', opts: ['er', 'ir', 'ur'], a: 2, old: true, tip: 'nurse 護士：ur（本學期 Unit 1）' },
      { t: 'mc', q: '聽聽看，f _ _ m 要填什麼？', say: 'farm', opts: ['ar', 'or'], a: 0, old: true, tip: 'farm 農場：ar（本學期 Unit 2）' },
      { t: 'read', q: '唸唸看！老師點到你，就大聲唸出來', words: ['coin', 'boy', 'toy', 'house', 'mouth', 'cow', 'town', 'nurse', 'bird', 'her', 'farm', 'corn'], sent: 'The boy has a toy cow in his house.', tip: 'oi、oy 念 /ɔɪ/；ou、ow 念 /aʊ/；er、ir、ur 念 /ɜːr/' }
    ]},
    { ic: '💬', zh: '句子', en: 'Sentences', name: '餐廳點餐', items: [
      { t: 'mc', q: '服務生問：What would you like to eat?', pic: '🧑‍🍳🍽️', opts: ["I'd like some noodles, please.", 'I like noodles.', 'Yes, please.'], a: 0, tip: "I'd like some ＋ 食物, please." },
      { t: 'mc', q: 'Would you like some soup?（客人摸著肚子搖頭）', pic: '🙅🥣', opts: ['Yes, please.', 'No, thank you.', "No, I'm not."], a: 1, tip: '不要的時候說 No, thank you.' },
      { t: 'mc', q: 'Would you like some rice?', pic: '🍚', opts: ['Yes, I do.', 'Yes, please.'], a: 1, tip: 'Would you like...? 要用 Yes, please. / No, thank you. 回答' },
      { t: 'order', q: '重組句子', items: ['What', 'would', 'you', 'like', 'to eat', '?'], join: ' ', tip: 'What would you like to eat?' },
      { t: 'mc', q: 'What time do you get up?', pic: '⏰ 6:30', opts: ['I get up at six thirty.', 'I get up on six thirty.', "It's six thirty."], a: 0, tip: '在幾點 → at ＋ 時間' },
      { t: 'mc', q: 'Do you have lunch at twelve?', pic: '🕧🍱', opts: ['Yes, I do.', "No, I don't. I have lunch at twelve thirty.", "No, I'm not."], a: 1, tip: '時鐘是 12:30，所以 No, I don\'t.' },
      { t: 'mc', q: 'I go to bed ( ___ ) ten.', pic: '🛌', opts: ['at', 'on', 'in'], a: 0, tip: '幾點鐘用 at' },
      { t: 'mc', q: 'Kevin ( ___ ) up at seven.', pic: '⏰', opts: ['get', 'gets'], a: 1, tip: '主詞是 he / she / Kevin，動詞要加 s' },
      { t: 'mc', q: 'How much is the steak?', pic: '🥩 $250', opts: ["It's 250 dollars.", "They're 250 dollars.", "It's 25 dollars."], a: 0, old: true, tip: 'How much is...? → It\'s ＋ 價錢（5 下）' },
      { t: 'mc', q: 'Kevin 牙痛。服務生問：Would you like some steak?', pic: '🦷😣', opts: ['Yes, please. I have a toothache.', 'No, thank you. I have a toothache.', "No, I don't. I have a fever."], a: 1, old: true, tip: '牙痛不能吃牛排 → No, thank you. I have a toothache.' },
      { t: 'mc', q: "客人回答 \"I'm from Japan.\"，他被問的是？", pic: '🇯🇵🙂', opts: ['Where are you from?', "What's wrong?", 'What would you like to eat?'], a: 0, old: true, tip: 'Where are you from? 你來自哪裡？（Unit 1）' },
      { t: 'mc', q: '服務生把餐點遞給客人時說？', pic: '🍽️👉', opts: ['Here you are.', 'Watch out!', "Sorry, I'm late."], a: 0, old: true, tip: 'Here you are. 拿去吧／給你（3 上）' }
    ]},
    { ic: '✏️', zh: '寫句子', en: 'Writing', name: '寫日記', items: [
      { t: 'write', q: '你幾點起床？', pic: '⏰', frame: 'I ________ ________ at ________.', model: 'I get up at ___.', tip: 'I get up at ＋ 時間.' },
      { t: 'write', q: '看圖，寫出 Kevin 吃早餐的時間（用 I 開頭）', pic: '🕢🍳', frame: 'I ________ ________ at ________ ________.', model: 'I have breakfast at seven thirty.', tip: '7:30 → seven thirty' },
      { t: 'write', q: '你是服務生，要問客人想吃什麼', pic: '🧑‍🍳', frame: 'What ________ you ________ to ________?', model: 'What would you like to eat?', tip: 'What would you like to eat?' },
      { t: 'write', q: '客人想點水餃，他要怎麼說？', pic: '🥟', frame: "________ like ________ ________, please.", model: "I'd like some dumplings, please.", tip: "I'd like some ＋ 食物, please." },
      { t: 'write', q: '媽媽問你要不要喝湯，但你不想要', pic: '🥣🙅', frame: 'No, ________ ________.', model: 'No, thank you.', tip: '禮貌地拒絕' },
      { t: 'write', q: '挑戰：寫兩句你星期六的作息，要有時間和食物', pic: '📅', frame: 'I ________ ________ at ________. I want ________ for ________.', model: 'I get up at nine. I want pizza for lunch.', old: true, tip: '可以用 4 下學過的 I want ___ for lunch.' }
    ]}
  ],
  reading: {
    name: '睡前閱讀大挑戰', passages: [
      { kind: '便條 Note', skill: 'Find Details 找出細節', title: "Mom's Note",
        skillTip: '問 Where 就找地點，問 What time 就找時間，問 What\'s wrong 就找症狀。',
        note: '筆記欄：把文章裡的「地點、時間、症狀」用三種顏色圈出來。',
        blocks: [
          { k: 'p', s: ['Hi Kevin,'] },
          { k: 'p', s: ["I'm going to the hospital with your grandmother.", 'She has a cold and a fever.'] },
          { k: 'p', s: ['Your sister has a toothache.', "She's in the bedroom."] },
          { k: 'p', s: ['Your dinner is in the kitchen: rice, soup, and dumplings.', 'Please give your sister some soup.'] },
          { k: 'p', s: ['Do your homework at seven.', 'Go to bed at ten.'] },
          { k: 'p', s: ['See you at nine thirty!'] },
          { k: 'p', s: ['Mom'] }
        ],
        qs: [
          { q: "What's wrong with Kevin's grandmother?", opts: ['She has a toothache.', 'She has a cold and a fever.', 'She has a headache.'], a: 1, ev: [2], tip: 'toothache 是妹妹，不是奶奶' },
          { q: "Does Kevin's sister have a stomachache?", opts: ['Yes, she does.', "No, she doesn't. She has a toothache."], a: 1, ev: [3], tip: 'Your sister has a toothache.' },
          { q: "Mom says, 'Please give your sister some soup.' Why soup, not dumplings?（為什麼）", opts: ['She has a toothache.', 'She has a fever.', "She doesn't like dumplings."], a: 0, ev: [3, 6], tip: '把「妹妹牙痛」和「給妹妹喝湯」兩句合起來想' },
          { q: 'Kevin is doing his homework at seven. Is Mom at home?', opts: ['Yes, she is.', "No, she's not. She's at the hospital."], a: 1, ev: [9, 1], tip: '媽媽 nine thirty 才回來，七點還在醫院' }
        ]},
      { kind: '菜單 Menu', skill: 'Take Notes 做筆記', title: 'Happy Breakfast Shop',
        skillTip: '把題目會用到的價錢圈起來，在筆記欄直接加加看。',
        note: '筆記欄：寫下 Amy 和 Kevin 點的東西和價錢，算出總共多少錢。',
        blocks: [
          { k: 'title', s: ['Happy Breakfast Shop（快樂早餐店）'] },
          { k: 'p', s: ['營業時間 6:00–11:00'] },
          { k: 'menu', s: ['🥪 sandwiches $40', '🍜 noodles $60', '🥣 soup $30', '🥟 dumplings $50', '🥛 soy milk $20', '☕ hot chocolate $35'] },
          { k: 'chat', s: ['Clerk（店員）: What would you like to eat?', "Amy: I'd like some sandwiches and soy milk, please.", 'Clerk: How about you?',
            "Kevin: I'd like some noodles, please.", 'Clerk: Would you like some hot chocolate?', 'Kevin: No, thank you. I have a toothache.'] }
        ],
        qs: [
          { q: "How much is Amy's breakfast?", opts: ['40 dollars', '60 dollars', '75 dollars'], a: 1, ev: [9, 2, 6], tip: 'sandwiches $40 ＋ soy milk $20 ＝ $60' },
          { q: 'Amy and Kevin have 100 dollars. Is it OK?（錢夠嗎）', opts: ['Yes. Their breakfast is 80 dollars.', 'No. Their breakfast is 120 dollars.', 'Yes. Their breakfast is 100 dollars.'], a: 1, ev: [9, 11], tip: 'Amy $60 ＋ Kevin noodles $60 ＝ $120，差 20 元' },
          { q: "Why doesn't Kevin want hot chocolate?（為什麼）", opts: ['He has a toothache.', 'He has a fever.', 'He has a cold.'], a: 0, ev: [13], tip: 'No, thank you. I have a toothache.' },
          { q: 'Jello gets up at eleven thirty. Can he have breakfast at the shop?', opts: ['Yes, he can.', "No, he can't."], a: 1, ev: [1], tip: '早餐店 11:00 就打烊了' }
        ]},
      { kind: '聊天訊息 Chat', skill: 'Question Words 疑問詞', title: 'Chat with Jello',
        skillTip: '先看題目的疑問詞：Where 問地點、How 問方式、What 問東西、Who 問人、What time 問時間。',
        note: '筆記欄：Where／How／What／Who／What time，各寫出它在問什麼。',
        blocks: [{ k: 'chat', s: [
          'Amy: Hi Jello! Where are you going?',
          "Jello: I'm going to the restaurant. It's my mother's birthday!",
          'Amy: Cool! How can you get there? By bike?',
          "Jello: No, we can't. It's rainy. We can get there by taxi.",
          'Amy: What would you like to eat?',
          "Jello: I'd like some steak and French fries. My mother would like some noodles. My father would like some dumplings.",
          'Amy: Have fun! What time do you go home?',
          "Jello: At nine o'clock."] }],
        qs: [
          { q: 'How can Jello get to the restaurant?', opts: ['by bike', 'by bus', 'by taxi'], a: 2, ev: [3], tip: 'Amy 猜 By bike?，但 Jello 說 No → by taxi' },
          { q: "Why can't they go by bike?（為什麼）", opts: ["It's rainy.", "It's hot.", "It's windy."], a: 0, ev: [3], tip: "It's rainy." },
          { q: 'Who would like some noodles?', opts: ['Jello', "Jello's mother", "Jello's father"], a: 1, ev: [5], tip: 'My mother would like some noodles.' },
          { q: "'___ would like some steak?' 'Jello.'（選出正確的疑問詞）", opts: ['Who', 'Where', 'What time'], a: 0, ev: [5], tip: '答案是「人」Jello → 用 Who 問' }
        ]},
      { kind: '海報 Poster', skill: 'Compare and Contrast 比較和對比', title: 'World Food Restaurant',
        skillTip: '把價錢從低排到高，最便宜、最貴的就一目了然。',
        note: '筆記欄：把五道菜的價錢從低到高排好。',
        blocks: [
          { k: 'title', s: ['World Food Restaurant（世界美食餐廳）'] },
          { k: 'menu', s: ['🇯🇵 Japan: noodles $120', '🇮🇳 India: rice $100', '🇺🇸 the USA: steak $250 / French fries $60', '🇹🇼 Taiwan: dumplings $80', '🇫🇷 France: soup $90'] },
          { k: 'p', s: ['營業時間 11:00–21:00，星期一公休', '交通方式：by bus（3 號公車）or by bike'] },
          { k: 'p', s: ['Mia is from India.', 'Yuki is from Japan.'] }
        ],
        qs: [
          { q: "It's Monday. Can Yuki have noodles at the restaurant?", opts: ['Yes, she can.', "No, she can't."], a: 1, ev: [6], tip: '星期一公休' },
          { q: 'Mia would like some food from her country. How much is it?', opts: ['80 dollars', '100 dollars', '120 dollars'], a: 1, ev: [8, 2], tip: 'Mia is from India → rice $100' },
          { q: "Yuki and Mia would like food from their countries. How much more is Yuki's food?（貴多少）", opts: ['20 dollars', '40 dollars', '120 dollars'], a: 0, ev: [1, 2, 9], tip: 'Japan noodles $120 − India rice $100 ＝ $20' },
          { q: "Look at Passage 3（翻回第 3 篇）. Jello's family would like steak, French fries, noodles, and dumplings. How much are they?", opts: ['430 dollars', '510 dollars', '560 dollars'], a: 1, ev: [1, 3, 4], tip: '250 ＋ 60 ＋ 120 ＋ 80 ＝ 510' }
        ]},
      { kind: '日記 Diary', skill: 'Story Map 故事地圖', title: "Kevin's Diary",
        skillTip: '用四格整理故事：誰？在哪裡？發生什麼問題？最後怎麼了？',
        note: '筆記欄：畫故事地圖四格 Who／Where／Problem／Ending。',
        blocks: [
          { k: 'title', s: ["Kevin's Diary — Sunday"] },
          { k: 'p', s: ['I get up at nine.', 'I have a headache and a runny nose.', "I'm sad."] },
          { k: 'chat', s: ["Mom: What's wrong, Kevin?", 'Me: I have a headache.', "I can't have breakfast."] },
          { k: 'p', s: ['We go to the hospital by car at ten.', 'The doctor is nice.', 'Is it a cold?', 'Yes, it is.'] },
          { k: 'p', s: ["At home, I'm sleeping in the bedroom.", 'Mom is cooking soup in the kitchen.', "I'd like some soup!", 'I have dinner at six.', 'I go to bed at eight thirty.'] }
        ],
        qs: [
          { q: 'Does Kevin have breakfast?', opts: ['Yes, he does.', "No, he doesn't."], a: 1, ev: [6], tip: "I can't have breakfast." },
          { q: "What's wrong with Kevin?", opts: ['He has a cold.', 'He has a stomachache.', 'He has a toothache.'], a: 0, ev: [10, 9], tip: '頭痛、流鼻水 → 醫生說 Is it a cold? Yes, it is.' },
          { q: "Story Map: What's Kevin's problem?（問題）", opts: ['He is sick.', 'He is late.', 'He is thirsty.'], a: 0, ev: [2], tip: 'Problem 就是故事裡發生的麻煩事' },
          { q: 'Why does Kevin go to bed at eight thirty?（為什麼這麼早睡）', opts: ['He has a cold.', "He's happy.", "He's thirsty."], a: 0, ev: [2, 10], tip: '今天是 Sunday，不用上學；他感冒了' }
        ]}
    ]
  }
}
};
