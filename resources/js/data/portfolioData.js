export const profile = {
    initials: 'AB',
    monogram: 'ABZP',
    brandName: 'Aditya Bintang',
    brandSub: 'Studio',
    fullName: 'Aditya Bintang Zidan Pratama',
    role: 'Front-end Developer',
    location: 'Indonesia',
    status: 'Tersedia untuk Proyek',
    email: 'abzidanp2004@gmail.com',
    whatsappNumber: '6289510192271',
    whatsappDisplay: '0895-1019-2271',
    githubHandle: '@adityaa-z',
    githubUrl: 'https://github.com/adityaa-z',
    instagramHandle: '@adityaa.cb',
    instagramUrl: 'https://instagram.com/adityaa.cb',
    featuredSiteLabel: 'cupangklaten.my.id',
    featuredSiteUrl: 'https://cupangklaten.my.id',
};

export function buildWhatsAppUrl(message) {
    return `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
    { id: 'tentang', label: 'Tentang' },
    { id: 'keahlian', label: 'Keahlian' },
    { id: 'jasa', label: 'Jasa' },
    { id: 'proyek', label: 'Karya' },
    { id: 'kontak', label: 'Kontak' },
];

export const skills = [
    {
        id: 'laravel',
        index: '01',
        name: 'Laravel',
        category: 'BACKEND & FULLSTACK',
        meta: 'PHP · MVC · MySQL',
        description:
            'Framework PHP andalan untuk membangun struktur backend yang rapi, routing aman, dan integrasi database MySQL.',
    },
    {
        id: 'react-nextjs',
        index: '02',
        name: 'React & Next.js',
        category: 'FRONTEND',
        meta: 'React JS · Next.js · JavaScript',
        description:
            'Membangun antarmuka interaktif berbasis komponen dengan performa tinggi, animasi halus, dan SEO optimal.',
    },
    {
        id: 'tailwind',
        index: '03',
        name: 'Tailwind CSS',
        category: 'DESIGN SYSTEM',
        meta: 'Utility-First · Responsive UI',
        description:
            'Sistem styling terstruktur untuk konsistensi tipografi, grid presisi, serta dukungan mode gelap dan terang.',
    },
];

export const services = [
    {
        id: 'jasa-undangan-nikah',
        index: '01',
        tag: 'LAYANAN UTAMA',
        title: 'Jasa Undangan Pernikahan Web',
        price: 'Mulai Rp 99.000',
        turnaround: 'Pengerjaan 1–2 Hari',
        summary:
            'Undangan pernikahan berbasis website dengan tampilan editorial yang elegan, ringan dibuka dari WhatsApp, dan dirancang khusus mengikuti karakter acara Anda.',
        features: [
            'Nama tamu personal otomatis (?to=Nama+Tamu)',
            'Hitung mundur hari acara & peta Google Maps',
            'Galeri foto prewedding & musik latar pilihan',
            'Amplop digital (rekening / e-wallet) & buku ucapan RSVP',
        ],
        orderSubject: 'Pesan Jasa Undangan Pernikahan Web',
        orderMessage:
            'Halo Aditya, saya tertarik memesan Jasa Undangan Pernikahan Web. Boleh info detail paket dan contoh temanya?',
    },
    {
        id: 'jasa-web-custom',
        index: '02',
        tag: 'CUSTOM BUILD',
        title: 'Pembuatan Website & Katalog',
        price: 'Mulai Rp 350.000',
        turnaround: 'Pengerjaan 3–7 Hari',
        summary:
            'Pengembangan website portofolio personal, profil usaha, maupun etalase katalog produk modern dengan struktur kode yang rapi dan siap berkembang.',
        features: [
            'Desain responsif presisi untuk desktop & mobile',
            'Dukungan Mode Gelap & Terang (Dark / Light)',
            'Kode bersih berbasis React / Next.js / Laravel',
            'Bantuan setup domain & hosting sampai online',
        ],
        orderSubject: 'Konsultasi Pembuatan Website Custom',
        orderMessage:
            'Halo Aditya, saya ingin berkonsultasi mengenai pembuatan website custom untuk kebutuhan saya.',
    },
];

export const templateCategories = [
    { id: 'semua', label: 'Semua' },
    { id: 'undangan', label: 'Undangan' },
    { id: 'portofolio', label: 'Portofolio' },
    { id: 'bisnis', label: 'Bisnis & Lainnya' },
];

export const templates = [
    {
        id: 'tpl-undangan-ivory',
        code: 'TPL · 01',
        previewType: 'wedding-ivory',
        category: 'undangan',
        categoryLabel: 'Undangan',
        badge: 'Terlaris',
        title: 'Editorial Ivory — Undangan Pernikahan',
        price: 'Rp 149.000',
        summary:
            'Nuansa kertas gading hangat bergaya majalah pernikahan dengan tipografi serif, RSVP, galeri, dan amplop digital.',
        detail:
            'Template undangan pernikahan web bernuansa editorial klasik dengan animasi pembuka yang lembut, nama tamu personal via tautan, hitung mundur, integrasi Google Maps, galeri foto, dan amplop digital.',
        tags: ['Nama Tamu Personal', 'RSVP & Ucapan', 'Amplop Digital'],
        specs: [
            { label: 'Kategori', value: 'Undangan Pernikahan' },
            { label: 'Harga', value: 'Rp 149.000' },
            { label: 'Akses', value: 'Siap Pakai / Source Code' },
            { label: 'Status', value: 'Tersedia', isOk: true },
        ],
        orderSubject: 'Pesan Template: Editorial Ivory — Undangan Pernikahan',
        orderMessage:
            'Halo Aditya, saya tertarik dengan template "Editorial Ivory — Undangan Pernikahan" (Rp 149.000). Mohon info cara pemesanannya.',
    },
    {
        id: 'tpl-undangan-noir',
        code: 'TPL · 02',
        previewType: 'wedding-noir',
        category: 'undangan',
        categoryLabel: 'Undangan',
        badge: 'Siap Pakai',
        title: 'Minimalist Noir — Undangan Pernikahan',
        price: 'Rp 129.000',
        summary:
            'Estetika monokrom gelap yang tenang dan berkelas, ringan dibuka di semua perangkat lengkap dengan musik latar.',
        detail:
            'Dirancang untuk pasangan yang menyukai tampilan modern monokrom tanpa ornamen berlebihan. Dilengkapi cover pembuka, hitung mundur, galeri prewedding, peta lokasi, dan kolom ucapan.',
        tags: ['Monokrom Elegan', 'Musik Latar', 'Google Maps'],
        specs: [
            { label: 'Kategori', value: 'Undangan Pernikahan' },
            { label: 'Harga', value: 'Rp 129.000' },
            { label: 'Akses', value: 'Siap Pakai / Source Code' },
            { label: 'Status', value: 'Tersedia', isOk: true },
        ],
        orderSubject: 'Pesan Template: Minimalist Noir — Undangan Pernikahan',
        orderMessage:
            'Halo Aditya, saya tertarik dengan template "Minimalist Noir — Undangan Pernikahan" (Rp 129.000). Mohon info cara pemesanannya.',
    },
    {
        id: 'tpl-portofolio-editorial',
        code: 'TPL · 03',
        previewType: 'portfolio-dark',
        category: 'portofolio',
        categoryLabel: 'Portofolio',
        badge: 'Siap Pakai',
        title: 'Studio Dev — Template Portofolio',
        price: 'Rp 99.000',
        summary:
            'Template portofolio bergaya editorial studio dengan mode gelap/terang, modal detail proyek, dan data terpusat.',
        detail:
            'Cocok untuk developer, desainer, maupun freelancer yang ingin tampil kredibel. Semua teks, daftar proyek, dan kontak dapat diubah dari satu file konfigurasi.',
        tags: ['React / HTML', 'Dark & Light', 'Mudah Edit'],
        specs: [
            { label: 'Kategori', value: 'Portofolio' },
            { label: 'Harga', value: 'Rp 99.000' },
            { label: 'Akses', value: 'Source Code Lengkap' },
            { label: 'Status', value: 'Tersedia', isOk: true },
        ],
        orderSubject: 'Pesan Template: Studio Dev — Template Portofolio',
        orderMessage:
            'Halo Aditya, saya ingin membeli template "Studio Dev — Template Portofolio" (Rp 99.000). Mohon info pembayarannya.',
    },
    {
        id: 'tpl-portofolio-creative',
        code: 'TPL · 04',
        previewType: 'portfolio-warm',
        category: 'portofolio',
        categoryLabel: 'Portofolio',
        badge: 'Siap Pakai',
        title: 'Atelier Paper — Portofolio Kreatif',
        price: 'Rp 89.000',
        summary:
            'Layout asimetris bernuansa hangat untuk fotografer, desainer visual, atau kreator yang mengutamakan ruang karya.',
        detail:
            'Menonjolkan komposisi tipografi besar dan grid karya yang bersih dengan tombol CTA langsung menuju WhatsApp atau email.',
        tags: ['Grid Asimetris', 'SEO Friendly', 'Super Ringan'],
        specs: [
            { label: 'Kategori', value: 'Portofolio' },
            { label: 'Harga', value: 'Rp 89.000' },
            { label: 'Akses', value: 'Source Code Lengkap' },
            { label: 'Status', value: 'Tersedia', isOk: true },
        ],
        orderSubject: 'Pesan Template: Atelier Paper — Portofolio Kreatif',
        orderMessage:
            'Halo Aditya, saya ingin membeli template "Atelier Paper — Portofolio Kreatif" (Rp 89.000). Mohon info pembayarannya.',
    },
    {
        id: 'tpl-katalog-umkm',
        code: 'TPL · 05',
        previewType: 'catalog-store',
        category: 'bisnis',
        categoryLabel: 'Bisnis',
        badge: 'Siap Pakai',
        title: 'Etalase Katalog & Toko UMKM',
        price: 'Rp 179.000',
        summary:
            'Katalog produk modern dengan filter kategori, status stok, modal spesifikasi, dan tombol order langsung ke WhatsApp.',
        detail:
            'Terinspirasi dari tampilan galeri produk editorial. Ideal untuk UMKM, toko hobi, kuliner, atau katalog jasa yang ingin tampil rapi di mobile maupun desktop.',
        tags: ['Filter Kategori', 'Modal Detail', 'Order WhatsApp'],
        specs: [
            { label: 'Kategori', value: 'Bisnis & Katalog' },
            { label: 'Harga', value: 'Rp 179.000' },
            { label: 'Akses', value: 'Source Code Lengkap' },
            { label: 'Status', value: 'Tersedia', isOk: true },
        ],
        orderSubject: 'Pesan Template: Etalase Katalog & Toko UMKM',
        orderMessage:
            'Halo Aditya, saya ingin membeli template "Etalase Katalog & Toko UMKM" (Rp 179.000). Mohon info pembayarannya.',
    },
    {
        id: 'tpl-link-bio',
        code: 'TPL · 06',
        previewType: 'link-bio',
        category: 'bisnis',
        categoryLabel: 'Lainnya',
        badge: 'Hemat',
        title: 'Link Bio & Mini Landing Page',
        price: 'Rp 59.000',
        summary:
            'Halaman tautan bio eksklusif pengganti Linktree dengan desain bersih, cepat dibuka, dan bisa pakai domain sendiri.',
        detail:
            'Satukan seluruh tautan media sosial, katalog, dan tombol WhatsApp dalam satu halaman mobile-first yang rapi untuk bio Instagram dan TikTok.',
        tags: ['Mobile First', 'Domain Sendiri', 'Cepat'],
        specs: [
            { label: 'Kategori', value: 'Bisnis & Lainnya' },
            { label: 'Harga', value: 'Rp 59.000' },
            { label: 'Akses', value: 'Source Code Lengkap' },
            { label: 'Status', value: 'Tersedia', isOk: true },
        ],
        orderSubject: 'Pesan Template: Link Bio & Mini Landing Page',
        orderMessage:
            'Halo Aditya, saya ingin membeli template "Link Bio & Mini Landing Page" (Rp 59.000). Mohon info pembayarannya.',
    },
];

export const projects = [
    {
        id: 'cupang-klaten',
        code: 'KARYA · 01',
        previewType: 'project-cupang',
        kicker: 'STUDI KASUS 01 · E-COMMERCE & GALERI',
        modalKicker: 'CONTOH KARYA NYATA · LIVE PRODUCTION',
        title: 'Cupang Klaten',
        domain: 'cupangklaten.my.id',
        url: 'https://cupangklaten.my.id',
        year: '2025 — Sekarang',
        badge: 'Aktif (Live)',
        summary:
            'Website e-commerce katalog ikan cupang hias kelas kompetisi lengkap dengan manajemen stok, etalase galeri editorial, mode gelap & terang, serta integrasi database modern.',
        detail:
            'Dibangun dengan fokus pada kecepatan akses mobile, tampilan galeri yang tenang, pembaruan stok real-time berbasis MySQL, dan pengalaman belanja yang terhubung langsung ke WhatsApp.',
        tech: ['Next.js', 'Tailwind CSS', 'MySQL'],
        specs: [
            { label: 'Framework', value: 'Next.js' },
            { label: 'Styling', value: 'Tailwind CSS' },
            { label: 'Database', value: 'MySQL' },
            { label: 'Status', value: 'Aktif (Live)', isOk: true },
        ],
    },
];

export const contactChannels = [
    {
        label: 'WHATSAPP',
        value: '0895-1019-2271',
        href: buildWhatsAppUrl('Halo Aditya, saya mengunjungi portofolio Anda dan ingin berdiskusi.'),
        icon: 'fab fa-whatsapp',
        external: true,
        accent: 'wa',
    },
    {
        label: 'EMAIL',
        value: 'abzidanp2004@gmail.com',
        href: 'mailto:abzidanp2004@gmail.com',
        icon: 'fas fa-envelope',
        external: false,
    },
    {
        label: 'GITHUB',
        value: '@adityaa-z',
        href: 'https://github.com/adityaa-z',
        icon: 'fab fa-github',
        external: true,
    },
    {
        label: 'INSTAGRAM',
        value: '@adityaa.cb',
        href: 'https://instagram.com/adityaa.cb',
        icon: 'fab fa-instagram',
        external: true,
    },
];
