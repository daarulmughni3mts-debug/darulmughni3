/* =====================================================================
   config.js  —  SEMUA ISI WEBSITE DIUBAH DI SINI
   Cukup ganti teks di dalam tanda kutip "...". Jangan hapus tanda koma (,)
   atau tanda kurung. Simpan, lalu refresh browser.
   ===================================================================== */

const SITE = {

  /* ---------- 1. IDENTITAS (tampil di header, footer, judul tab) ---------- */
  nama: {
    arab:  "المعهد العصري دار المغني المالكي للتربية الإسلامية ٣",
    atas:  "PONDOK PESANTREN MODERN PERPADUAN",
    utama: "DAARUL MUGHNI AL MAALIKI 3",
    singkat: "Daarul Mughni 3"            // dipakai di copyright
  },
  logo: "assets/images/logo-dm3.jpeg",    // logo kotak (ganti file-nya bila perlu)
  deskripsiSEO: "Website resmi Pondok Pesantren Modern Perpaduan Daarul Mughni Al Maaliki 3, Cijeruk, Bogor.",

  /* ---------- 2. MENU ---------- */
  // id harus sama dengan id section di index.html. Boleh tambah/hapus baris.
  menu: [
    { teks: "Beranda",    id: "beranda"   },
    { teks: "Profil",     id: "profil"    },
    { teks: "Pendiri",    id: "pendiri"   },
    { teks: "Panca Jiwa", id: "pancajiwa" },
    { teks: "Kegiatan",   id: "kegiatan"  },
    { teks: "Fasilitas",  id: "fasilitas" },
    { teks: "Video",      id: "video"     }
  ],
  tombolMenuPPDB: "Daftar PPDB",          // tombol emas di kanan menu

  /* ---------- 3. HERO (bagian paling atas) ---------- */
  hero: {
    lencana:   "SELAMAT DATANG",   // kosongkan "" untuk menyembunyikan
    judul:     "Menumbuhkan akhlak mulia, ilmu, dan jiwa pengabdian.",
    deskripsi: "Pondok pesantren modern yang memadukan pendidikan agama dan pendidikan umum, dalam lingkungan asrama yang tertata, ramah, dan penuh keteladanan.",
    foto:      "assets/images/masjid.png"     // foto gedung/santri (rasio tegak 4:5). Jika belum ada, logo ditampilkan.
  },

  /* ---------- 4. PROFIL ---------- */
  profil: {
    judul: "Profil Pesantren",
    paragraf: [
      "Pondok Pesantren Modern Perpaduan Daarul Mughni Al Maaliki 3 berada di Cijeruk, Kabupaten Bogor, Jawa Barat. Pesantren ini merupakan bagian dari keluarga besar Daarul Mughni Al Maaliki.",
      "Kami memadukan kurikulum pesantren dan pendidikan formal, sehingga santri tumbuh kuat dalam ilmu agama, cakap dalam ilmu umum, dan terbiasa hidup mandiri di asrama."
    ],
    visi: "Mencetak generasi berakhlak mulia, berilmu luas, dan berkhidmat bagi agama, bangsa, dan masyarakat.",
    misi: [
      "Menanamkan akhlak mulia dalam seluruh kehidupan santri.",
      "Menyelenggarakan pendidikan yang memadukan ilmu agama dan ilmu umum.",
      "Membiasakan kemandirian, kesederhanaan, dan keikhlasan.",
      "Membangun lingkungan belajar yang aman, tertib, dan ramah santri."
    ],
    fakta: [
      { label: "Lokasi",     isi: "Cijeruk, Kabupaten Bogor" },
      { label: "Sistem",     isi: "Boarding school (asrama)" },
      { label: "Pendidikan", isi: "Perpaduan kurikulum pesantren dan formal" },
      { label: "Santri",     isi: "Putra dan putri" }
    ]
  },

  /* ---------- 5. PENDIRI ---------- */
  pendiri: {
    judul: "Pendiri Pesantren",
    nama:  "KH. Mustopa Mughni, MA,",
    jabatan: "Pendiri & Pengasuh Pondok Pesantren Daarul Mughni Al Maaliki 3",
    foto:  "assets/images/kyai.jpeg",     // foto tegak 4:5
    bio: [
      "Beliau mendirikan dan membina Pondok Pesantren Daarul Mughni Al Maaliki di Klapanunggal, Kabupaten Bogor, yang kini berkembang hingga ke beberapa cabang.",
      "Di bawah bimbingan beliau, pesantren menjadi tempat santri belajar ilmu, beradab, dan berlatih berkhidmat."
    ],
    kutipan: "Pendidikan sejati adalah menata akhlak sebelum menambah ilmu."   // kosongkan "" bila tidak dipakai
  },

  /* ---------- 6. PANCA JIWA (5 butir) ---------- */
  pancaJiwa: {
    judul: "Panca Jiwa Pondok",
    pengantar: "Lima nilai yang menjadi ruh seluruh kegiatan di pesantren.",
    daftar: [
      { judul: "Berakhlakul Karimah", isi: "Adab kepada Allah, guru, orang tua, dan sesama menjadi dasar dari semua pendidikan." },
      { judul: "Keikhlasan",          isi: "Belajar dan beramal semata-mata mengharap ridha Allah, tanpa pamrih." },
      { judul: "Kesederhanaan",       isi: "Hidup apa adanya, tidak berlebihan, dan kuat menghadapi keadaan." },
      { judul: "Keilmuan",       isi: "Cinta ilmu dan semangat belajar tanpa henti, agama maupun umum." },
      { judul: "Berkhidmat",          isi: "Mengabdi dan memberi manfaat bagi pesantren, masyarakat, dan umat." }
    ]
  },

  /* ---------- 7. FOTO KEGIATAN ---------- */
  // Taruh file foto di assets/images/ lalu tulis namanya di sini.
  // Foto pertama tampil besar. Tambah/hapus baris sesuka Anda.
  kegiatan: {
    judul: "Galeri Pondok Pesantren",
    pengantar: "Sehari-hari di pesantren: belajar, beribadah, dan berkarya.",
    foto: [
      { src: "assets/images/peresmian dm3 .jpeg", judul: "Peresmian PPDM3 Bersama KH. Syukron Makmun" },
      { src: "assets/images/Pidato.JPG", judul: "Muhadoroh" },
      { src: "assets/images/burdh.png", judul: "Pembacaan Shalawat Burdah" },
      { src: "assets/images/dlp.png", judul: "Pelajaran Digital Literasi dan Penulisan" },
      { src: "assets/images/belajar malam.png", judul: "Belajar Malam" },
      { src: "assets/images/syaikh (2).JPG", judul: "Kedatangan Tamu Syaikh Hafidz Abdurahman Khair (Dubai)" }
    ]
  },

  /* ---------- 8. FOTO FASILITAS ---------- */
  fasilitas: {
    judul: "Fasilitas",
    pengantar: "Sarana yang mendukung santri belajar dan tinggal dengan nyaman.",
    foto: [
      { src: "assets/images/masjid.png", judul: "Masjid",        ket: "Pusat ibadah dan kegiatan santri." },
      { src: "assets/images/kelas.jpeg", judul: "Kelas",        ket: "Ruang belajar yang nyaman." },
      { src: "assets/images/kamar.jpeg", judul: "Kamar",        ket: "Tempat tinggal santri." },
      { src: "assets/images/ranjang.jpeg", judul: "Ranjang Tidur",  ket: "Tempat tidur yang nyaman." },
      { src: "assets/images/lab komputer.jpeg", judul: "Lab",  ket: "Sarana praktik komputer." },
      { src: "assets/images/dmart.jpeg", judul: "Kantin Pesantren",      ket: "Tempat jajanan santri." }
    ]
  },

  /* ---------- 9. VIDEO TOUR YOUTUBE ---------- */
  // Cara ambil ID: dari link https://www.youtube.com/watch?v=ABCDEFGHIJK  → ID = ABCDEFGHIJK
  video: {
    judul: "Video Tour Pesantren",
    pengantar: "Lihat langsung suasana pesantren dari dalam.",
    utama: { id: "https://youtu.be/h7iIAl9Sy1Y?si=ny69ajFkhTKpqsHY", judul: "Tour Pondok Pesantren Daarul Mughni Al Maaliki 3" },
    // Video tambahan (opsional). Kosongkan [] jika tidak perlu.
    lainnya: [
      // { id: "ID_VIDEO_2", judul: "Kegiatan harian santri" },
      // { id: "ID_VIDEO_3", judul: "Profil pesantren" }
    ]
  },

  /* ---------- 10. PPDB & BROSUR ---------- */
  ppdb: {
    judul: "Penerimaan Santri Baru (PPDB)",
    deskripsi: "Pendaftaran santri baru tahun ajaran berikutnya telah dibuka. Daftar secara online atau unduh brosur untuk melihat informasi lengkap.",
    linkDaftar:  "https://linkfly.to/81103l3fQ9s",      // link formulir / website PPDB
    linkBrosur:  "file:///C:/Users/user/Documents/WEB%20PROFIL%20PPDM3/pesantren-dm3/pesantren-dm3/assets/brosur/brosur%20dm3%202027.pdf",           // file PDF di folder assets/brosur ATAU link Google Drive
    teksDaftar:  "Daftar PPDB Online",
    teksBrosur:  "Unduh Brosur",
    alur: [
      "Isi formulir pendaftaran online",
      "Lengkapi berkas dan biaya pendaftaran",
      "Ikuti tes masuk dan wawancara",
      "Pengumuman dan daftar ulang"
    ]
  },

  /* ---------- 11. KONTAK & SOSIAL MEDIA ---------- */
  kontak: {
    alamat: "Cijeruk, Kabupaten Bogor, Jawa Barat",       // ← ganti dengan alamat lengkap + kode pos
    email:  "ppdaarulmughni@gmail.com",
    whatsapp: "62822550505",                            // format 62..., tanpa +, tanpa spasi, tanpa 0 di depan
    namaAdmin: "Admin Pondok",
    pesanWA: "Assalamu'alaikum, saya ingin bertanya tentang pendaftaran santri baru."
  },
  sosmed: {
    instagram: "https://www.instagram.com/daarulmughni3.official?exln=eHdocnB5OTljMDZw",
    facebook:  "https://www.facebook.com/share/1DjZESp5fZ/",
    youtube:   "https://youtube.com/@daarulmughnialmaaliki3official?si=_3pQem1tEIQpDbVX",
    tiktok:    "https://www.tiktok.com/@daarulmughni3.official"   // ← GANTI dengan link akun TikTok yang asli
    
    // hapus salah satu baris jika tidak punya akun tersebut
  },

  /* ---------- 12. FOOTER ---------- */
  footer: {
    judulMenu: "Jelajah",
    judulSosmed: "Media Sosial",
    judulKontak: "Hubungi Kami",
    copyright: "All rights reserved"
  }
};
