/**
 * Pusat konten company profile.
 * Edit teks, tautan, dan data di sini tanpa menyentuh komponen.
 *
 * ⚠️ TODO sebelum online: ganti semua data bertanda "GANTI" dengan data asli.
 */

// GANTI: nomor WhatsApp admin, format internasional tanpa + dan tanpa spasi (62...)
export const whatsappNumber = '6283114588512'

// Membuat link WhatsApp dengan pesan yang sudah terisi otomatis
export function waLink(message = '') {
  const base = `https://wa.me/${whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const site = {
  brandTop: 'Kaos Gapura',
  brandBottom: 'Merah Putih',
  brandFull: 'Kaos Gapura Merah Putih',
    tagline: 'Konveksi Kaos, Jaket & Merchandise — Custom Sesuai Permintaan.',
  whatsappGreeting: 'Halo Kaos Gapura Merah Putih, saya ingin bertanya tentang pemesanan produksi.',
  nav: [
    { label: 'Beranda', href: '#home' },
    { label: 'Tentang', href: '#about' },
    { label: 'Produk', href: '#products' },
        { label: 'Ukuran', href: '#sizes' },
        { label: 'Proses', href: '#process' },
    { label: 'Kontak', href: '#contact' },
    
  ],
  hero: {
    eyebrow: 'Konveksi · Kaos · Jaket · Merchandise',
    titleTop: 'Kaos, Jaket &',
    titleBottom: 'Merchandise Custom',
    description:
      'Konveksi kaos, jaket, dan merchandise custom. Dari desain, sablon, bordir, sampai jahit, semua dikerjakan sesuai kebutuhanmu.',
    primaryCta: { label: 'Lihat Produk', href: '#products' },
    secondaryCta: {
      label: 'Pesan via WhatsApp',
      href: waLink('Halo Kaos Gapura Merah Putih, saya ingin membuat pesanan.'),
    },
    meta: ['Kaos · Jaket · Merchandise', 'Custom sesuai permintaan'],
  },
  about: {
    label: '01 / Tentang Kami',
    title: 'Satu tempat untuk semua kebutuhan custom.',
     paragraphs: [
      'Kaos Gapura Merah Putih adalah konveksi yang memproduksi kaos, jaket, dan berbagai merchandise custom sesuai permintaan, untuk komunitas, sekolah, instansi, perusahaan, maupun acara pribadi.',
      'Kamu cukup ceritakan desain, jumlah, dan kebutuhanmu. Kami bantu dari pemilihan bahan dan model sampai produk jadi.'
    ],
    features: [
      'Produksi kaos & jaket custom',
      'Sablon & bordir sesuai desain',
      'Pilihan bahan, warna, dan model fleksibel',
      'Topi, Medali, nametag, totebag, dan merchandise lainnya',
    ],
    badge: '',
    // GANTI: foto workshop/tim, taruh di public/images/. Kosongkan ('') kalau belum ada.
    image: '/images/bgabout.png',
    // GANTI: tulis makna nama & logo dengan cerita aslimu
    
    audience: {
      title: 'Kami melayani',
      items: ['Komunitas', 'Sekolah & Kampus', 'Instansi', 'Perusahaan', 'Panitia Event', 'Perorangan'],
    },
    values: [
      {
        title: 'Bisa Dibantu Desain',
        text: 'Belum punya desain? Ceritakan idenya, kami bantu wujudkan jadi mockup.',
      },
      {
        title: 'Bahan & Model Fleksibel',
        text: 'Pilih bahan, warna, dan model sesuai kebutuhan dan anggaran.',
      },
      {
        title: 'Jumlah Fleksibel',
        text: 'Untuk pesanan kecil maupun besar, tanyakan dulu, kami carikan solusinya.',
      },
      {
        title: 'Hasil Rapi & Diperiksa',
        text: 'Setiap produk dicek sebelum dikemas dan dikirim.',
      },
    ],
  },
  products: {
    label: '02 / Produk',
    title: 'Pilih, lalu sesuaikan.',
    description:
      'Semua produk bisa disesuaikan dengan desain, warna, dan jumlah yang kamu butuhkan. Tekan "Tanya" untuk langsung chat via WhatsApp.',
    filters: ['Semua', 'Kaos', 'Jaket', 'Merchandise'],
    // shape: shirt | jacket | medal | nametag | tote | lanyard | keychain
    // tone:  sand | red | ink
    // Letakkan foto produk di public/images lalu isi image, misalnya '/images/kaos-custom.jpg'.
    items: [
      {
        category: 'Kaos',
        badge: 'Best Seller',
        name: 'Kaos Custom',
        description:
          'Kaos dengan sablon atau bordir sesuai desainmu. Cocok untuk komunitas, event, brand, dan seragam.',
        meta: 'Desain sesuai permintaan',
        shape: 'shirt',
        tone: 'red',
        image: 'public/images/kaosmp.webp',
      },
      {
        category: 'Kaos',
        badge: 'Ready',
        name: 'Kaos Polos',
        description:
          'Kaos polos berbagai warna dan ukuran, siap dipakai atau dijadikan dasar untuk disablon.',
        meta: 'Tanya stok & warna',
        shape: 'shirt',
        tone: 'sand',
        image: '',
      },
      {
        category: 'Jaket',
        badge: 'Custom',
        name: 'Jaket Hoodie & Zipper',
        description:
          'Jaket hoodie atau zipper dengan bordir/sablon logo. Pas untuk komunitas, kantor, dan tim.',
        meta: 'Bahan & model bisa dipilih',
        shape: 'jacket',
        tone: 'ink',
        image: '',
      },
      {
        category: 'Jaket',
        badge: 'Custom',
        name: 'Jaket Bomber & Varsity',
        description:
          'Jaket bomber atau varsity dengan detail custom: warna, bordir, dan label sesuai identitas kelompokmu.',
        meta: 'Tanya model tersedia',
        shape: 'jacket',
        tone: 'red',
        image: '',
      },
      {
        category: 'Merchandise',
        badge: 'Custom',
        name: 'Medali Custom',
        description:
          'Medali untuk lomba, event, dan penghargaan, dengan desain dan pita sesuai tema acara.',
        meta: 'Cocok untuk event',
        shape: 'medal',
        tone: 'sand',
        image: '',
      },
      {
        category: 'Merchandise',
        badge: 'Custom',
        name: 'Nametag Custom',
        description:
          'Nametag untuk panitia, peserta, karyawan, dan komunitas dengan desain yang rapi dan jelas.',
        meta: 'Desain sesuai permintaan',
        shape: 'nametag',
        tone: 'ink',
        image: '',
      },
      {
        category: 'Merchandise',
        badge: 'Custom',
        name: 'Totebag Custom',
        description:
          'Totebag dengan sablon desainmu. Praktis untuk souvenir, seminar kit, dan merchandise brand.',
        meta: 'Cocok untuk souvenir',
        shape: 'tote',
        tone: 'sand',
        image: '',
      },
      {
        category: 'Merchandise',
        badge: 'Custom',
        name: 'Lanyard Custom',
        description:
          'Tali lanyard dengan cetak nama atau logo untuk ID card panitia, peserta, dan karyawan.',
        meta: 'Tanya bahan tersedia',
        shape: 'lanyard',
        tone: 'red',
        image: 'public/images/lanyard.webp',
      },
            {
        category: 'Merchandise',
        badge: 'Custom',
        name: 'Topi Custom',
        description:
          'Topi dengan bordir atau sablon logo sesuai desainmu. Cocok untuk komunitas, tim, event, dan seragam.',
        meta: 'Tanya model tersedia',
        shape: 'cap',
        tone: 'red',
         image: 'public/images/topi.webp',
      },
    ],
  },
    gallery: {
    label: '03 / Portofolio',
    title: 'Sudah dipercaya mereka.',
    description:
      'Sebagian hasil produksi kami untuk instansi, sekolah, komunitas, dan perusahaan. Klik foto untuk memperbesar.',
    // GANTI: isi dengan foto & nama asli. Taruh foto di public/images/gallery/
    // image kosong ('') = tampil placeholder
    items: [
      { image: '/images/gallery/smapan.jpeg', client: 'SMA Negeri 8 Denpasar', project: 'Jaket', category: 'Kategori 1' },
      { image: '/images/gallery/slayersmansa.jpeg', client: 'SMA Negeri 1 Denpasar', project: 'Slayer', category: 'Kategori 2' },
      { image: '/images/gallery/sd3padsam.jpeg', client: 'SD Negeri 3 Padang Sambian', project: 'Polo', category: 'Kategori 3' },
      { image: '/images/gallery/pmrsmk2.jpeg', client: 'SMK Negeri 2 Denpasar', project: 'Jaket', category: 'Kategori 4' },
      { image: '/images/gallery/pmrresman.jpeg', client: 'SMA Negeri 2 Denpasar', project: 'Jaket', category: 'Kategori 5' },
      { image: '/images/gallery/paskibgriasta.jpeg', client: 'SMP PGRI 8 Denpasar', project: 'Jaket', category: 'Kategori 6' },
      { image: '/images/gallery/medaligriasta.jpeg', client: 'SMP PGRI 8 Denpasar', project: 'Medali', category: 'Kategori 7' },
      { image: '/images/gallery/lafavela.jpeg', client: 'La Vafela', project: 'Kaos', category: 'Kategori 8' },
      { image: '/images/gallery/jaketpmrmu.jpeg', client: 'MTs Miftahul Ulum Denpasar', project: 'Jaket', category: 'Kategori 9' },
      { image: '/images/gallery/griasta.jpeg', client: 'SMP PGRI 8 Denpasar', project: 'Jaket', category: 'Kategori 10' },
      { image: '/images/gallery/bajupolri2.jpeg', client: 'Polda Bali', project: 'Polo', category: 'Kategori 11' },
      { image: '/images/gallery/bajupolri.jpeg', client: 'Polda Bali', project: 'Polo', category: 'Kategori 12' },
      { image: '/images/gallery/alamjamurjaket.jpeg', client: 'Alam Jamur Denpasar', project: 'Jaket', category: 'Kategori 13' },
    ],
  },
    sizes: {
    label: '04 / Ukuran & Harga',
    title: 'Pilih ukuran yang pas.',
    description:
      'Panduan ukuran dan daftar harga. Semua ukuran dalam centimeter (cm). Bingung memilih? Tanyakan langsung ke admin.',
    howTo: [
      {
        title: 'Lebar',
        text: 'Ukur lebar kaos dari sisi kiri ke sisi kanan bagian dada, tepat di bawah lengan.',
      },
      {
        title: 'Panjang',
        text: 'Ukur panjang kaos dari titik tertinggi bahu (dekat leher) hingga bagian bawah kaos.',
      },
    ],
    // image: (opsional) taruh gambar size chart asli di public/images/size/, mis. '/images/size/kaos-standar.jpg'
    tabs: [
      {
        id: 'standar',
        label: 'Kaos Standar',
        image: '',
        showHowTo: true,
        tables: [
          {
            title: 'Kaos oblong standar',
            columns: ['S', 'M', 'L', 'XL', 'XXL'],
            rows: [
              { label: 'Lebar', values: [48, 52, 54, 56, 58] },
              { label: 'Panjang', values: [68, 70, 72, 74, 76] },
            ],
          },
        ],
        notes: [
          'Ukuran kaos standar, tidak oversized.',
          'Toleransi ukuran ±1–2 cm.',
          'Warna produk dapat sedikit berbeda karena pencahayaan atau layar perangkat.',
        ],
      },
      {
        id: 'oversize',
        label: 'Kaos Oversize',
        image: '',
        showHowTo: true,
        tables: [
          {
            title: 'Kaos oblong oversize',
            columns: ['S', 'M', 'L', 'XL', 'XXL'],
            rows: [
              { label: 'Lebar', values: [52, 54, 56, 58, 61] },
              { label: 'Panjang', values: [66, 68, 70, 72, 76] },
            ],
          },
        ],
        notes: [
          'Ukuran kaos oversize memiliki potongan lebih longgar.',
          'Toleransi ukuran ±1–2 cm.',
          'Warna produk dapat sedikit berbeda karena pencahayaan atau layar perangkat.',
        ],
      },
      {
        id: 'jersey',
        label: 'Jersey & Jaket',
        image: '',
        showHowTo: false,
        tables: [
          {
            title: 'Atasan — Dewasa Pria (slim & reguler)',
            columns: ['S', 'M', 'L', 'XL', '2XL', '4XL', '5XL'],
            rows: [
              { label: 'Panjang baju', values: [67, 70, 73, 76, 79, 85, 88] },
              { label: 'Lebar dada', values: [49, 51, 53, 55, 57, 61, 63] },
              { label: 'Lengan pendek', values: [19, 20, 21, 21.5, 22.5, 24.5, 25.5] },
              { label: 'Lengan panjang', values: [56, 57, 58, 59, 60, 61, 62] },
            ],
          },
          {
            title: 'Bawahan — Slim',
            columns: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
            rows: [
              { label: 'Lebar celana', values: [37, 41, 45, 49, 53, 57, 60, 60] },
              { label: 'Panjang celana', values: [60, 62, 64, 66, 68, 70, 72, 74] },
            ],
          },
          {
            title: 'Bawahan — Reguler',
            columns: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
            rows: [
              { label: 'Lebar celana', values: [43, 47, 51, 55, 59, 63, 66, 66] },
              { label: 'Panjang celana', values: [41, 43, 45, 47, 50, 52, 54, 54] },
            ],
          },
        ],
        notes: [],
        materials: [
          { title: 'Bahan jersey', items: ['Drifit Jarum 1.42 / 1.72', 'Drifit Golf', 'Serena', 'Drifit Milano', 'Drifit Benzema'] },
          { title: 'Bahan jaket', items: ['Scuba', 'Lotto', 'Polyel Atan', 'Diadora'] },
        ],
        prices: {
          title: 'Daftar harga',
          rows: [
            { item: 'Jersey Lengan Pendek', price: 85000 },
            { item: 'Celana Pendek', price: 65000 },
            { item: 'Setelan Atasan + Celana Pendek', price: 125000 },
            { item: 'Jersey Basket', price: 95000 },
            { item: 'Koko Moeslem Lengan Panjang', price: 110000 },
            { item: 'Jaket', price: 200000 },
            { item: 'Celana Training', price: 100000 },
          ],
          // GANTI jika perlu (mis. tulis "per pcs" atau keterangan harga partai)
          note: 'Harga dapat berubah sewaktu-waktu. Tanyakan via WhatsApp untuk harga terbaru dan harga partai.',
        },
      },
    ],
  },
  contact: {
    label: '03 / Hubungi Kami',
    title: 'Mari wujudkan ide kamu.',
    description:
      'Ceritakan kebutuhanmu. Pesan akan terkirim lewat WhatsApp, lalu tim kami membantu dari pilihan bahan sampai desain final.',
    topics: [
      { value: 'Kaos Custom', label: 'Kaos Custom' },
      { value: 'Jaket Custom', label: 'Jaket Custom' },
      { value: 'Medali', label: 'Medali' },
      { value: 'Nametag', label: 'Nametag' },
      { value: 'Totebag', label: 'Totebag' },
      { value: 'Merchandise Lainnya', label: 'Merchandise Lainnya' },
      { value: 'Lainnya', label: 'Lainnya' },
    ],
    // GANTI: nomor, email, alamat, dan jam kerja dengan data asli
    details: [
      { label: 'WhatsApp', value: '+62 831-1458-8512', href: waLink() },
      { label: 'Email', value: 'halo@gapuramerahputih.co.id', href: 'mailto:halo@gapuramerahputih.co.id' },
      { label: 'Alamat', value: 'Jl. Raya Tojan Jl. Raya Pering No.Br Blok C10, Pering, Kec. Blahbatuh, Kabupaten Gianyar, Bali' },
      { label: 'Jam kerja', value: 'Senin – Sabtu, 09.00 – 18.00 WIB' },
    ],
  },
  footer: {
    note: 'Kaos, jaket, dan merchandise custom sesuai permintaan.',
    tagline: 'Custom sesuai permintaan.',
    // GANTI: link ke akun asli
    socials: [
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'TikTok', href: 'https://tiktok.com' },
      { label: 'WhatsApp', href: waLink() },
    ],
  },
    process: {
    label: '03 / Proses Pemesanan',
    title: 'Dari pesan sampai jadi.',
    description:
      'Alurnya sederhana dan transparan. Kamu bisa memantau perkembangan pesanan lewat WhatsApp di setiap tahap.',
    // GANTI: sesuaikan langkah dan keterangan waktu dengan alur asli tokomu
    steps: [
      {
        title: 'Konsultasi',
        description:
          'Hubungi kami via WhatsApp. Ceritakan produk, jumlah, ukuran, warna, dan kebutuhanmu. Kami bantu pilih bahan dan model.',
        note: 'Gratis',
      },
      {
        title: 'Desain & Mockup',
        description:
          'Kirim desain atau logomu, atau minta dibantu. Kami buatkan mockup untuk kamu cek sebelum produksi.',
        note: 'Revisi sesuai kesepakatan',
      },
      {
        title: 'Konfirmasi & DP',
        description:
          'Setelah desain dan harga disetujui, lakukan pembayaran DP. Pesananmu masuk antrean produksi.',
        note: 'DP 50%',
      },
      {
        title: 'Produksi',
        description:
          'Pesanan dikerjakan: sablon, bordir, jahit, atau cetak sesuai jenis produk. Kamu bisa minta update foto progres.',
        note: '7 - 14 hari kerja',
      },
      {
        title: 'Pengecekan',
        description:
          'Setiap produk dicek ukuran, hasil cetak, dan kerapiannya sebelum dikemas. Kamu juga bisa minta foto hasil jadi.',
        note: 'Kontrol kualitas',
      },
      {
        title: 'Pelunasan & Pengiriman',
        description:
          'Lunasi sisa pembayaran, lalu pesanan dikirim ke alamatmu atau bisa diambil langsung di toko.',
        note: 'Kirim ke seluruh Indonesia',
      },
    ],
    info: [
      // GANTI dengan data asli
      { label: 'Minimal order', value: 'minimal 6 pcs' },
      { label: 'Estimasi produksi', value: '7–14 hari kerja' },
      { label: 'Pembayaran', value: 'Cash, Transfer, QRIS' },
    ],
    cta: 'Mulai Pesan Sekarang',
  },
}