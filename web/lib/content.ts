export type Lang = "id" | "en";

export const info = {
  email: "company@aetheris.id",
  whatsapp: "+62 812 8006 4455",
  whatsappHref: "https://wa.me/6281280064455",
  website: "aetheris.id",
  websiteHref: "https://www.aetheris.id",
  address:
    "Rukan Graha Kencana, Jl. Perjuangan No. 88 Blok A, RT.15/RW.10, Kebon Jeruk, Jakarta Barat, DKI Jakarta 11530",
  legalName: "PT Aetheris Teknologi Semesta",
  profile: "/Aetheris-Profil-Perusahaan.pdf",
};

export const siteMeta = {
  id: {
    title: "Aetheris | Pengembangan Aplikasi Web, Mobile, Desktop & AI",
    description:
      "Aetheris adalah software house di Jakarta yang mengembangkan aplikasi web, mobile, dan desktop, serta menyediakan layanan AI, integrasi sistem, dan otomasi.",
  },
  en: {
    title: "Aetheris | Web, Mobile & Desktop Software Development",
    description:
      "Aetheris is a Jakarta software studio building custom web, mobile and desktop apps, AI solutions, system integrations and workflow automation.",
  },
};

export const serviceIds = ["web", "mobile", "desktop", "ai", "integration"] as const;
export type ServiceId = (typeof serviceIds)[number];
export const interests = ["general", ...serviceIds, "other"] as const;
export type Interest = (typeof interests)[number];

export const portfolio = [
  { name: "Pradina AI", url: "https://www.pradina.ai/", interest: "ai" },
  { name: "Chesslify", url: "https://www.chesslify.com/", interest: "ai" },
  { name: "OptiQC", url: "https://www.optiqc.co/", interest: "ai" },
  { name: "Palang Merah Indonesia", url: "https://pmidkijakarta.or.id/", interest: "web" },
] as const satisfies readonly { name: string; url: string; interest: Interest }[];

const id = {
  skip: "Langsung ke konten",
  nav: {
    links: [
      { id: "layanan", label: "Layanan" },
      { id: "portofolio", label: "Portofolio" },
      { id: "cara-kerja", label: "Cara kerja" },
      { id: "tentang", label: "Tentang" },
      { id: "faq", label: "FAQ" },
    ],
    cta: "Hubungi kami",
    menu: "Buka menu",
    close: "Tutup menu",
    language: "Pilih bahasa",
    name: "Navigasi utama",
  },
  hero: {
    tag: "Software house",
    title: ["Solusi digital", "sesuai cara", "kerja Anda."],
    subtitle:
      "Kami mengembangkan aplikasi web, mobile, dan desktop serta solusi AI, otomasi, dan integrasi sistem.",
    primary: "Mulai diskusi",
    secondary: "Lihat portofolio",
    clients: "Pernah bekerja dengan",
    down: "Jelajahi layanan",
  },
  services: {
    label: "Layanan",
    title: "Apa yang bisa kami bangun?",
    cta: "Bahas kebutuhan ini",
    items: {
      web: {
        name: "Aplikasi web",
        body: "Kami membuat situs perusahaan dan toko online. Untuk tim internal, kami membangun portal pengajuan, persetujuan, dan laporan.",
        features: ["Portal internal", "Dasbor operasional", "Manajemen akses"],
      },
      mobile: {
        name: "Aplikasi mobile",
        body: "Pelanggan bisa memesan lewat aplikasi. Tim lapangan bisa memindai paket dan mengunggah bukti serah terima dari ponsel.",
        features: ["iOS & Android", "Akses offline", "Notifikasi"],
      },
      desktop: {
        name: "Aplikasi desktop",
        body: "Kami membuat aplikasi yang terhubung ke perangkat di tempat kerja. Staf gudang bisa memindai barang dan langsung mencetak label.",
        features: ["Aplikasi kasir", "Inventaris", "Integrasi perangkat"],
      },
      ai: {
        name: "AI untuk bisnis",
        body: "Tentukan keputusan yang membutuhkan bantuan AI. Kami menyiapkan model, menguji hasilnya bersama tim Anda, lalu menghubungkannya ke aplikasi.",
        features: ["Inspeksi visual", "Prediksi permintaan", "Analisis dokumen"],
      },
      integration: {
        name: "Integrasi & otomasi",
        body: "Hubungkan aplikasi yang sudah digunakan tim. Saat satu data berubah, sistem lain bisa ikut diperbarui tanpa staf menyalin ulang informasi.",
        features: ["Integrasi API", "Sinkronisasi data", "Notifikasi otomatis"],
      },
    },
    mobile: {
      title: "Pengiriman",
      destination: "Gudang tujuan",
      steps: ["Barang dipindai", "Dalam perjalanan", "Barang diterima"],
      confirmation: "Bukti terkirim",
    },
    desktop: {
      title: "Inventaris",
      stock: "Stok barang",
      reader: "Pemindai aktif",
      items: ["Monitor", "Papan ketik", "Tetikus"],
      printed: "Label tercetak",
    },
    demo: "Contoh alur",
    portal: "Pengajuan pembelian",
    fields: ["Kebutuhan", "Divisi", "Status"],
    rows: [
      ["Perangkat kerja", "Operasional", "Diajukan"],
      ["Peralatan kantor", "Keuangan", "Ditinjau"],
      ["Lisensi aplikasi", "Teknologi", "Disetujui"],
    ],
    vision: "Inspeksi komponen",
    review: "Perlu ditinjau",
    flow: ["Formulir pesanan", "Persetujuan", "Sistem keuangan", "Notifikasi tim"],
  },
  projects: {
    label: "Portofolio",
    title: "Proyek pilihan.",
    detail: "Lihat detail proyek",
    visit: "Buka situs",
    newTab: "di tab baru",
    close: "Tutup detail",
    next: "Proyek berikutnya",
    cta: "Diskusikan proyek serupa",
    items: [
      {
        category: "Kesehatan",
        title: "Analisis citra medis",
        description:
          "Pradina AI membantu tenaga medis meninjau citra retina dan foto rontgen. Kami menghubungkan sistem pencitraan, model AI, dan tampilan hasil dalam satu aplikasi.",
        steps: [
          "Aplikasi menerima citra melalui integrasi DICOM.",
          "Model AI memproses citra dan menampilkan hasil analisis.",
          "Tenaga medis menerima notifikasi lalu meninjau hasilnya.",
        ],
      },
      {
        category: "Edukasi",
        title: "Belajar dari setiap langkah",
        description:
          "Chesslify membantu pemain memahami permainan mereka sendiri. Analisis AI menghubungkan kesalahan di papan catur dengan materi yang bisa dipelajari berikutnya.",
        steps: [
          "Pemain meninjau kembali langkah dalam permainan.",
          "Analisis menunjukkan bagian yang perlu diperhatikan.",
          "Materi latihan disesuaikan dengan kebutuhan pemain.",
        ],
      },
      {
        category: "Manufaktur",
        title: "Pemeriksaan gambar teknik dan model 3D",
        description:
          "OptiQC membantu tim manufaktur memeriksa ukuran, toleransi, dan bentuk komponen sebelum produksi.",
        steps: [
          "Tim mengunggah gambar teknik atau model 3D.",
          "AI menandai spesifikasi yang ambigu atau bagian yang sulit diproduksi.",
          "Tim kendali mutu meninjau temuan dan menyiapkan laporan.",
        ],
      },
      {
        category: "Kemanusiaan",
        title: "Dukungan teknologi untuk operasional",
        description:
          "Aetheris memberikan dukungan teknologi untuk kegiatan operasional Palang Merah Indonesia. Fokus kerja kami adalah kemudahan penggunaan dan kesesuaian sistem dengan kebutuhan organisasi.",
        steps: [],
      },
    ],
  },
  industries: {
    label: "Industri",
    title: "Di mana teknologi ini bisa digunakan?",
    items: [
      ["Kesehatan", "Integrasi citra medis serta peninjauan hasil oleh tenaga medis."],
      ["Manufaktur", "Inspeksi visual komponen dan pemantauan kualitas produksi."],
      ["Edukasi", "Materi latihan yang mengikuti perkembangan setiap peserta."],
      ["Sektor publik", "Portal layanan dan persetujuan internal lintas bagian."],
      ["Ritel", "Pencatatan pesanan, pembayaran, dan stok antargerai."],
      ["Logistik", "Pelacakan pengiriman dan perencanaan kebutuhan persediaan."],
    ],
  },
  process: {
    label: "Cara kerja",
    title: "Dari ide hingga rilis.",
    body: "Anda bisa mencoba hasilnya sejak awal dan ikut menentukan apa yang kami kerjakan berikutnya.",
    steps: [
      [
        "Pemetaan kebutuhan",
        "Kami menelusuri satu proses kerja bersama pengguna, mencatat hambatan, lalu menyepakati prioritas pertama.",
      ],
      [
        "Rancangan solusi",
        "Tim Anda meninjau prototipe, alur data, dan rencana integrasi sebelum pengembangan dimulai.",
      ],
      [
        "Pengembangan bertahap",
        "Kami membangun fitur utama lebih dulu agar pengguna bisa langsung mencoba dan memberi masukan.",
      ],
      [
        "Pengujian & peluncuran",
        "Kami menguji skenario penggunaan bersama tim Anda, memperbaiki masalah, lalu merilis aplikasi.",
      ],
      [
        "Dukungan setelah rilis",
        "Kami memantau penggunaan, meninjau masukan, dan menyusun perbaikan berikutnya bersama Anda.",
      ],
    ],
  },
  about: {
    label: "Tentang Aetheris",
    title: "Berbasis di Jakarta. Bekerja bersama tim Anda.",
    body: "PT Aetheris Teknologi Semesta adalah perusahaan pengembang perangkat lunak di Jakarta. Kami mendampingi tim Anda dari rancangan awal hingga pemeliharaan aplikasi.",
    more: "Misalnya, tim lapangan mencatat pengiriman lewat aplikasi mobile. Staf gudang melihat stok di desktop, sementara manajer memantau pesanan lewat web. Ketiganya menggunakan data yang sama.",
    pdf: "Unduh profil perusahaan",
    time: "Waktu lokal",
  },
  tech: {
    label: "Teknologi",
    title: "Teknologi yang kami gunakan",
    all: "Lihat semua",
    less: "Ringkas",
  },
  faq: {
    label: "FAQ",
    title: "Sering ditanyakan.",
    more: "Pertanyaan lain? Hubungi kami",
    items: [
      [
        "Bagaimana cara memulai proyek?",
        "Ceritakan satu masalah yang ingin diselesaikan dan siapa yang menghadapinya. Kami akan membahas prioritas, ruang lingkup, dan perkiraan biaya bersama Anda.",
      ],
      [
        "Apa saja pilihan kerja samanya?",
        "Kami bisa bekerja per proyek, mendampingi pengembangan secara berkala, atau menyiapkan tim khusus sesuai kebutuhan.",
      ],
      [
        "Pilih aplikasi web, mobile, atau desktop?",
        "Web cocok untuk akses lewat browser. Mobile memudahkan kerja di lapangan, sementara desktop bisa terhubung langsung ke perangkat seperti printer label. Ketiganya bisa berbagi data.",
      ],
      [
        "Berapa lama pengerjaannya?",
        "Durasi bergantung pada fitur, ketersediaan data, dan integrasi. Versi awal dengan lingkup terbatas biasanya bisa diuji dalam hitungan minggu. Kami menyusun jadwal setelah memetakan kebutuhan.",
      ],
      [
        "Bisakah aplikasi lama tetap digunakan?",
        "Bisa, jika sistemnya menyediakan akses yang diperlukan. Kami meninjau API, struktur data, dan hak akses sebelum mengusulkan cara integrasi.",
      ],
      [
        "Siapa yang memiliki kode dan data?",
        "Kode dan data proyek menjadi milik Anda. Penyerahan kode sumber dan dokumentasi diatur dalam kesepakatan kerja sama.",
      ],
      [
        "Apakah tersedia dukungan setelah rilis?",
        "Ya. Kami dapat membantu pemantauan, pemeliharaan, perbaikan, dan pengembangan fitur lanjutan.",
      ],
      [
        "Bisakah kita menandatangani NDA?",
        "Bisa. Perjanjian kerahasiaan dapat disiapkan sebelum Anda membagikan informasi sensitif.",
      ],
    ],
  },
  contact: {
    label: "Kontak",
    title: "Ceritakan proyek Anda.",
    body: "Apa yang ingin Anda bangun dan siapa yang akan menggunakannya? Kami bantu memilih teknologi yang sesuai.",
    name: "Nama",
    email: "Email",
    company: "Perusahaan",
    optional: "opsional",
    interest: "Kebutuhan",
    message: "Tentang proyek",
    placeholder: "Apa yang ingin Anda bangun atau perbaiki?",
    choices: {
      general: "Konsultasi proyek",
      web: "Aplikasi web",
      mobile: "Aplikasi mobile",
      desktop: "Aplikasi desktop",
      ai: "Solusi AI",
      integration: "Integrasi & otomasi",
      other: "Lainnya",
    },
    submit: "Kirim pesan",
    sending: "Mengirim…",
    subject: "Aetheris | Diskusi proyek",
    openDraft: "Buka draf email",
    or: "atau hubungi kami lewat",
    feedback: {
      idle: "FormSubmit meneruskan pesan ke tim kami dan menyimpannya selama 30 hari.",
      sending: "Mohon tunggu sebentar.",
      waiting: "Masih menunggu konfirmasi. Butuh bantuan? Hubungi kami lewat",
      sent: "Pesan terkirim. Terima kasih! Kami akan membalas melalui email.",
      pending: "Pengiriman tertunda.",
      failed: "Pengiriman belum terkonfirmasi.",
    },
    copy: "Salin alamat email",
    copied: "Email disalin",
    invalid: "Lengkapi bagian ini.",
    back: "Kembali ke atas",
    office: "Kantor",
  },
};

export type Dict = typeof id;
const en: Dict = {
  skip: "Skip to content",
  nav: {
    links: [
      { id: "layanan", label: "Services" },
      { id: "portofolio", label: "Work" },
      { id: "cara-kerja", label: "Process" },
      { id: "tentang", label: "About" },
      { id: "faq", label: "FAQ" },
    ],
    cta: "Get in touch",
    menu: "Open menu",
    close: "Close menu",
    language: "Choose language",
    name: "Main navigation",
  },
  hero: {
    tag: "Software studio",
    title: ["Software", "built around", "your team."],
    subtitle:
      "We build web, mobile and desktop apps, connect your systems and automate everyday tasks with AI.",
    primary: "Start a conversation",
    secondary: "See our work",
    clients: "We’ve worked with",
    down: "Explore our services",
  },
  services: {
    label: "Services",
    title: "What can we build for you?",
    cta: "Discuss this service",
    items: {
      web: {
        name: "Web apps",
        body: "We build company websites and online stores, as well as internal portals for requests, approvals and reports.",
        features: ["Internal portals", "Dashboards", "Access controls"],
      },
      mobile: {
        name: "Mobile apps",
        body: "Customers can place orders in an app. Field teams can scan packages and submit proof of delivery straight from their phones.",
        features: ["iOS & Android", "Offline access", "Notifications"],
      },
      desktop: {
        name: "Desktop apps",
        body: "We build desktop software that connects to your equipment. Warehouse staff can scan incoming goods and print labels in one step.",
        features: ["Point of sale", "Inventory", "Device integration"],
      },
      ai: {
        name: "AI for business",
        body: "Choose a decision where AI could help. We develop a model, test its results with your team, and integrate it into your app.",
        features: ["Visual inspection", "Demand forecasting", "Document analysis"],
      },
      integration: {
        name: "Integration & automation",
        body: "Connect the apps your team already uses. When someone updates a record in one system, the others can sync automatically.",
        features: ["API integration", "Data sync", "Automated alerts"],
      },
    },
    mobile: {
      title: "Delivery",
      destination: "Destination",
      steps: ["Package scanned", "In transit", "Delivered"],
      confirmation: "Proof submitted",
    },
    desktop: {
      title: "Inventory",
      stock: "Stock levels",
      reader: "Scanner ready",
      items: ["Monitor", "Keyboard", "Mouse"],
      printed: "Label printed",
    },
    demo: "Sample workflow",
    portal: "Purchase requests",
    fields: ["Item", "Team", "Status"],
    rows: [
      ["Work devices", "Operations", "Submitted"],
      ["Office supplies", "Finance", "In review"],
      ["Software licenses", "IT", "Approved"],
    ],
    vision: "Part inspection",
    review: "Review needed",
    flow: ["Order form", "Approval", "Finance system", "Team alert"],
  },
  projects: {
    label: "Portfolio",
    title: "Selected work.",
    detail: "View project details",
    visit: "Visit",
    newTab: "in a new tab",
    close: "Close details",
    next: "Next project",
    cta: "Discuss a similar project",
    items: [
      {
        category: "Healthcare",
        title: "Medical image analysis",
        description:
          "Pradina AI helps clinicians review retinal images and X-rays. We brought the imaging system, AI model, and results viewer together in one application.",
        steps: [
          "The app receives images through a DICOM integration.",
          "The AI model analyzes the images and the app displays the results.",
          "Clinicians receive a notification and review the findings.",
        ],
      },
      {
        category: "Education",
        title: "Learning from every move",
        description:
          "Chesslify helps players understand their own games. AI analysis links mistakes on the board to lessons players can work through next.",
        steps: [
          "Players revisit the moves they made in a game.",
          "The analysis highlights areas for improvement.",
          "Players get practice material tailored to their needs.",
        ],
      },
      {
        category: "Manufacturing",
        title: "Engineering drawing and 3D model review",
        description:
          "OptiQC helps manufacturers check dimensions, tolerances and part geometry before production.",
        steps: [
          "The team uploads a technical drawing or a 3D model.",
          "AI flags unclear specifications or features that may be difficult to manufacture.",
          "The quality team reviews the findings and prepares a report.",
        ],
      },
      {
        category: "Humanitarian aid",
        title: "Technology for daily operations",
        description:
          "Aetheris provided technology support for the Indonesian Red Cross. We focused on making systems easy to use and suited to the organization’s day-to-day needs.",
        steps: [],
      },
    ],
  },
  industries: {
    label: "Industries",
    title: "Where can this technology help?",
    items: [
      ["Healthcare", "Connect medical imaging systems so clinicians can review results."],
      ["Manufacturing", "Inspect parts and monitor quality on the production line."],
      ["Education", "Adapt practice materials to each learner’s progress."],
      ["Public sector", "Build service portals and route approvals across departments."],
      ["Retail", "Track orders, payments, and inventory across stores."],
      ["Logistics", "Track shipments and plan inventory needs."],
    ],
  },
  process: {
    label: "Our process",
    title: "From idea to launch.",
    body: "Try the software early and help decide what we build next.",
    steps: [
      [
        "Discovery",
        "We walk through a workflow with the people who use it, identify bottlenecks, and agree on what to tackle first.",
      ],
      [
        "Solution design",
        "Your team reviews the prototype, data flows, and integration plan before development begins.",
      ],
      [
        "Development in stages",
        "We build the core features first so users can try them and give feedback early.",
      ],
      [
        "Testing & launch",
        "We test everyday scenarios with your team, fix issues, and launch the app.",
      ],
      [
        "Ongoing support",
        "We monitor usage, review feedback, and plan the next round of improvements with you.",
      ],
    ],
  },
  about: {
    label: "About Aetheris",
    title: "Based in Jakarta. Working alongside your team.",
    body: "PT Aetheris Teknologi Semesta is a software studio in Jakarta. We work with your team from the first design through launch and ongoing support.",
    more: "For example, drivers can log deliveries in a mobile app, warehouse staff can check inventory on desktop, and managers can track orders on the web. All three teams work with the same data.",
    pdf: "Download company profile",
    time: "Local time",
  },
  tech: { label: "Technology", title: "Technology we use", all: "Show all", less: "Show less" },
  faq: {
    label: "FAQ",
    title: "Common questions.",
    more: "More questions? Get in touch",
    items: [
      [
        "How do we get started?",
        "Tell us about one problem you want to solve and who it affects. We’ll work through priorities, scope, and estimated costs with you.",
      ],
      [
        "How can we work together?",
        "We can take on a single project, provide ongoing development support, or put together a dedicated team.",
      ],
      [
        "Should we build for web, mobile or desktop?",
        "Web apps work in a browser. Mobile apps suit people on the move, while desktop apps can connect directly to equipment like label printers. All three can share the same data.",
      ],
      [
        "How long does a project take?",
        "Timing depends on the features, available data, and integrations. A focused first version is often ready to test within weeks. We’ll propose a timeline once we understand your needs.",
      ],
      [
        "Can we keep using our existing apps?",
        "Yes, if those systems allow the access we need. We’ll review their APIs, data structures, and permissions before recommending an integration approach.",
      ],
      [
        "Who owns the code and data?",
        "You own the project code and data. Our agreement covers how we hand over the source code and documentation.",
      ],
      [
        "Do you offer support after launch?",
        "Yes. We can help with monitoring, maintenance, bug fixes, and new features.",
      ],
      [
        "Can we sign an NDA?",
        "Yes. We can put a confidentiality agreement in place before you share sensitive information.",
      ],
    ],
  },
  contact: {
    label: "Contact",
    title: "Tell us about your project.",
    body: "What would you like to build, and who will use it? We’ll help you choose the right technology.",
    name: "Name",
    email: "Email",
    company: "Company",
    optional: "optional",
    interest: "What you need",
    message: "About your project",
    placeholder: "What would you like to build or improve?",
    choices: {
      general: "Project consultation",
      web: "Web apps",
      mobile: "Mobile apps",
      desktop: "Desktop apps",
      ai: "AI solutions",
      integration: "Integration & automation",
      other: "Other",
    },
    submit: "Send message",
    sending: "Sending…",
    subject: "Aetheris | Project inquiry",
    openDraft: "Open email draft",
    or: "or contact us on",
    feedback: {
      idle: "FormSubmit forwards your message to our team and stores it for 30 days.",
      sending: "Please wait a moment.",
      waiting: "Still waiting for confirmation. For help, contact us on",
      sent: "Message sent. Thank you! We’ll reply by email.",
      pending: "Delivery is pending.",
      failed: "We couldn’t confirm delivery.",
    },
    copy: "Copy email address",
    copied: "Email address copied",
    invalid: "Please fill out this field.",
    back: "Back to top",
    office: "Office",
  },
};

export const content: Record<Lang, Dict> = { id, en };
