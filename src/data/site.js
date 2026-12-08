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
  tagline: 'Kaos, Jaket & Merchandise — Custom Sesuai Permintaan.',
  whatsappGreeting: 'Halo Kaos Gapura Merah Putih, saya ingin bertanya tentang pemesanan.',
  nav: [
    { label: 'Beranda', href: '#home' },
    { label: 'Tentang', href: '#about' },
    { label: 'Produk', href: '#products' },
        { label: 'Proses', href: '#process' },
    { label: 'Kontak', href: '#contact' },
    
  ],
  hero: {
    eyebrow: 'Kaos · Jaket · Merchandise',
    titleTop: 'Kaos, Jaket &',
    titleBottom: 'Merchandise Custom',
    description:
      'Dari kaos dan jaket hingga medali, nametag, dan totebag — semua bisa dibuat sesuai desain dan kebutuhanmu.',
    primaryCta: { label: 'Lihat Produk', href: '#products' },
    secondaryCta: {
      label: 'Pesan via WhatsApp',
      href: waLink('Halo Kaos Gapura Merah Putih, saya ingin membuat pesanan.'),
    },
    meta: ['Kaos · Jaket · Merchandise', 'Custom sesuai permintaan'],
    // GANTI dengan angka asli (jumlah proyek, tahun pengalaman, dll) jika sudah siap
    stats: [
      { value: '3', label: 'Lini produk' },
      { value: 'Custom', label: 'Sesuai permintaan' },
      { value: 'WA', label: 'Konsultasi cepat' },
    ],
  },
  about: {
    label: '01 / Tentang Kami',
    title: 'Satu tempat untuk semua kebutuhan custom.',
    paragraphs: [
      'Kaos Gapura Merah Putih adalah toko yang melayani pembuatan kaos, jaket, dan berbagai merchandise sesuai permintaan pelanggan — untuk komunitas, sekolah, instansi, perusahaan, maupun acara pribadi.',
      'Kamu cukup ceritakan ide dan jumlah yang dibutuhkan. Kami bantu dari pilihan bahan dan model sampai produk jadi, dengan detail yang diperhatikan satu per satu.',
    ],
    features: [
      'Kaos & jaket custom, pilihan bahan dan model fleksibel',
      'Sablon & bordir sesuai desain',
      'Medali, nametag, totebag, dan merchandise lainnya',
      'Bisa konsultasi desain sebelum produksi',
    ],
    badge: 'Dibuat dengan perhatian penuh',
  },
  products: {
    label: '02 / Produk',
    title: 'Pilih, lalu sesuaikan.',
    description:
      'Semua produk bisa disesuaikan dengan desain, warna, dan jumlah yang kamu butuhkan. Tekan "Tanya" untuk langsung chat via WhatsApp.',
    filters: ['Semua', 'Kaos', 'Jaket', 'Merchandise'],
    // shape: shirt | jacket | medal | nametag | tote | lanyard | keychain
    // tone:  sand | red | ink
    // image: (opsional) '/images/products/nama-file.jpg' — kalau diisi, foto menggantikan ilustrasi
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
      },
      {
        category: 'Merchandise',
        badge: 'Custom',
        name: 'Gantungan Kunci & Lainnya',
        description:
          'Gantungan kunci dan merchandise lain sesuai ide kamu. Ceritakan kebutuhanmu, kami carikan solusinya.',
        meta: 'Tanya via WhatsApp',
        shape: 'keychain',
        tone: 'ink',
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
      { label: 'Alamat', value: 'Jl. Raya Utama No. 88, Jakarta' },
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
        note: 'DP: GANTI (mis. 50%)',
      },
      {
        title: 'Produksi',
        description:
          'Pesanan dikerjakan: sablon, bordir, jahit, atau cetak sesuai jenis produk. Kamu bisa minta update foto progres.',
        note: 'Estimasi: GANTI hari kerja',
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
      { label: 'Minimal order', value: 'GANTI (mis. 12 pcs)' },
      { label: 'Estimasi produksi', value: 'GANTI (mis. 7–14 hari kerja)' },
      { label: 'Pembayaran', value: 'GANTI (mis. Transfer / QRIS)' },
    ],
    cta: 'Mulai Pesan Sekarang',
  },
}