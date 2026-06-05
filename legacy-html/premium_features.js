/* Premium Features Support for Propet Islamic Kid Books Application */

// CSS Styles Injection
(function injectStyles() {
  const styles = `
    /* Premium Topbar Controls */
    .theme-toggles button {
      transition: all 0.2s ease;
    }
    .theme-toggles button:hover {
      background: rgba(255,255,255,0.2) !important;
      transform: translateY(-1px);
    }
    .theme-toggles button.active {
      background: #FFD700 !important;
      color: #000 !important;
      border-color: #FFD700 !important;
      box-shadow: 0 0 10px rgba(255,215,0,0.4);
    }
    
    /* Comfort Themes Overrides */
    body.theme-night {
      background: #060D24 !important;
      color: #E2E8F0 !important;
    }
    body.theme-night #bookScreen, body.theme-night .book-screen, body.theme-night .bscreen {
      background: #030818 !important;
    }
    body.theme-night .content, body.theme-night .nav, body.theme-night .pcontent, body.theme-night .pnav, body.theme-night .cover-body {
      background: #0A1128 !important;
      border-color: rgba(255,255,255,0.06) !important;
    }
    body.theme-night .ptitle, body.theme-night .story, body.theme-night .cover-h, body.theme-night .cover-p, body.theme-night .ptitle * {
      color: #F8FAFC !important;
    }
    body.theme-night .story, body.theme-night .pstory, body.theme-night .cover-p {
      color: #94A3B8 !important;
    }
    body.theme-night .tipbox, body.theme-night .ptip {
      background: #030818 !important;
      color: #A78BFA !important;
      border-color: #312E81 !important;
    }
    body.theme-night .hl {
      background: #1E1B4B !important;
      color: #FFD700 !important;
    }
    body.theme-night .pinfo {
      color: rgba(255,255,255,0.5) !important;
    }

    body.theme-sepia {
      background: #F4ECD8 !important;
      color: #4A3525 !important;
    }
    body.theme-sepia #bookScreen, body.theme-sepia .book-screen, body.theme-sepia .bscreen {
      background: #EFE6D0 !important;
    }
    body.theme-sepia .content, body.theme-sepia .nav, body.theme-sepia .pcontent, body.theme-sepia .pnav, body.theme-sepia .cover-body {
      background: #F9F3E6 !important;
      border-color: rgba(92,64,51,0.08) !important;
    }
    body.theme-sepia .ptitle, body.theme-sepia .story, body.theme-sepia .cover-h, body.theme-sepia .cover-p, body.theme-sepia .ptitle * {
      color: #4A3525 !important;
    }
    body.theme-sepia .story, body.theme-sepia .pstory, body.theme-sepia .cover-p {
      color: #5C4331 !important;
    }
    body.theme-sepia .tipbox, body.theme-sepia .ptip {
      background: #EFE6D0 !important;
      color: #7C5E43 !important;
      border-color: #D3C2B0 !important;
    }
    body.theme-sepia .hl {
      background: #EEDEB0 !important;
      color: #4A3525 !important;
    }
    body.theme-sepia .pinfo {
      color: rgba(92,64,51,0.6) !important;
    }

    /* Quiz Overlay Style */
    .quiz-overlay {
      position: fixed;
      inset: 0;
      background: rgba(6, 13, 36, 0.98);
      z-index: 10000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
      backdrop-filter: blur(15px);
      animation: qFadeIn 0.4s ease;
      color: white;
      font-family: 'Nunito', sans-serif;
    }
    @keyframes qFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .quiz-card {
      width: 100%;
      max-width: 480px;
      background: linear-gradient(180deg, #131A35, #080C1E);
      border: 2px solid rgba(255, 215, 0, 0.3);
      border-radius: 28px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.6);
      padding: 26px;
      text-align: center;
      position: relative;
      overflow: hidden;
      animation: qScaleIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    @keyframes qScaleIn {
      from { transform: scale(0.9) translateY(20px); opacity: 0; }
      to { transform: scale(1) translateY(0); opacity: 1; }
    }
    .quiz-title {
      font-family: 'Baloo 2', cursive;
      font-size: 26px;
      color: #FFD700;
      text-shadow: 0 0 15px rgba(255,215,0,0.3);
      margin-bottom: 6px;
    }
    .quiz-progress {
      font-size: 11px;
      color: rgba(255,255,255,0.4);
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 16px;
    }
    .quiz-question {
      font-size: 16px;
      font-weight: 700;
      color: white;
      line-height: 1.6;
      margin-bottom: 22px;
    }
    .quiz-options {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .quiz-opt-btn {
      font-family: 'Nunito', sans-serif;
      font-size: 13.5px;
      font-weight: 700;
      color: white;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 16px;
      padding: 12px 16px;
      cursor: pointer;
      transition: all 0.2s ease;
      text-align: left;
    }
    .quiz-opt-btn:hover {
      background: rgba(255,255,255,0.12);
      transform: translateY(-2px);
    }
    .quiz-opt-btn.correct {
      background: linear-gradient(135deg, #10B981, #059669) !important;
      border-color: #10B981 !important;
      box-shadow: 0 0 20px rgba(16,185,129,0.4);
      color: white !important;
    }
    .quiz-opt-btn.wrong {
      background: linear-gradient(135deg, #EF4444, #DC2626) !important;
      border-color: #EF4444 !important;
      box-shadow: 0 0 20px rgba(239,68,68,0.4);
      color: white !important;
    }
    .quiz-hint {
      font-size: 12px;
      color: #FBBF24;
      font-weight: 700;
      margin-top: 14px;
      padding: 10px;
      background: rgba(251,191,36,0.1);
      border-radius: 12px;
      border: 1px dashed rgba(251,191,36,0.3);
      line-height: 1.5;
      animation: qBounceIn 0.3s ease;
    }
    @keyframes qBounceIn {
      0% { transform: scale(0.9); opacity: 0; }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); opacity: 1; }
    }
    .quiz-next-btn {
      font-family: 'Baloo 2', cursive;
      font-size: 16px;
      padding: 10px 32px;
      background: linear-gradient(135deg, #FFD700, #FF8C42);
      color: white;
      border: none;
      border-radius: 50px;
      cursor: pointer;
      font-weight: 700;
      margin-top: 18px;
      box-shadow: 0 6px 15px rgba(255,140,66,0.3);
      transition: transform 0.2s;
    }
    .quiz-next-btn:hover {
      transform: scale(1.04);
    }
  `;
  const styleEl = document.createElement('style');
  styleEl.textContent = styles;
  document.head.appendChild(styleEl);
})();

// ============ TRIVIA QUIZ DATABASE ============
const MASTER_QUIZ_DATA = {
  // Jilid 1
  "Nabi Adam as.": [
    {q: "Siapa manusia pertama yang Allah ciptakan?", a: ["Nabi Idris as.", "Nabi Adam as.", "Nabi Nuh as."], c: 1, hint: "Beliau adalah bapak seluruh manusia! 🌍"},
    {q: "Apa nama pohon buah yang dilarang Allah di surga?", a: ["Pohon Kurma", "Pohon Khuldi", "Pohon Tin"], c: 1, hint: "Setan membujuk Adam dengan menyebut buah ini dapat membuat abadi."},
    {q: "Hari apakah ketika Nabi Adam diturunkan ke bumi?", a: ["Hari Jumat", "Hari Senin", "Hari Raya"], c: 0, hint: "Hari yang penuh keberkahan dan sayyidul ayyam (pemimpin hari)!"}
  ],
  "Nabi Idris as.": [
    {q: "Apa keahlian istimewa Nabi Idris as. yang pertama di dunia?", a: ["Membelah laut", "Menulis dengan pena", "Membangun bahtera"], c: 1, hint: "Ilmu mencatat ini menjadi warisan terbesar bagi tulisan modern! ✍️"},
    {q: "Di langit ke berapa Nabi Idris as. diangkat Allah dalam keadaan hidup?", a: ["Langit Pertama", "Langit Keempat", "Langit Ketujuh"], c: 1, hint: "Nabi Muhammad bertemu beliau di langit ini saat peristiwa Isra' Mi'raj."},
    {q: "Siapakah cicit sholeh dari Nabi Idris as.?", a: ["Nabi Adam as.", "Nabi Nuh as.", "Nabi Ibrahim as."], c: 1, hint: "Nabi yang membangun bahtera raksasa mengarungi banjir dahsyat!"}
  ],
  "Nabi Nuh as.": [
    {q: "Berapa tahun lamanya Nabi Nuh as. berdakwah menyeru kaumnya?", a: ["950 Tahun", "100 Tahun", "50 Tahun"], c: 0, hint: "Nabi Nuh berdakwah dengan sabar yang luar biasa hampir seribu tahun!"},
    {q: "Apa nama gunung tempat berlabuhnya bahtera Nabi Nuh as.?", a: ["Gunung Sinai", "Gunung Judi", "Gunung Uhud"], c: 1, hint: "Setelah 150 hari berlayar di atas banjir dahsyat, air pun surut dan berlabuh di sini."},
    {q: "Siapakah putra Nabi Nuh as. yang tenggelam karena menolak beriman?", a: ["Sam", "Kan'an (Yam)", "Ham"], c: 1, hint: "Dia menolak naik kapal dan memilih berlindung di atas gunung."}
  ],
  "Nabi Hud as.": [
    {q: "Kepada kaum kuat dan sombong manakah Nabi Hud as. diutus?", a: ["Kaum 'Ad", "Kaum Tsamud", "Kaum Madyan"], c: 0, hint: "Kaum ini tinggal di Yaman dan pandai memahat tiang-tiang bangunan megah."},
    {q: "Azab dahsyat apa yang diturunkan Allah untuk membinasakan mereka?", a: ["Banjir bandang", "Angin kencang sedingin es selama 7 malam 8 hari", "Hujan api belerang"], c: 1, hint: "Awan hitam yang disangka awan hujan ternyata membawa angin kencang mematikan."},
    {q: "Ke daerah manakah Nabi Hud as. dan orang beriman hijrah setelah azab?", a: ["Hadramaut (Yaman)", "Kota Makkah", "Negara Mesir"], c: 0, hint: "Mereka memulai hidup baru yang damai dan sholeh di wilayah selatan Yaman."}
  ],
  "Nabi Shaleh as.": [
    {q: "Apa mukjizat ajaib yang diberikan Allah kepada Nabi Shaleh as.?", a: ["Tongkat jadi ular", "Unta betina keluar dari belahan batu gunung", "Membelah lautan"], c: 1, hint: "Unta ajaib yang air susunya cukup diminum seluruh kaum Tsamud."},
    {q: "Apa kesalahan besar kaum Tsamud yang membuat Allah murka?", a: ["Membunuh/menyembelih unta betina mukjizat", "Merusak bangunan istana", "Pergi ke kota lain"], c: 0, hint: "Orang-orang jahat menyembelih unta itu meski sudah dilarang keras."},
    {q: "Bagaimana Allah menghukum kaum Tsamud yang durhaka?", a: ["Suara petir menggelegar dahsyat yang memecahkan jantung mereka", "Banjir bandang", "Kekeringan panjang"], c: 0, hint: "Hukuman datang berupa guncangan bumi dan suara petir yang sangat mengerikan."}
  ],
  "Nabi Ibrahim as.": [
    {q: "Apa mukjizat yang diberikan Allah saat Ibrahim dibakar Raja Namrud?", a: ["Api menjadi padam", "Api terasa dingin dan menyelamatkan", "Beliau terbang ke langit"], c: 1, hint: "Allah berfirman: 'Wahai api! Jadilah dingin dan keselamatan bagi Ibrahim!'"},
    {q: "Siapa putra Nabi Ibrahim yang ikhlas hendak dikurbankan?", a: ["Nabi Ismail as.", "Nabi Ishaq as.", "Nabi Ya'qub as."], c: 0, hint: "Putra sholeh yang air Zamzam memancar dari tumit kakinya saat bayi."},
    {q: "Bangunan suci apa yang dibangun Ibrahim bersama putranya di Makkah?", a: ["Ka'bah", "Masjidil Aqsa", "Masjid Nabawi"], c: 0, hint: "Kiblat umat Islam sedunia saat shalat."}
  ],
  "Nabi Luth as.": [
    {q: "Siapakah paman mulia dari Nabi Luth as.?", a: ["Nabi Ibrahim as.", "Nabi Nuh as.", "Nabi Ismail as."], c: 0, hint: "Nabi Luth as. beriman dan berhijrah bersama pamannya yang tidak mempan dibakar api."},
    {q: "Bagaimana Allah menghukum penduduk kota Sodom kaum Nabi Luth?", a: ["Banjir bandang", "Hujan batu belerang panas dan tanah dibalikkan", "Angin badai sedingin es"], c: 1, hint: "Siksa mengerikan akibat kemaksiatan kaum Sodom yang melampaui batas."},
    {q: "Siapakah di antara keluarga Nabi Luth yang ikut tertimpa azab?", a: ["Putri-putrinya", "Istri beliau yang munafik", "Ayah kandungnya"], c: 1, hint: "Ia berkhianat dengan membocorkan rahasia tamu mulia Nabi Luth kepada kaum durhaka."}
  ],

  // Jilid 2
  "Nabi Ismail as.": [
    {q: "Air suci apakah yang memancar dari bawah kaki bayi Ismail?", a: ["Air Zamzam", "Air Nil", "Air Kautsar"], c: 0, hint: "Air berkah yang tiada pernah kering hingga hari kiamat. 💧"},
    {q: "Hewan apa yang diturunkan Allah untuk menggantikan Ismail saat kurban?", a: ["Seekor unta emas", "Seekor domba (kibas) gemuk dari surga", "Seekor sapi jantan"], c: 1, hint: "Allah menggantinya dengan sembelihan yang besar dari surga."},
    {q: "Siapa nama ibunda sholehah dari Nabi Ismail as.?", a: ["Siti Hajar", "Siti Sarah", "Siti Aminah"], c: 0, hint: "Istri Nabi Ibrahim yang berlari antara bukit Shafa dan Marwah mencari air."}
  ],
  "Nabi Ishaq as.": [
    {q: "Siapakah ibunda mulia dari Nabi Ishaq as.?", a: ["Siti Sarah", "Siti Hajar", "Siti Maryam"], c: 0, hint: "Istri pertama Nabi Ibrahim yang melahirkan Ishaq di usia sangat senja."},
    {q: "Siapa nabi penerus sholeh yang merupakan putra dari Nabi Ishaq?", a: ["Nabi Ya'qub as.", "Nabi Yusuf as.", "Nabi Musa as."], c: 0, hint: "Beliau bergelar 'Israel' yang menjadi bapak keturunan Bani Israel."},
    {q: "Kabar gembira tentang kelahiran Ishaq disampaikan langsung oleh...?", a: ["Para Malaikat utusan Allah", "Raja Namrud", "Masyarakat Makkah"], c: 0, hint: "Tamu-tamu mulia yang hendak pergi menghukum kaum Nabi Luth singgah membawakan kabar ini."}
  ],
  "Nabi Ya'qub as.": [
    {q: "Siapakah nama putra kesayangan Nabi Ya'qub as. yang sangat tampan?", a: ["Nabi Yusuf as.", "Nabi Ismail as.", "Nabi Binyamin"], c: 0, hint: "Putra yang dibuang kakak-kakaknya ke dalam sumur tua karena dengki."},
    {q: "Apa arti gelar kehormatan 'Israel' yang disandang Nabi Ya'qub?", a: ["Hamba Allah (Abdullah)", "Kekasih Allah", "Juru Bicara Allah"], c: 0, hint: "Gelar suci yang bermakna hamba pilihan Allah SWT."},
    {q: "Mengapa mata Nabi Ya'qub as. sempat menjadi buta?", a: ["Karena menangis sedih merindukan Yusuf yang hilang", "Sejak lahir", "Terkena racun musuh"], c: 0, hint: "Kesedihan mendalam yang tersimpan rapi, hingga matanya pulih saat mencium baju Yusuf."}
  ],
  "Nabi Yusuf as.": [
    {q: "Mimpi apa yang dialami Yusuf kecil tentang takdir masa depannya?", a: ["Matahari, bulan, dan 11 bintang bersujud padanya", "Terbang ke surga", "Menjadi raja Mesir langsung"], c: 0, hint: "Lambang ayah, ibu, dan saudara-saudaranya yang kelak menghormati kemuliannya."},
    {q: "Kemampuan hebat apa yang Allah anugerahkan kepada Yusuf di penjara?", a: ["Menafsirkan mimpi", "Mengeluarkan air dari jemari", "Membaca pikiran orang"], c: 0, hint: "Ilmu menafsirkan mimpi inilah yang menyelamatkan Mesir dari kelaparan 7 tahun."},
    {q: "Bagaimana cara mata ayah Yusuf pulih kembali dari kebutaan?", a: ["Diusap dengan baju gamis Yusuf", "Diberi air Zamzam", "Berdoa semalaman"], c: 0, hint: "Baju penuh kenangan Yusuf diusapkan ke wajah ayahnya dan langsung sembuh!"}
  ],
  "Nabi Ayyub as.": [
    {q: "Sifat mulia apakah yang membuat Nabi Ayyub as. dipuji Allah di Al-Qur'an?", a: ["Kekuatan berperang", "Kesabaran tiada banding menghadapi ujian sakit & miskin", "Ketampanan wajah"], c: 1, hint: "Beliau tidak pernah mengeluh meski kehilangan harta, anak, dan kesehatan selama 18 tahun!"},
    {q: "Bagaimana cara Nabi Ayyub sembuh dari sakit kulit yang parah?", a: ["Mandi dari mata air yang memancar setelah menghentakkan kakinya", "Pergi ke tabib istana", "Minum madu hutan"], c: 0, hint: "Perintah Allah: 'Hentakkanlah kakimu; inilah air yang sejuk untuk mandi dan minum.'"},
    {q: "Siapa istri sholehah setia yang merawat Nabi Ayyub dengan sabar?", a: ["Rahmah", "Siti Hajar", "Khadijah"], c: 0, hint: "Cucu dari Nabi Yusuf as. yang setia menemani di kala suka dan duka."}
  ],
  "Nabi Syuaib as.": [
    {q: "Kecurangan buruk apa yang sering dilakukan kaum Madyan saat berdagang?", a: ["Mengurangi takaran dan timbangan", "Menjual barang palsu", "Menimbun makanan basi"], c: 0, hint: "Mereka curang dalam jual beli demi mencari untung kotor di dunia."},
    {q: "Apa julukan mulia Nabi Syuaib karena kepintarannya berdakwah?", a: ["Khatibul Anbiya (Juru Bicara Para Nabi)", "Kalimullah", "Khalilullah"], c: 0, hint: "Nabi dengan susunan kata dakwah yang paling fasih dan menyentuh hati."},
    {q: "Azab apa yang membinasakan kaum Madyan yang keras kepala?", a: ["Banjir lumpur panas", "Gempa dahsyat dan suara guntur yang mematikan", "Hujan es tajam"], c: 1, hint: "Siksaan berupa awan hitam yang membakar disusul guncangan bumi yang dahsyat."}
  ],
  "Nabi Musa as.": [
    {q: "Siapa nama raja Mesir kejam yang mengaku dirinya sebagai tuhan?", a: ["Raja Namrud", "Raja Firaun", "Raja Jalut"], c: 1, hint: "Raja yang akhirnya tenggelam di Laut Merah bersama pasukannya."},
    {q: "Laut apakah yang terbelah saat Nabi Musa memukulkan tongkatnya?", a: ["Laut Merah", "Laut Mati", "Laut Hitam"], c: 0, hint: "Laut terbelah menjadi 12 jalan kering menyelamatkan Bani Israel."},
    {q: "Apa mukjizat tangan Nabi Musa as. saat dikeluarkan dari bajunya?", a: ["Mengeluarkan air bersih", "Tangan memancarkan cahaya putih yang menyilaukan", "Tangan menjadi besi"], c: 1, hint: "Tanda kekuasaan Allah yang indah sebagai penerang dakwah."}
  ],
  "Nabi Harun as.": [
    {q: "Siapakah Nabi Harun as. bagi Nabi Musa as.?", a: ["Kakak kandung sekaligus pendamping dakwahnya", "Muridnya", "Ayah angkatnya"], c: 0, hint: "Saudara setia yang mendampinginya menghadap Firaun karena fasih bicaranya."},
    {q: "Sifat bicara Harun yang membuatnya dipilih menjadi nabi pembantu Musa adalah?", a: ["Fasih, jujur, dan berlidah lancar", "Suara menggelegar menakutkan", "Bicara dengan bahasa asing"], c: 0, hint: "Kemampuan berbicara yang lembut dan meyakinkan kaum Bani Israel."},
    {q: "Patung hewan apa yang dibuat Samiri untuk menyesatkan Bani Israel?", a: ["Anak Sapi Emas", "Kuda Terbang", "Unta Raksasa"], c: 0, hint: "Patung yang bisa mengeluarkan suara akibat hembusan angin."}
  ],

  // Jilid 3
  "Nabi Dzulkifli as.": [
    {q: "Siapakah nama asli dari Nabi Dzulkifli as.?", a: ["Basyar", "Mutawasylih", "Yasa"], c: 0, hint: "Putra dari Nabi Ayyub as. yang sholeh."},
    {q: "Mengapa beliau diberi gelar 'Dzulkifli' yang berarti pemilik kesanggupan?", a: ["Sanggup memimpin rakyat, berpuasa siang hari, shalat malam, dan tidak pernah marah", "Sanggup mengangkat besi", "Sanggup membelah lautan"], c: 0, hint: "Beliau menyanggupi syarat ujian dari raja shaleh terdahulu dengan sempurna."},
    {q: "Siapakah nama raja shaleh yang digantikan kepemimpinannya oleh Dzulkifli?", a: ["Raja Ilyasa as.", "Raja Daud as.", "Raja Sulaiman as."], c: 0, hint: "Nabi pendahulu yang mendidik Dzulkifli as. menjadi pemimpin adil."}
  ],
  "Nabi Daud as.": [
    {q: "Kitab suci apakah yang diturunkan Allah kepada Nabi Daud as.?", a: ["Kitab Taurat", "Kitab Zabur", "Kitab Injil"], c: 1, hint: "Kitab suci yang berisi kumpulan pujian dan zikir yang sangat indah kepada Allah."},
    {q: "Raksasa zalim manakah yang dikalahkan Daud muda menggunakan ketapel?", a: ["Raja Jalut (Goliath)", "Raja Namrud", "Firaun"], c: 0, hint: "Kemenangan Daud dalam barisan tentara Thalut yang melambungkan namanya."},
    {q: "Mukjizat apa yang diberikan Allah pada jemari tangan Nabi Daud?", a: ["Membelah bulan", "Dapat melunakkan dan membentuk besi keras tanpa dibakar", "Memancarkan air"], c: 1, hint: "Beliau membuat baju zirah perang yang sangat kuat dan ringan dengan tangan kosong."}
  ],
  "Nabi Sulaiman as.": [
    {q: "Ratu manakah yang beriman masuk Islam setelah melihat keagungan istana Sulaiman?", a: ["Ratu Balqis", "Ratu Zulaikha", "Ratu Cleopatra"], c: 0, hint: "Pemimpin dari Kerajaan Saba' yang memiliki takhta singgasana megah."},
    {q: "Golongan makhluk apakah yang tunduk bekerja di bawah perintah tentara Sulaiman?", a: ["Malaikat, manusia, dan jin", "Jin, manusia, hewan, dan angin", "Raksasa dan naga"], c: 1, hint: "Nabi yang menguasai kerajaan terbesar yang bisa mengerti bahasa semut dan burung Hud-Hud."},
    {q: "Hewan kecil apakah yang pasukannya diselamatkan Sulaiman agar tidak terinjak?", a: ["Pasukan Semut", "Pasukan Lebah", "Pasukan Belalang"], c: 0, hint: "Mendengar suara ratu semut, Sulaiman tersenyum dan memerintahkan pasukannya berhati-hati."}
  ],
  "Nabi Ilyas as.": [
    {q: "Berhala patung emas besar manakah yang disembah kaum Nabi Ilyas?", a: ["Berhala Ba'al", "Berhala Wadd", "Berhala Uzza"], c: 0, hint: "Kaum Finisia kuno di Ba'labak menyembah patung ini."},
    {q: "Berapa tahun kekerigan yang Allah datangkan menguji kaum Nabi Ilyas?", a: ["1 Tahun", "3 Tahun", "7 Tahun"], c: 1, hint: "Hukuman akibat mereka tidak mau bertobat menyembah Allah."},
    {q: "Siapakah cicit sholeh yang dididik Nabi Ilyas meneruskan dakwahnya?", a: ["Nabi Ilyasa as.", "Nabi Yunus as.", "Nabi Yahya as."], c: 0, hint: "Nabi sholeh yang menemaninya bersembunyi di dalam gua."}
  ],
  "Nabi Ilyasa as.": [
    {q: "Nabi siapakah yang mengasuh dan mendidik Ilyasa sejak kecil?", a: ["Nabi Ilyas as.", "Nabi Daud as.", "Nabi Zakaria as."], c: 0, hint: "Ilyasa disembuhkan dari sakit parah oleh nabi ini dan diangkat menjadi anak angkatnya."},
    {q: "Apa mukjizat penyembuhan yang Allah tunjukkan melalui Nabi Ilyasa?", a: ["Menyembuhkan kebutaan", "Menyembuhkan penyakit kusta dengan izin Allah", "Menghidupkan orang mati"], c: 1, hint: "Tanda kekuasaan Allah memuliakan nabi pelanjut dakwah Bani Israel."},
    {q: "Apa pesan keteladanan terbesar dari kepemimpinan Nabi Ilyasa as.?", a: ["Sabar menjaga persatuan rakyat secara adil dan makmur", "Membuat baju zirah besi", "Berlayar di laut"], c: 0, hint: "Beliau memimpin Bani Israel dengan keadilan penuh setelah wafatnya Nabi Ilyas."}
  ],
  "Nabi Yunus as.": [
    {q: "Ikan raksasa apakah yang menelan Nabi Yunus saat terlempar ke laut?", a: ["Ikan Paus Raksasa (Nun)", "Ikan Hiu Raksasa", "Ikan Lumba-lumba"], c: 0, hint: "Ikan besar yang diperintahkan Allah menjaga Yunus tanpa merusak tubuhnya."},
    {q: "Doa pengakuan dosa indah apa yang dibaca Yunus di dalam perut ikan?", a: ["Laa ilaaha illa anta subhanaka inni kuntu minaz zhalimin", "Alhamdulillah wa syukrulillah", "Lahaula wala quwwata illa billah"], c: 0, hint: "Doa tauhid penyesalan mendalam yang langsung mengetuk pintu Arsy."},
    {q: "Apa keajaiban yang terjadi di kota Ninawa kaum Nabi Yunus?", a: ["Seluruh penduduk kota bertobat massal dan beriman kepada Allah", "Kota hancur diterpa banjir", "Munculnya kekeringan"], c: 0, hint: "Satu-satunya kaum nabi yang seluruh penduduknya bertobat sehingga diselamatkan dari azab."}
  ],
  "Nabi Zakaria as.": [
    {q: "Siapa nama putri sholehah suci yang dirawat Zakaria di Baitul Maqdis?", a: ["Maryam binti Imran", "Fatimah Az-Zahra", "Khadijah"], c: 0, hint: "Ibunda dari Nabi Isa as. yang selalu mendapat makanan dari surga di mihrabnya."},
    {q: "Mukjizat kelahiran anak apa yang dialami Zakaria di usia sangat senja?", a: ["Lahirnya Nabi Yahya as. dari istri yang mandul & usia tua", "Beliau melahirkan bayi", "Lahirnya anak kembar tiga"], c: 0, hint: "Doa tulus tanpa putus asa di mihrab mengabulkan kehadiran penerus dakwah."},
    {q: "Apa tanda kemukjizatan yang Allah berikan saat istri Zakaria hamil?", a: ["Tidak bisa berbicara dengan manusia selama 3 hari kecuali dengan isyarat", "Tangan bercahaya", "Tidak lapar setahun"], c: 0, hint: "Tanda nyata kehamilan istrinya yang mandul terwujud dengan izin Allah."}
  ],
  "Nabi Yahya as.": [
    {q: "Siapakah ayah kandung sholeh dari Nabi Yahya as.?", a: ["Nabi Zakaria as.", "Nabi Isa as.", "Nabi Harun as."], c: 0, hint: "Nabi yang merawat Maryam di Baitul Maqdis."},
    {q: "Sifat mulia apakah yang menonjol pada diri Yahya sejak masa kecil?", a: ["Kecerdasan luar biasa, rasa kasih sayang tinggi, dan zuhud", "Keberanian memimpin perang", "Fisik yang kekar"], c: 0, hint: "Beliau sangat penyayang binatang dan gemar beribadah sejak balita."},
    {q: "Apa makanan zuhud sederhana yang dimakan Yahya di hutan?", a: ["Daging rusa", "Daun-daun herbal dan madu hutan", "Roti gandum istana"], c: 1, hint: "Makanan alami yang menopang kehidupan zuhudnya dari kesenangan dunia."}
  ],
  "Nabi Isa as.": [
    {q: "Siapakah nama ibunda suci dari Nabi Isa as. yang melahirkan tanpa suami?", a: ["Siti Maryam", "Siti Hawa", "Siti Sarah"], c: 0, hint: "Wanita termulia pengabdi Baitul Maqdis yang suci."},
    {q: "Apa mukjizat pertama Nabi Isa as. yang membela kehormatan ibunya?", a: ["Bisa berbicara lancar membela ibunya saat masih bayi dalam ayunan", "Menyembuhkan kusta", "Menurunkan makanan dari langit"], c: 0, hint: "Bayi Isa berkata: 'Sesungguhnya aku hamba Allah. Dia memberiku Al-Kitab dan menjadikanku nabi.'"},
    {q: "Kitab suci apakah yang diturunkan Allah kepada Nabi Isa as.?", a: ["Kitab Injil", "Kitab Taurat", "Kitab Zabur"], c: 0, hint: "Kitab suci petunjuk bagi Bani Israel sebelum kedatangan Al-Qur'an."}
  ],
  "Nabi Muhammad ﷺ": [
    {q: "Mukjizat terbesar abadi sepanjang masa yang diberikan kepada Rasulullah adalah?", a: ["Kitab Suci Al-Qur'an", "Mengeluarkan air dari sela jemari", "Membelah bulan"], c: 0, hint: "Mukjizat ilmu dan petunjuk hidup bagi seluruh umat manusia hingga kiamat."},
    {q: "Gelar apakah yang diberikan kaum Quraisy karena kejujuran beliau?", a: ["Al-Amin (Yang Terpercaya)", "Al-Faruq", "As-Siddiq"], c: 0, hint: "Sejak usia muda beliau tidak pernah berbohong sekalipun."},
    {q: "Perjalanan agung menjemput shalat lima waktu ke langit ketujuh disebut?", a: ["Isra' Mi'raj", "Fathu Makkah", "Hijrah Madinah"], c: 0, hint: "Perjalanan semalam dari Masjidil Haram ke Masjidil Aqsa lalu naik ke Sidratul Muntaha."}
  ],

  // Sahabat Jilid 1
  "Abu Bakar As-Shiddiq": [
    {q: "Apa makna gelar 'As-Shiddiq' yang disandang Abu Bakar?", a: ["Yang membenarkan ucapan Nabi tanpa ragu sedikit pun", "Panglima Perang Terhebat", "Penulis Wahyu Utama"], c: 0, hint: "Beliau langsung membenarkan peristiwa Isra' Mi'raj saat orang lain meragukannya."},
    {q: "Gua manakah yang menjadi tempat sembunyi Abu Bakar bersama Nabi saat hijrah?", a: ["Gua Hira", "Gua Tsur", "Gua Uhud"], c: 1, hint: "Gua tempat laba-laba dan burung merpati membuat sarang melidungi mereka dari kejaran kafir."},
    {q: "Jasa besar kepeloporan Abu Bakar saat menjadi Khalifah pertama adalah?", a: ["Mengumpulkan dan membukukan lembaran-lembaran Al-Qur'an", "Membuat dinar emas", "Membangun armada laut"], c: 0, hint: "Atas usul Umar, dikumpulkan karena banyak penghafal Quraisy gugur syahid."}
  ],
  "Umar bin Khattab": [
    {q: "Gelar 'Al-Faruq' yang disandang Umar bin Khattab berarti?", a: ["Pemisah antara yang benar dan yang salah", "Kekasih Allah", "Pemilik ilmu luas"], c: 0, hint: "Islam menjadi kuat dan berani berdakwah terang-terangan setelah Umar masuk Islam."},
    {q: "Penanggalan kalender Islam apakah yang resmi didirikan di era Umar?", a: ["Kalender Masehi", "Kalender Hijriah", "Kalender Syamsiah"], c: 1, hint: "Memulai perhitungan tahun dari peristiwa hijrahnya Nabi ke Madinah."},
    {q: "Bagaimana cara Umar memasuki Yerusalem saat kota itu dibebaskan?", a: ["Naik kereta kencana mewah", "Berjalan kaki menuntun unta yang dinaiki pembantunya bergantian", "Dikawal ketat 1000 pasukan berkuda"], c: 1, hint: "Keadilan dan kesederhanaan luar biasa yang membuat pendeta Romawi takjub menangis."}
  ],
  "Utsman bin Affan": [
    {q: "Gelar Dzun Nurain yang disematkan kepada Utsman berarti?", a: ["Pemilik Dua Cahaya", "Pemimpin yang Dermawan", "Ahli Ibadah"], c: 0, hint: "Beliau menikahi dua putri Rasulullah ﷺ: Ruqayyah dan Ummu Kultsum secara bergantian."},
    {q: "Sumur milik orang Yahudi apakah yang dibeli Utsman untuk diwakafkan gratis?", a: ["Sumur Raumah", "Sumur Zamzam", "Sumur Madyan"], c: 0, hint: "Tindakan dermawan luar biasa membeli sumur mahal agar seluruh muslimin bisa mengambil air bebas."},
    {q: "Standarisasi mushaf Al-Qur'an yang kita baca hari ini disebut mushaf?", a: ["Mushaf Utsmani", "Mushaf Umari", "Mushaf Madani"], c: 0, hint: "Penyatuan bacaan Al-Qur'an ke dalam satu dialek resmi yang digandakan ke penjuru dunia."}
  ],
  "Ali bin Abi Thalib": [
    {q: "Apa hubungan kekerabatan Ali bin Abi Thalib dengan Nabi Muhammad ﷺ?", a: ["Sepupu sekaligus menantu Nabi", "Paman kandung", "Juru tulis utama"], c: 0, hint: "Putra dari Abu Thalib yang menikahi putri tercinta Nabi: Fatimah Az-Zahra ra."},
    {q: "Aksi kepahlawanan berani apakah yang dilakukan Ali saat malam hijrah Nabi?", a: ["Tidur di tempat tidur Nabi memakai selimut beliau mengecoh kepungan kafir", "Menyerang kepungan kafir sendirian", "Membawa unta cadangan"], c: 0, hint: "Tindakan mempertaruhkan nyawa di hadapan para pembunuh Quraisy."},
    {q: "Apa gelar julukan Nabi kepada Ali karena kecerdasannya?", a: ["Babul Ilmi (Gerbang Ilmu)", "Pedang Allah", "Singa Padang Pasir"], c: 0, hint: "Nabi bersabda: 'Aku adalah kota ilmu dan Ali adalah gerbangnya!'" }
  ],
  "Bilal bin Rabah": [
    {q: "Siapakah Bilal bin Rabah dalam sejarah emas Islam?", a: ["Muadzin (penyeru azan) pertama Islam", "Panglima perang terhebat", "Juru tulis khusus"], c: 0, hint: "Sahabat bersuara indah merdu pilihan Rasulullah ﷺ."},
    {q: "Siksaan berat apa yang dialami Bilal dari majikannya Umayyah di Makkah?", a: ["Dada ditindih batu hitam besar yang sangat panas di pasir terik gurun", "Dimasukkan sumur kering", "Diusir tanpa makanan"], c: 0, hint: "Siksaan kejam agar melepas keislamannya, namun Bilal tetap tegar beriman."},
    {q: "Kata indah tauhid apakah yang diucapkan Bilal berulang kali saat disiksa?", a: ["Ahad! Ahad! (Maha Esa!)", "Allahu Akbar!", "Laa Ilaaha Illallah!"], c: 0, hint: "Keyakinan kokoh bahwa tuhan hanya satu."}
  ],
  "Salman Al-Farisi": [
    {q: "Dari negeri manakah asal sahabat Salman Al-Farisi?", a: ["Persia (Iran)", "Romawi (Italia)", "Yaman"], c: 0, hint: "Sahabat pengembara pencari nabi sejati melintasi berbagai benua."},
    {q: "Taktik perang cerdas apakah yang diusulkan Salman di Perang Khandaq?", a: ["Menggali parit raksasa melingkari batas terbuka Madinah", "Membuat ketapel raksasa", "Serangan malam mendadak"], c: 0, hint: "Taktik pertahanan benteng parit yang tidak dikenal bangsa Arab sebelumnya."},
    {q: "Pencarian hidup terbesar Salman sebelum memeluk Islam adalah?", a: ["Mencari kebenaran sejati dan nabi terakhir", "Mencari harta melimpah", "Mencari kedudukan menteri"], c: 0, hint: "Beliau kabur dari ayahnya pendeta Majusi demi mencari petunjuk agama yang benar."}
  ],
  "Khadijah binti Khuwailid": [
    {q: "Siapakah ibunda Khadijah ra. bagi Rasulullah ﷺ?", a: ["Istri pertama dan orang pertama di bumi yang masuk Islam", "Ibu asuh masa kecil", "Putri tertua beliau"], c: 0, hint: "Wanita termulia pendamping setia awal mula turunnya wahyu di Gua Hira."},
    {q: "Bagaimana Khadijah menyokong perjuangan dakwah Nabi Muhammad ﷺ?", a: ["Menyumbangkan seluruh kekayaan, ketenangan, jiwa & raganya", "Memimpin batalion perang", "Mengajar menulis di Madinah"], c: 0, hint: "Khadijah menenangkan ketakutan Nabi dan mendermakan kekayaannya tanpa sisa."},
    {q: "Salam istimewa langsung dari siapakah yang dibawa Jibril untuk Khadijah?", a: ["Salam langsung dari Allah SWT", "Salam dari para bidadari surga", "Salam dari malaikat Mikail"], c: 0, hint: "Malaikat Jibril membawakan kabar gembira istana di surga dari mutiara indah."}
  ],
  "Aisyah binti Abu Bakar": [
    {q: "Ibunda Aisyah ra. adalah putri tercinta dari sahabat agung...?", a: ["Abu Bakar As-Shiddiq", "Umar bin Khattab", "Utsman bin Affan"], c: 0, hint: "Sahabat terdekat Nabi dan khalifah pertama."},
    {q: "Gelar kehormatan agung apakah yang disandang oleh Aisyah ra.?", a: ["Ummul Mukminin (Ibu Orang Beriman)", "Sayyidatun Nisa", "Babul Ilmi"], c: 0, hint: "Gelar suci bagi seluruh istri-istri Nabi Muhammad ﷺ."},
    {q: "Kontribusi ilmu terbesar Aisyah bagi umat setelah wafatnya Rasulullah adalah?", a: ["Meriwayatkan ribuan hadits ilmu dan hukum dari Rasulullah", "Menjadi panglima militer", "Membukukan mushaf baru"], c: 0, hint: "Beliau adalah guru besar wanita rujukan hukum fikih para sahabat."}
  ],

  // Fallback default quiz
  "Default": [
    {q: "Siapakah Tuhan Pencipta alam semesta?", a: ["Malaikat", "Allah SWT", "Manusia"], c: 1, hint: "Tuhan yang Maha Esa, tiada tuhan selain Dia."},
    {q: "Kitab suci terakhir umat Islam adalah?", a: ["Al-Qur'an", "Taurat", "Injil"], c: 0, hint: "Kitab yang diturunkan kepada Nabi Muhammad ﷺ."},
    {q: "Apa nama agama yang dibawa para nabi pilihan Allah?", a: ["Agama Islam", "Agama Majusi", "Agama Kuno"], c: 0, hint: "Agama keselamatan berserah diri hanya kepada Allah."}
  ]
};

// Extracted from Perang Islam and other story pages
const PERANG_QUIZ_DATA = {
  "Perang Badar": [
    {q: "Berapakah jumlah pasukan muslim di Perang Badar?", a: ["313 Orang", "1000 Orang", "10.000 Orang"], c: 0, hint: "Jumlah yang sangat sedikit mengalahkan pasukan musuh yang berjumlah tiga kali lipat!"},
    {q: "Siapakah musuh utama Islam, pimpinan kafir Quraisy yang terbunuh di Badar?", a: ["Abu Jahal", "Abu Sufyan", "Umayyah"], c: 0, hint: "Firaun umat ini yang memimpin permusuhan kejam di Makkah."},
    {q: "Bala bantuan apakah yang Allah turunkan membantu kaum muslimin di Badar?", a: ["1000 Malaikat yang turun berturut-turut", "Hujan api belerang", "Gempa bumi"], c: 0, hint: "Allah mengirimkan bantuan gaib sebagai tanda kemuliaan iman."}
  ],
  "Perang Uhud": [
    {q: "Kesalahan fatal apa yang dilakukan para pemanah di Bukit Uhud?", a: ["Meninggalkan pos bukit demi mengambil harta rampasan perang", "Kehabisan anak panah", "Tertidur saat bertugas"], c: 0, hint: "40 pemanah melanggar perintah tegas Nabi karena tergoda harta dunia."},
    {q: "Siapakah paman tercinta Nabi, Singa Allah, yang gugur syahid di Uhud?", a: ["Hamzah bin Abdul Muthalib", "Abbas bin Abdul Muthalib", "Abu Thalib"], c: 0, hint: "Beliau dijuluki Sayyidusy Syuhada (Pemimpin Para Syahid)."},
    {q: "Panglima berkuda Quraisy manakah yang menyerang dari belakang di Uhud?", a: ["Khalid bin Walid (saat belum masuk Islam)", "Abu Jahal", "Ikrimah"], c: 0, hint: "Ia melihat bukit kosong ditinggal pemanah dan langsung memutar pasukan berkuda."}
  ],
  "Perang Khandaq": [
    {q: "Berapa jumlah gabungan pasukan sekutu musuh yang mengepung Madinah?", a: ["10.000 Pasukan", "1.000 Pasukan", "3.000 Pasukan"], c: 0, hint: "Pengepungan koalisi raksasa Quraisy dan suku-suku sekutunya."},
    {q: "Sahabat genius manakah yang mengusulkan pembuatan parit pertahanan?", a: ["Salman Al-Farisi", "Ali bin Abi Thalib", "Bilal bin Rabah"], c: 0, hint: "Taktik pertahanan dari Persia yang menyelamatkan Madinah."},
    {q: "Bagaimana cara Allah mengusir 10.000 pasukan sekutu dari Madinah?", a: ["Mengirimkan angin kencang sedingin es memporakporandakan perkemahan mereka", "Mengirimkan gempa bumi", "Menurunkan hujan batu"], c: 0, hint: "Pengepungan sebulan runtuh dalam semalam karena prahara angin kencang dari Allah."}
  ],
  "Perang Fathu Makkah": [
    {q: "Berapa jumlah prajurit muslim yang ikut membebaskan kota Makkah?", a: ["10.000 Prajurit", "313 Prajurit", "1.000 Prajurit"], c: 0, hint: "Barisan raksasa terkuat sepanjang sejarah awal Islam."},
    {q: "Bagaimana sikap mulia Nabi Muhammad ﷺ kepada mantan musuhnya saat Makkah bebas?", a: ["Memaafkan dan membebaskan mereka semua tanpa balas dendam", "Menjebloskan mereka ke penjara", "Menyita seluruh harta mereka"], c: 0, hint: "Pemaafan terbesar sepanjang sejarah dunia yang membuat Quraisy kagum masuk Islam."},
    {q: "Aksi kemerdekaan ibadah apakah yang dilakukan Bilal di Fathu Makkah?", a: ["Azan berkumandang merdu di atas Ka'bah", "Membawa kunci pintu Ka'bah", "Membakar berhala"], c: 0, hint: "Budak yang dulu disiksa kini berdiri di puncak kiblat umat Islam menyeru nama Allah."}
  ]
};

// Merge Perang data into main
Object.assign(MASTER_QUIZ_DATA, PERANG_QUIZ_DATA);

// ============ PREMIUM STATE & CONTROLS ============
let currentTheme = localStorage.getItem('propet_theme') || 'light';
let isSpeaking = false;
let speechUtterance = null;
let audioCtx = null;
let musicInterval = null;
let isPlayingMusic = false;

// Inject premium controls bar into Topbar dynamically
function setupPremiumControls() {
  const topbar = document.querySelector('.book-topbar, .topbar');
  if (!topbar) return;

  // Check if premium controls already exists
  if (document.querySelector('.premium-controls')) return;

  // Create controls container
  const premiumControls = document.createElement('div');
  premiumControls.className = 'premium-controls';
  premiumControls.style.cssText = `
    display: none; 
    justify-content: space-between; 
    align-items: center; 
    width: 100%; 
    border-top: 1px solid rgba(255,255,255,0.06); 
    padding-top: 8px; 
    margin-top: 8px;
    flex-wrap: wrap; 
    gap: 8px;
  `;

  premiumControls.innerHTML = `
    <!-- Mode Baca -->
    <div style="display: flex; gap: 6px;" class="theme-toggles">
      <button onclick="setReaderTheme('light')" class="ctrl-btn" id="theme-light" title="Mode Terang" style="font-size: 11px; padding: 4px 10px; border-radius: 12px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.6); font-weight: 700; cursor: pointer; outline:none;">☀️ Terang</button>
      <button onclick="setReaderTheme('sepia')" class="ctrl-btn" id="theme-sepia" title="Mode Sepia" style="font-size: 11px; padding: 4px 10px; border-radius: 12px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.6); font-weight: 700; cursor: pointer; outline:none;">🍂 Sepia</button>
      <button onclick="setReaderTheme('night')" class="ctrl-btn" id="theme-night" title="Mode Malam" style="font-size: 11px; padding: 4px 10px; border-radius: 12px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.6); font-weight: 700; cursor: pointer; outline:none;">🌙 Malam</button>
    </div>
    <!-- Narasi & Musik -->
    <div style="display: flex; gap: 6px;">
      <button id="narrationBtn" onclick="toggleNarration()" style="font-family:'Nunito',sans-serif; font-size: 11px; padding: 4px 10px; border-radius: 12px; background: rgba(255,215,0,0.1); border: 1px solid rgba(255,215,0,0.25); color: #FFD700; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px; outline:none;">🔊 Narasi</button>
      <button id="musicBtn" onclick="toggleAmbientMusic()" style="font-family:'Nunito',sans-serif; font-size: 11px; padding: 4px 10px; border-radius: 12px; background: rgba(56,189,248,0.1); border: 1px solid rgba(56,189,248,0.25); color: #38BDF8; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px; outline:none;">🎵 Musik</button>
    </div>
  `;

  // Make topbar a flex column if not already
  topbar.style.flexDirection = 'column';
  topbar.style.alignItems = 'stretch';
  topbar.appendChild(premiumControls);

  // Apply current theme settings
  setReaderTheme(currentTheme);
}

// Set Theme
window.setReaderTheme = function(theme) {
  currentTheme = theme;
  localStorage.setItem('propet_theme', theme);
  
  // Remove existing classes
  document.body.classList.remove('theme-light', 'theme-sepia', 'theme-night');
  
  if (theme !== 'light') {
    document.body.classList.add('theme-' + theme);
  }
  
  // Update toggle buttons active state
  document.querySelectorAll('.theme-toggles button').forEach(btn => {
    btn.classList.remove('active');
    btn.style.background = 'rgba(255,255,255,0.06)';
    btn.style.color = 'rgba(255,255,255,0.6)';
    btn.style.borderColor = 'rgba(255,255,255,0.08)';
  });
  
  const activeBtn = document.getElementById('theme-' + theme);
  if (activeBtn) {
    activeBtn.classList.add('active');
    activeBtn.style.background = '#FFD700';
    activeBtn.style.color = '#000';
    activeBtn.style.borderColor = '#FFD700';
  }
};

// ============ TEXT-TO-SPEECH NARRATOR ============
window.toggleNarration = function() {
  if (isSpeaking) {
    stopNarration();
  } else {
    startNarration();
  }
};

function startNarration() {
  if (!window.speechSynthesis) {
    alert("Maaf, HP/browser kamu belum mendukung suara narasi cerita.");
    return;
  }
  window.speechSynthesis.cancel(); // Stop any active speech
  
  // Find current active page content
  const activePage = document.querySelector('.page.active, .page[style*="display: block"], .page[style*="display:block"]');
  const visiblePages = Array.from(document.querySelectorAll('#bookWrap .page, #bwrap .page')).filter(p => p.classList.contains('active') || getComputedStyle(p).display === 'block');
  const pageNode = visiblePages[0];
  if (!pageNode) return;
  
  // Extract text
  const ptitle = pageNode.querySelector('.ptitle')?.textContent || "";
  const story = pageNode.querySelector('.story, .pstory')?.textContent || "";
  const tiptext = pageNode.querySelector('.tipbox, .ptip')?.textContent || "";
  
  // Friendly intro for kids
  const textToSpeak = `${ptitle}. ${story}. Ingat ya anak pintar: ${tiptext}`;
  
  // Clean text from bracketed markdown highlighting
  const cleanText = textToSpeak.replace(/[\[\]]/g, ' ').replace(/\s+/g, ' ').trim();
  
  speechUtterance = new SpeechSynthesisUtterance(cleanText);
  speechUtterance.lang = 'id-ID';
  
  // Find indonesian voice
  const voices = window.speechSynthesis.getVoices();
  const idVoice = voices.find(v => v.lang.includes('id') || v.name.toLowerCase().includes('indonesia'));
  if (idVoice) speechUtterance.voice = idVoice;
  
  speechUtterance.rate = 0.92; // Slightly slower for kids
  speechUtterance.pitch = 1.15; // Friendly high pitch
  
  speechUtterance.onend = () => {
    stopNarration();
  };
  speechUtterance.onerror = () => {
    stopNarration();
  };
  
  isSpeaking = true;
  const btn = document.getElementById('narrationBtn');
  if (btn) {
    btn.textContent = "⏹️ Hentikan";
    btn.style.background = "rgba(239,68,68,0.2)";
    btn.style.borderColor = "rgba(239,68,68,0.5)";
    btn.style.color = "#EF4444";
  }
  
  window.speechSynthesis.speak(speechUtterance);
}

function stopNarration() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  isSpeaking = false;
  const btn = document.getElementById('narrationBtn');
  if (btn) {
    btn.textContent = "🔊 Narasi";
    btn.style.background = "rgba(255,215,0,0.1)";
    btn.style.borderColor = "rgba(255,215,0,0.25)";
    btn.style.color = "#FFD700";
  }
}

// Reload voices when loaded
if (window.speechSynthesis) {
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => {};
  }
}

// ============ AMBIENT MUSIC SYNTHESIZER ============
window.toggleAmbientMusic = function() {
  if (isPlayingMusic) {
    stopAmbientMusic();
  } else {
    startAmbientMusic();
  }
};

function startAmbientMusic() {
  if (isPlayingMusic) return;
  
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  audioCtx = new AudioContextClass();
  
  isPlayingMusic = true;
  const btn = document.getElementById('musicBtn');
  if (btn) {
    btn.textContent = "⏹️ Musik";
    btn.style.background = "rgba(239,68,68,0.2)";
    btn.style.borderColor = "rgba(239,68,68,0.5)";
    btn.style.color = "#EF4444";
  }
  
  // Soothing lullaby scale (C Pentatonic Major)
  const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];
  const pattern = [0, 2, 4, 3, 5, 7, 6, 8, 7, 5, 4, 2];
  let noteIndex = 0;
  
  function playNote() {
    if (!isPlayingMusic || !audioCtx) return;
    
    // Pick note
    const freq = scale[pattern[noteIndex % pattern.length]];
    noteIndex++;
    
    // Create nodes
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'triangle'; // Soft triangle wave
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    // Smooth lullaby box envelope
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 0.15); // soft volume
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.5); // long ring
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 2.6);
  }
  
  playNote();
  musicInterval = setInterval(playNote, 1300); // Gentle slow tempo
}

function stopAmbientMusic() {
  isPlayingMusic = false;
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
  const btn = document.getElementById('musicBtn');
  if (btn) {
    btn.textContent = "🎵 Musik";
    btn.style.background = "rgba(56,189,248,0.1)";
    btn.style.borderColor = "rgba(56,189,248,0.25)";
    btn.style.color = "#38BDF8";
  }
}

// Sound Effects Synthesizer for Quiz
function playQuizSound(type) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  const ctx = new AudioContextClass();
  
  if (type === 'correct') {
    // Joyful chime arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
      }, idx * 100);
    });
  } else if (type === 'wrong') {
    // Low sad buzz sound
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  } else if (type === 'victory') {
    // Trumpet victory fanfare
    const arpeggio = [261.63, 329.63, 392.00, 523.25, 392.00, 523.25, 659.25, 783.99, 1046.50];
    arpeggio.forEach((freq, idx) => {
      setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.9);
      }, idx * 120);
    });
  }
}

// ============ INTERACTIVE TRIVIA QUIZ SCREEN ============
let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let activeStoryName = "";

window.startTriviaQuiz = function(storyName) {
  // Stop narration & music
  stopNarration();
  
  activeStoryName = storyName;
  quizQuestions = MASTER_QUIZ_DATA[storyName] || MASTER_QUIZ_DATA["Default"];
  currentQuestionIndex = 0;
  score = 0;
  
  renderQuizQuestion();
};

function renderQuizQuestion() {
  const q = quizQuestions[currentQuestionIndex];
  
  // Remove existing quiz overlay if any
  const oldOverlay = document.querySelector('.quiz-overlay');
  if (oldOverlay) oldOverlay.remove();
  
  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'quiz-overlay';
  
  const optionsHTML = q.a.map((option, idx) => `
    <button class="quiz-opt-btn" onclick="selectQuizAnswer(${idx}, ${q.c}, this)">
      ${String.fromCharCode(65 + idx)}. ${option}
    </button>
  `).join('');
  
  overlay.innerHTML = `
    <div class="quiz-card">
      <div class="quiz-title">📝 Kuis Pintar Trivia 🏆</div>
      <div style="font-family:'Baloo 2',cursive; font-size: 13px; color:#A78BFA; font-weight:800; margin-bottom: 2px;">${activeStoryName}</div>
      <div class="quiz-progress">Pertanyaan ${currentQuestionIndex + 1} dari ${quizQuestions.length}</div>
      <div class="quiz-question">${q.q}</div>
      <div class="quiz-options">${optionsHTML}</div>
      <div id="quizHintBox"></div>
      <div id="quizNextAction" style="display: none;">
        <button class="quiz-next-btn" onclick="goToNextQuizStep()">Lanjut ➔</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(overlay);
}

window.selectQuizAnswer = function(selectedIdx, correctIdx, btnNode) {
  // Disable all option buttons to prevent multiple clicks
  document.querySelectorAll('.quiz-opt-btn').forEach(btn => {
    btn.disabled = true;
  });
  
  const q = quizQuestions[currentQuestionIndex];
  const hintBox = document.getElementById('quizHintBox');
  const nextAction = document.getElementById('quizNextAction');
  
  if (selectedIdx === correctIdx) {
    btnNode.classList.add('correct');
    playQuizSound('correct');
    score++;
    
    // Instantly show next button after a short correct chime delay
    setTimeout(() => {
      goToNextQuizStep();
    }, 1000);
  } else {
    btnNode.classList.add('wrong');
    playQuizSound('wrong');
    
    // Highlight correct answer in green
    const btns = document.querySelectorAll('.quiz-opt-btn');
    btns[correctIdx].classList.add('correct');
    
    // Show friendly hint
    hintBox.innerHTML = `<div class="quiz-hint">💡 <strong>Petunjuk Pintar:</strong> ${q.hint}</div>`;
    
    nextAction.style.display = 'block';
  }
};

window.goToNextQuizStep = function() {
  currentQuestionIndex++;
  
  if (currentQuestionIndex < quizQuestions.length) {
    renderQuizQuestion();
  } else {
    showQuizVictoryScreen();
  }
};

function showQuizVictoryScreen() {
  const overlay = document.querySelector('.quiz-overlay');
  if (!overlay) return;
  
  // Save star badge and progress
  localStorage.setItem('propet_badge_' + activeStoryName, 'gold');
  localStorage.setItem('propet_progress_' + activeStoryName, '100');
  
  playQuizSound('victory');
  
  overlay.innerHTML = `
    <div class="quiz-card" style="border-color: #FFD700; background: linear-gradient(180deg, #2D1A00, #130A00);">
      <div style="font-size: 78px; filter: drop-shadow(0 0 20px gold); animation: fl 3.5s ease-in-out infinite; margin: 10px 0;">⭐</div>
      <div class="quiz-title" style="font-size: 28px; margin-bottom: 12px;">Selamat! Anak Hebat! 🌟</div>
      <div style="font-size: 14px; font-weight: 700; color: rgba(255,255,255,0.85); line-height: 1.7; margin-bottom: 24px; max-width: 360px; margin-left: auto; margin-right: auto;">
        Kamu berhasil menyelesaikan Kuis kisah <strong>${activeStoryName}</strong> dengan nilai sempurna dan mengoleksi 
        <span style="color: #FFD700; font-weight: 800;">Lencana Bintang Emas</span>! 🏆✨
      </div>
      
      <div style="background: rgba(255,215,0,0.1); border: 2px dashed #FFD700; border-radius: 20px; padding: 12px; display: inline-flex; align-items: center; gap: 8px; margin-bottom: 24px;">
        <span style="font-size: 24px;">🎖️</span>
        <span style="font-family:'Baloo 2',cursive; font-size: 14px; color: #FFD700; font-weight: 800;">Lencana ${activeStoryName} Didapatkan!</span>
      </div>
      
      <div>
        <button class="quiz-next-btn" onclick="exitQuizAndGoHome()" style="background: linear-gradient(135deg, #FFD700, #FBBF24); color: #4A3A00; font-size: 16px; padding: 12px 36px; box-shadow: 0 8px 25px rgba(255,215,0,0.4);">
          🏠 Selesai & Kembali
        </button>
      </div>
    </div>
  `;
}

window.exitQuizAndGoHome = function() {
  const overlay = document.querySelector('.quiz-overlay');
  if (overlay) overlay.remove();
  
  // Trigger home button on current page
  if (typeof goHome === 'function') {
    goHome();
  }
};

// ============ HOOK INTO STORY RENDERING SYSTEM ============
(function hookStoryEngine() {
  // We need to wait for DOM to be ready
  setTimeout(() => {
    // Intercept goHome to stop sound/narration
    const originalGoHome = window.goHome;
    if (typeof originalGoHome === 'function') {
      window.goHome = function() {
        stopNarration();
        stopAmbientMusic();
        originalGoHome();
        // Refresh progress bars in the grids
        refreshSublandingProgressBars();
      };
    }
    
    // Intercept openBook to setup topbar & stop previous sound
    const originalOpenBook = window.openBook;
    if (typeof originalOpenBook === 'function') {
      window.openBook = function(arg1, arg2) {
        stopNarration();
        stopAmbientMusic();
        originalOpenBook(arg1, arg2);
        
        // Setup premium controls
        setupPremiumControls();
        const ctrl = document.querySelector('.premium-controls');
        if (ctrl) ctrl.style.display = 'flex';
      };
    }

    // Intercept goToPage to handle quiz and voice
    const originalGoToPage = window.goToPage;
    if (typeof originalGoToPage === 'function') {
      window.goToPage = function(n) {
        stopNarration(); // Stop speech when page flips
        originalGoToPage(n);
        
        // Save reading progress dynamically
        let storyTitle = "";
        let isLastPage = false;
        
        if (window.curBook) { // Jilid 1
          storyTitle = window.curBook.title;
          isLastPage = (n === window.curBook.pages.length - 1);
        } else if (window.cur && window.cur.book) { // Jilid 2, 3, Sahabat, Perang
          storyTitle = window.cur.book.title;
          isLastPage = (n === window.cur.total);
        }
        
        if (storyTitle) {
          const total = window.curBook ? (window.curBook.pages.length - 1) : window.cur.total;
          const pct = n === 0 ? 0 : Math.round((n / total) * 100);
          
          // Save progress in localStorage if higher
          const prevPct = parseInt(localStorage.getItem('propet_progress_' + storyTitle) || '0');
          if (pct > prevPct) {
            localStorage.setItem('propet_progress_' + storyTitle, pct.toString());
          }
          
          // Intercept Last Page Button to offer Trivia Quiz!
          if (isLastPage) {
            const nextBtns = document.querySelectorAll('.nav button, .pnav button, .pnbtn');
            nextBtns.forEach(btn => {
              if (btn.textContent.includes('Beranda') || btn.onclick.toString().includes('goHome')) {
                // Change style to star quiz button!
                btn.innerHTML = '📝 Kuis Seru! 🏆';
                btn.style.background = 'linear-gradient(135deg, #FFD700, #FF8C42)';
                btn.style.color = '#fff';
                btn.style.fontWeight = '800';
                btn.style.boxShadow = '0 0 15px rgba(255,215,0,0.5)';
                btn.onclick = function() {
                  window.startTriviaQuiz(storyTitle);
                };
              }
            });
          }
        }
      };
    }

    // Insert Realtime Search Bar on Jilid Home grid
    setupSublandingSearch();
    
    // Initial paint of progress bars in Jilid Home grids
    refreshSublandingProgressBars();
  }, 100);
})();

// ============ SUB-LANDING SEARCH REALTIME ============
function setupSublandingSearch() {
  const home = document.getElementById('home');
  const booksGrid = document.querySelector('.books-grid, #homeGrid, .grid');
  if (!home || !booksGrid) return;
  
  // Search bar exists?
  if (document.getElementById('subSearchInput')) return;

  const searchBox = document.createElement('div');
  searchBox.className = 'sub-search-box';
  searchBox.style.cssText = `
    width: 100%;
    max-width: 480px;
    margin: 8px auto 16px auto;
    padding: 0 4px;
    z-index: 10;
  `;
  searchBox.innerHTML = `
    <div style="position: relative; display: flex; align-items: center; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 6px 14px; backdrop-filter: blur(10px); transition: all 0.3s ease;">
      <span style="font-size: 15px; margin-right: 8px; color: rgba(255,255,255,0.4)">🔍</span>
      <input type="text" id="subSearchInput" placeholder="Cari cerita di jilid ini..." style="flex: 1; background: transparent; border: none; outline: none; font-size: 13px; font-family: 'Nunito', sans-serif; font-weight: 600; color: white; padding: 4px 0;" oninput="filterSublandingStories()">
    </div>
  `;

  // Insert search bar right below the sub header or above the grid
  booksGrid.parentNode.insertBefore(searchBox, booksGrid);
}

window.filterSublandingStories = function() {
  const query = document.getElementById('subSearchInput').value.toLowerCase().trim();
  const cards = document.querySelectorAll('.book-card, .bcard');
  
  cards.forEach(card => {
    const title = (card.querySelector('.card-nabi, .cnabi')?.textContent || "").toLowerCase();
    const desc = (card.querySelector('.card-desc-text, .cdesc')?.textContent || "").toLowerCase();
    
    if (title.includes(query) || desc.includes(query)) {
      card.style.display = 'block';
      card.style.transform = 'scale(1)';
      card.style.opacity = '1';
    } else {
      card.style.display = 'none';
    }
  });
};

// ============ SUB-LANDING INDIVIDUAL PROGRESS BARS ============
function refreshSublandingProgressBars() {
  const cards = document.querySelectorAll('.book-card, .bcard');
  cards.forEach(card => {
    const titleNode = card.querySelector('.card-nabi, .cnabi');
    if (!titleNode) return;
    
    // Extract title (clean of emojis)
    let title = titleNode.textContent.trim();
    // remove trailing symbols like as. or emojis
    title = title.replace(/\s*[as\.\🌍✍️🌊🌬️🐪🔥🏙️🐑👑💪🌿⭐🌾🕊️🐋🌺⚔️🛡️🏹🦸🎵🌍💕📖💰🌿💎🦁🌸❤️🛡️🏹🦸🦁🌸❤️]*$/gi, '').trim();
    
    // Try to find the progress in localStorage by full matching title or cleaned title
    let pct = 0;
    const allKeys = Object.keys(localStorage);
    const matchedKey = allKeys.find(key => key.includes('propet_progress_') && (key.toLowerCase().includes(title.toLowerCase()) || title.toLowerCase().includes(key.replace('propet_progress_', '').toLowerCase())));
    
    if (matchedKey) {
      pct = parseInt(localStorage.getItem(matchedKey) || '0');
    }
    
    // Check if gold badge is unlocked
    const badgeKey = allKeys.find(key => key.includes('propet_badge_') && (key.toLowerCase().includes(title.toLowerCase()) || title.toLowerCase().includes(key.replace('propet_badge_', '').toLowerCase())));
    const hasBadge = badgeKey && localStorage.getItem(badgeKey) === 'gold';
    if (hasBadge) {
      pct = 100;
    }
    
    // Setup individual progress bar inside the card info
    const infoNode = card.querySelector('.card-info, .cinfo');
    if (!infoNode) return;
    
    let subProgContainer = card.querySelector('.sub-prog-container');
    if (!subProgContainer) {
      subProgContainer = document.createElement('div');
      subProgContainer.className = 'sub-prog-container';
      subProgContainer.style.cssText = 'margin-top: 8px; width: 100%;';
      infoNode.appendChild(subProgContainer);
    }
    
    // Get accent color
    let accentColor = '#FFD700';
    if (card.classList.contains('card-adam')) accentColor = '#FFD700';
    else if (card.classList.contains('card-idris')) accentColor = '#A78BFA';
    else if (card.classList.contains('card-nuh')) accentColor = '#38BDF8';
    else if (card.classList.contains('card-hud')) accentColor = '#FB923C';
    else if (card.classList.contains('card-shaleh')) accentColor = '#4ADE80';
    else if (card.classList.contains('card-ibrahim')) accentColor = '#FBBF24';
    else if (card.classList.contains('card-luth')) accentColor = '#818CF8';
    
    subProgContainer.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: space-between; font-size: 9.5px; color: rgba(255,255,255,0.45); font-weight: 700; margin-bottom: 3px;">
        <span>Baca: ${pct}%</span>
        ${hasBadge ? '<span style="color: #FFD700; font-size: 11px;">⭐ Lencana Emas</span>' : ''}
      </div>
      <div style="height: 4px; background: rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden; width: 100%;">
        <div style="height: 100%; background: ${accentColor}; border-radius: 10px; transition: width 0.4s ease; width: ${pct}%;"></div>
      </div>
    `;
  });
}
