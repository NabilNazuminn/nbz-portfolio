/* =====================================================================
   EDIT ME — all the content of your portfolio lives in this file.
   Change the text between the quotes, add or delete blocks { ... },
   and save. Keep the commas between blocks and the quote marks.
   (Hero, About Me and Benefits text are in index.html; their Indonesian version is in lang.js.)

   TWO LANGUAGES: any text can be a plain string (same in English and Indonesian)
   or { en: "English text", id: "Teks Indonesia" }.
   ===================================================================== */
window.SITE = {

  // Loading screen (plays once per visit)
  loader: { minMs: 1900 },   // minMs = shortest time it stays (milliseconds). The loader shows the NABZ logo.

  // Hero background that scrolls behind the headline: "logo" (outlined NABZ logo) or "text" (your own words).
  marquee: { mode: "logo", text: "NABIL AL FATA" },

  // Numbers shown next to "Benefits for others".
  // value: "stack" = automatically counts the tools in `skills` below.
  stats: [
    { value: 12,      suffix: "+", label: { en: "Projects completed", id: "Proyek selesai" } },   // dummy number
    { value: "stack", suffix: "",  label: { en: "Tools in my stack", id: "Teknologi yang saya kuasai" } },
  ],

  // Selected works. Click a project to open its popup.
  //   image: optional picture ("" = red placeholder) | desc, role, tools, year: shown in the popup
  //   link: optional live/GitHub link ("" = no button). The descriptions below are drafts: please edit them.
  projects: [
    { title: "Digital Investigation Agent", type: { en: "Backend Development", id: "Pengembangan Backend" },
      image: "assets/Project-one.png", link: "",
      desc: { en: "An AI agent that helps investigate reports of digital fraud.", id: "Agen AI yang membantu menyelidiki laporan penipuan digital." },
      role: { en: "Backend Developer", id: "Backend Developer" }, tools: ["Python", "FastAPI"], year: "2026" },
    { title: "BeeSportfit MarketPlace", type: { en: "Fullstack development on a Fitness store Digital Marketplace", id: "Pengembangan fullstack untuk marketplace digital toko fitness" },
      image: "assets/project2.png", link: "",
      desc: { en: "A fullstack digital marketplace for a fitness equipment store.", id: "Marketplace digital fullstack untuk toko peralatan fitness." },
      role: { en: "Fullstack Developer", id: "Fullstack Developer" }, tools: ["PHP", "HTML", "CSS", "JavaScript"], year: "2026" },
  ],

  // My creator pages (social media). All numbers and links below are DUMMIES: replace them with your real ones.
  creator: {
    total: { value: "2M+", label: { en: "total views across my pages", id: "total tayangan di semua halaman saya" } },
    intro: { en: "Content I create on social media, watched by people all over the world.", id: "Konten yang saya buat di media sosial, ditonton orang dari berbagai tempat." },
    pages: [
      { platform: "TikTok",    icon: "tiktok",    handle: "@alfatanabz", views: "120K", url: "https://tiktok.com/@alfatanabz",
        label: { en: "views", id: "tayangan" }, note: { en: "Short videos and edits", id: "Video pendek dan editan" } },
      { platform: "Instagram", icon: "instagram", handle: "@nabzrider_", views: "1.9M", url: "https://instagram.com/nabzrider_",
        label: { en: "views", id: "tayangan" }, note: { en: "Reels and Motorscycle Edits", id: "Reels dan konten Editan Motor" } },
    ],
  },

  // My Specialization. Three ways to show a logo:
  //   icon: "html5"            built-in (html5, css, javascript, python, php, fastapi, xampp, laragon, claude, gemini)
  //   badge: "CC"              a circle with letters (use until you have a logo file)
  //   img: "assets/logos/x.svg"  your own logo file (white/transparent looks best)
  //   hoverImg: "assets/logos/x-red.png"  (optional) the logo shown when the mouse is over the tile
  skills: [
    { name: "HTML",       icon: "html5" },
    { name: "CSS",        icon: "css" },
    { name: "JavaScript", icon: "javascript" },
    { name: "Github",     img: "assets/logos/Github-logo.png", hoverImg: "assets/logos/Github-red.png" },
    { name: "CapCut",     img: "assets/logos/CapCut-logo.png", hoverImg: "assets/logos/CapCut-logo-red.png" },
    { name: "Canva",      img: "assets/logos/canva.png", hoverImg: "assets/logos/canva-red.png" },
    { name: "Claude",     icon: "claude" },
    { name: "Gemini",     icon: "gemini" },
    { name: "ChatGPT",    img: "assets/logos/gpt.png", hoverImg: "assets/logos/gpt-red.png" },
    { name: "Python",     icon: "python" },
    { name: "PHP",        icon: "php" },
    { name: "FastAPI",    icon: "fastapi" },
    { name: "XAMPP",      icon: "xampp" },
    { name: "Laragon",    icon: "laragon" },
  ],

  // Education. logo is optional: put the file in assets/logos/ and write its path.
  education: [
    { org: "Universitas Syiah Kuala", title: { en: "Digital Business", id: "Bisnis Digital" }, period: "2026 – Present",
      text: { en: "First-year student in Banda Aceh.", id: "Mahasiswa tahun pertama di Banda Aceh." }, logo: "assets/logos/usk-logo.svg" },
    { org: "SMK Negeri 5 Telkom Banda Aceh", title: { en: "Software Engineering / RPL", id: "Rekayasa Perangkat Lunak (RPL)" }, period: "2023 – 2026",
      text: { en: "A Student in Software Engineering Mastering Basics Programming.", id: "Siswa Rekayasa Perangkat Lunak yang mempelajari dasar-dasar pemrograman." }, logo: "assets/logos/Telkom-logo.png" },
  ],

  // Work experience.
  experience: [
    { org: "BSI KCP Banda Aceh Lampriet", title: { en: "Intern in Bank Syariah Indonesia", id: "Magang di Bank Syariah Indonesia" }, period: "2025",
      text: { en: "Filling my PKL (Internship) Program in BSI KCP Banda Aceh Lampriet for six months", id: "Mengikuti program PKL (Praktik Kerja Lapangan) di BSI KCP Banda Aceh Lampriet selama enam bulan." }, logo: "assets/logos/bsi-logo.png" },
    { org: "TanaKopi", title: { en: "Waiters", id: "Pelayan (Waiter)" }, period: "2026",
      text: { en: "I work as a waiter at TanaKopi for one month before i get to college.", id: "Saya bekerja sebagai pelayan di TanaKopi selama satu bulan sebelum masuk kuliah." }, logo: "assets/logos/TanaKopi.jfif" },
  ],

  // Services: shown as stacking panels. `points` = the "What you get" list (3 lines each works best).
  services: [
    { name: { en: "Web Design", id: "Desain Web" },
      text: { en: "Clean, fast layouts that look like you.", id: "Tata letak yang bersih dan cepat, sesuai karakter Anda." },
      points: { en: ["A custom layout built around your brand", "Mobile-first, responsive design", "A clear structure that guides visitors to act"],
                id: ["Tata letak khusus sesuai brand Anda", "Desain responsif yang mengutamakan mobile", "Struktur jelas yang mengarahkan pengunjung untuk bertindak"] } },
    { name: { en: "Frontend Development", id: "Pengembangan Frontend" },
      text: { en: "HTML, CSS and JavaScript, built to move smoothly.", id: "HTML, CSS dan JavaScript yang dibuat agar terasa halus." },
      points: { en: ["Fast, accessible HTML, CSS and JavaScript", "Smooth animations and interactions", "Works on every screen size"],
                id: ["HTML, CSS dan JavaScript yang cepat dan mudah diakses", "Animasi dan interaksi yang halus", "Tampil baik di semua ukuran layar"] } },
    { name: { en: "Backend Development", id: "Pengembangan Backend" },
      text: { en: "PHP and databases that run your site reliably.", id: "PHP dan database yang menjalankan situs Anda dengan andal." },
      points: { en: ["Databases and server-side logic", "Login and user management", "APIs and integrations"],
                id: ["Database dan logika sisi server", "Login dan manajemen pengguna", "API dan integrasi"] } },
    { name: { en: "AI Solutions", id: "Solusi AI" },
      text: { en: "Automation and AI features that save you hours.", id: "Otomatisasi dan fitur AI yang menghemat waktu Anda." },
      points: { en: ["AI features for your website or workflow", "Automation of repetitive tasks", "Chatbots and smart assistants"],
                id: ["Fitur AI untuk situs atau alur kerja Anda", "Otomatisasi tugas yang berulang", "Chatbot dan asisten pintar"] } },
    { name: { en: "Video Editing", id: "Editing Video" },
      text: { en: "Edits that keep people watching.", id: "Editan yang membuat orang terus menonton." },
      points: { en: ["Short-form and long-form edits", "Captions, color and sound polish", "Formats ready for social media"],
                id: ["Editan video pendek maupun panjang", "Takarir, warna dan suara yang rapi", "Format siap untuk media sosial"] } },
  ],

  // Notes (short blog posts). Click a note to open it. These 3 are DUMMIES: replace them with your own.
  posts: [
    { date: "2026-12-01", tag: { en: "Mindset", id: "Pola pikir" },
      title: { en: "Why trust beats fancy animations", id: "Mengapa kepercayaan lebih penting dari animasi keren" },
      text: { en: "Animations catch the eye, but clear communication and finished work win clients. I try to keep both: a site that feels alive and a process people can rely on.",
              id: "Animasi menarik perhatian, tetapi komunikasi yang jelas dan pekerjaan yang selesai yang memenangkan klien. Saya berusaha menjaga keduanya: situs yang terasa hidup dan proses yang bisa diandalkan." } },
    { date: "2026-11-20", tag: { en: "Learning", id: "Belajar" },
      title: { en: "What I'm learning right now", id: "Apa yang sedang saya pelajari" },
      text: { en: "I'm mixing frontend with backend: Python, FastAPI and PHP. Each small project teaches me something I can reuse for the next client.",
              id: "Saya menggabungkan frontend dengan backend: Python, FastAPI dan PHP. Setiap proyek kecil mengajarkan sesuatu yang bisa saya pakai lagi untuk klien berikutnya." } },
    { date: "2026-11-05", tag: { en: "Journey", id: "Perjalanan" },
      title: { en: "My first steps as a freelancer", id: "Langkah pertama saya sebagai freelancer" },
      text: { en: "As a first-year student I'm starting with small projects, learning how to talk to clients, scope the work and deliver on time.",
              id: "Sebagai mahasiswa tahun pertama, saya mulai dari proyek kecil sambil belajar berbicara dengan klien, menentukan lingkup pekerjaan, dan menyelesaikannya tepat waktu." } },
  ],

  // Contact form: EmailJS sends the form straight to your inbox (setup steps: EMAILJS-SETUP.md).
  // Leave the three keys empty and the form falls back to opening the visitor's email app.
  // autoReplyTemplateId is optional: leave "" to skip the automatic thank-you email.
  form: {
    subject: "Portfolio inquiry",
    emailjs: { publicKey: "DKyTTSUklHwOlzfSI", serviceId: "service_imgbe1e", templateId: "template_doxgkrt", autoReplyTemplateId: "template_mpljqiw" },
  },

  // Footer
  footer: {
    blurb: { en: "Websites and digital products built on trust, from first sketch to launch.", id: "Situs web dan produk digital yang dibangun di atas kepercayaan, dari sketsa pertama sampai rilis." },
    status: { en: "Open for freelance work", id: "Terbuka untuk pekerjaan freelance" },
    location: "Banda Aceh, Indonesia",
  },

  // Contact buttons.
  contact: [
    { label: "WhatsApp",  url: "https://wa.me/6283849561302" },
    { label: "Email",     url: "mailto:nabzcreate@gmail.com" },
    { label: "GitHub",    url: "https://github.com/NabilNazuminn" },
    { label: "Instagram", url: "https://instagram.com/alftnabz" },
  ],
};
