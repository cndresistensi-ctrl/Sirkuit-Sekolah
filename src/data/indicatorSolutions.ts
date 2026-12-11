import {
  ComponentId,
  ComponentPlaybook,
  IndicatorSolution,
} from '../types/schoolPcb';

export const INDICATOR_SOLUTIONS: Record<string, IndicatorSolution> = {
  u1_rkjm: {
    quickFix:
      'Susun kalender prioritas 30 hari ke depan dan lakukan rapat koordinasi singkat 20 menit setiap awal pekan untuk mengecek agenda RKT yang tertunda.',
    systemicFix:
      'Tetapkan jadwal evaluasi RKT bulanan berbasis daftar periksa digital per wakil kepala/unit agar kendala terdeteksi sebelum menumpuk di akhir semester.',
    picUnit: 'Kepala Sekolah / Pimpinan Pondok & Para Wakil',
    circuitImpact:
      'Menstabilkan sinyal clock U1 sehingga jadwal kerja kurikulum, sarpras, dan kesiswaan kembali serempak.',
  },
  u1_transparansi: {
    quickFix:
      'Rangkum SOP layanan inti dan pembagian tugas guru/staf dalam 1 dokumen ringkas lalu bagikan di grup resmi serta papan pengumuman guru.',
    systemicFix:
      'Bangun portal/folder dokumen tata kelola terpusat yang memuat SK tugas, alur pengajuan kegiatan, dan ringkasan realisasi RKAS terbuka.',
    picUnit: 'Kepala Sekolah & Kepala Tata Usaha',
    circuitImpact:
      'Menghilangkan kebingungan jalur perintah (bus addressing) antar-komponen di papan sirkuit sekolah.',
  },
  u1_iklim_kerja: {
    quickFix:
      'Buka sesi dialog terbuka 1-on-1 atau forum dengar pendapat guru/ustaz tanpa formalitas kaku untuk menyerap kendala beban kerja.',
    systemicFix:
      'Terapkan survei iklim kerja anonim tiap akhir semester dan tindak lanjuti dengan pemerataan tugas tambahan serta program apresiasi kinerja.',
    picUnit: 'Kepala Sekolah & Tim Manajemen Mutu',
    circuitImpact:
      'Mengurangi hambatan internal dan menjaga daya tahan kerja seluruh personel sekolah.',
  },
  u1_respons: {
    quickFix:
      'Tunjuk satu kanal pelaporan kendala harian yang langsung ditangani tim piket/wakil kepala maksimal dalam 2×24 jam.',
    systemicFix:
      'Tetapkan standar waktu penyelesaian (SLA) untuk setiap kategori kendala operasional dan tinjau statusnya setiap rapat mingguan.',
    picUnit: 'Kepala Sekolah & Waka Bidang Terkait',
    circuitImpact:
      'Mempercepat respons gangguan (interrupt latency) sebelum masalah kecil menjalar ke komponen lain.',
  },
  u1_kemitraan_yayasan: {
    quickFix:
      'Susun ringkasan agenda strategis sekolah untuk dibahas dalam pertemuan koordinasi bersama pengurus yayasan/pengasuh dan komite pekan ini.',
    systemicFix:
      'Tetapkan jadwal koordinasi triwulanan yayasan-komite dan kelola bundel bukti fisik 8 Standar Akreditasi secara rutin tiap akhir semester.',
    picUnit: 'Kepala Sekolah, Pengurus Yayasan & Komite',
    circuitImpact:
      'Menyelaraskan protokol sinyal tata kelola U1 dengan kebijakan yayasan dan standar akreditasi nasional.',
  },
  u1_sinkron_pengasuh: {
    quickFix:
      'Satukan kalender kegiatan bulanan antara Kepala Sekolah Formal, Pengasuh Pondok, dan Kepala Asrama dalam rapat koordinasi 30 menit pekan ini.',
    systemicFix:
      'Terbitkan Kalender Terpadu Sekolah–Pesantren setiap awal semester serta tata tertib tunggal santri agar tidak ada aturan ganda.',
    picUnit: 'Kepala Sekolah, Pengasuh Pondok & Kepala Asrama',
    circuitImpact:
      'Menghilangkan konflik clock ganda pada U1 sehingga ritme sekolah pagi dan kegiatan asrama malam saling menguatkan.',
  },
  vr1_serapan: {
    quickFix:
      'Lakukan audit kas dan berkas SPJ yang tertunda pekan ini serta percepat pencairan kebutuhan kegiatan belajar yang sudah disetujui RKAS.',
    systemicFix:
      'Buat jadwal pencairan anggaran per bulan/triwulan lengkap dengan tenggat pengumpulan bukti SPJ maksimal H+5 setelah kegiatan.',
    picUnit: 'Bendahara Sekolah & Kepala Sekolah',
    circuitImpact:
      'Menjamin tegangan daya keuangan tetap stabil di 5.0V tanpa kekurangan dana mendadak.',
  },
  vr1_kelas: {
    quickFix:
      'Petakan 5 kerusakan kelas/sanitasi paling mendesak (lampu mati, keran bocor, kunci/engsel rusak) dan perbaiki dalam pekan berjalan.',
    systemicFix:
      'Terapkan inspeksi fisik ruang kelas dan asrama/toilet tiap akhir bulan menggunakan kartu cek sarpras rutin.',
    picUnit: 'Waka Sarpras & Petugas Pemeliharaan',
    circuitImpact:
      'Mencegah gangguan kenyamanan belajar (thermal noise) pada ruang kelas dan komponen pengajaran Q1.',
  },
  vr1_lab_ict: {
    quickFix:
      'Servis perangkat proyektor/komputer yang rusak ringan dan atur ulang titik akses Wi-Fi pada area kelas yang sinyalnya lemah.',
    systemicFix:
      'Jadwalkan peremajaan bertahap alat praktikum dan langganan bandwidth internet khusus pembelajaran setiap tahun anggaran RKAS.',
    picUnit: 'Waka Sarpras & Kepala Lab / Operator TIK',
    circuitImpact:
      'Menjaga pasokan daya teknologi pembelajaran agar metode ajar aktif di Q1 berjalan tanpa hambatan.',
  },
  vr1_cadangan: {
    quickFix:
      'Sisihkan pos dana tak terduga pemeliharaan darurat melalui pergeseran anggaran non-prioritas pada revisi RKAS terdekat.',
    systemicFix:
      'Kunci alokasi minimal 10% anggaran pemeliharaan rutin sejak awal penyusunan RKAS tahun ajaran baru.',
    picUnit: 'Bendahara & Waka Sarpras',
    circuitImpact:
      'Berfungsi sebagai kapasitor penyangga (decoupling capacitor) saat terjadi kerusakan sarana mendadak.',
  },
  vr1_inventaris_aset: {
    quickFix:
      'Periksa fungsi APAR, kotak P3K, panel listrik rawan, serta pompa/tandon air bersih dan lengkapi label inventaris pada barang baru pekan ini.',
    systemicFix:
      'Lakukan pemutakhiran Buku Induk Inventaris (KIB/KIR) tiap semester serta jadwalkan servis berkala instalasi listrik, air, dan alat keselamatan K3.',
    picUnit: 'Waka Sarpras, Petugas Aset & Tim K3',
    circuitImpact:
      'Berfungsi sebagai sekring pengaman dan grounding komponen VR1 agar operasional kelas dan asrama bebas gangguan fisik.',
  },
  vr1_asrama_dapur: {
    quickFix:
      'Inspeksi mendadak kamar asrama padat, perbaikan bilik MCK tersumbat, dan cek kebersihan area penyimpanan bahan pangan dapur pekan ini.',
    systemicFix:
      'Tetapkan standar kapasitas maksimal kamar asrama, jadwal piket kebersihan MCK harian, dan audit siklus menu gizi seimbang setiap bulan.',
    picUnit: 'Kepala Asrama, Kepala Dapur & Waka Sarpras',
    circuitImpact:
      'Menjaga suplai daya dasar fisik dan kesehatan santri selama 24 jam agar siap mengikuti pelajaran sekolah dan diniyah.',
  },
  m1_perangkat: {
    quickFix:
      'Kumpulkan guru per rumpun mata pelajaran (MGMP internal) selama 2 jam untuk melengkapi modul ajar yang belum lengkap dengan template seragam.',
    systemicFix:
      'Sediakan bank modul ajar dan ATP bersama di penyimpanan sekolah yang ditelaah tim kurikulum sebelum awal semester.',
    picUnit: 'Waka Kurikulum & Koordinator MGMP',
    circuitImpact:
      'Memastikan sinyal instruksi belajar dari memori M1 ke guru Q1 utuh dan seragam.',
  },
  m1_proyek: {
    quickFix:
      'Sederhanakan jadwal fasilitasi proyek dan bentuk tim pendamping lintas mapel agar siswa langsung mendapat arahan jelas tiap pekan.',
    systemicFix:
      'Masukkan jadwal blok kokurikuler ke dalam jadwal pelajaran induk sejak awal semester lengkap dengan rubrik penilaian karya.',
    picUnit: 'Waka Kurikulum & Koordinator Proyek',
    circuitImpact:
      'Mengaktifkan pemrosesan paralel kokurikuler tanpa membebani jam tatap muka inti.',
  },
  m1_literasi: {
    quickFix:
      'Terapkan program 15 menit membaca di awal jam pelajaran atau waktu pondok serta pamerkan buku baru di area yang mudah dijangkau siswa.',
    systemicFix:
      'Integrasikan tugas proyek literasi antar-mapel dengan kunjungan perpustakaan terjadwal dan koleksi bahan bacaan digital.',
    picUnit: 'Kepala Perpustakaan & Tim Literasi',
    circuitImpact:
      'Meningkatkan lebar pita akses referensi (memory bandwidth) untuk mendukung kualitas asesmen siswa.',
  },
  m1_dapodik: {
    quickFix:
      'Lakukan pencocokan data residu NISN/rombel antara operator dengan wali kelas untuk menuntaskan seluruh data invalid minggu ini.',
    systemicFix:
      'Terapkan verifikasi data dua tahap setiap awal semester dan simulasi pengisian e-Rapor H-14 sebelum tenggat rapor.',
    picUnit: 'Operator Sekolah & Wali Kelas',
    circuitImpact:
      'Menjaga integritas data administrasi (ECC) agar pelaporan mutu dan bantuan pemerintah bebas galat.',
  },
  m1_asesmen_formatif: {
    quickFix:
      'Terapkan format kisi-kisi standar untuk ulangan terdekat dan kumpulkan salinan nilai seluruh kelas ke folder arsip digital sekolah.',
    systemicFix:
      'Bentuk tim telaah soal per rumpun mapel untuk meningkatkan porsi soal literasi/numerasi bernalar serta amankan cadangan arsip nilai & ijazah di cloud.',
    picUnit: 'Waka Kurikulum, Guru Mapel & Operator Arsip',
    circuitImpact:
      'Memastikan checksum penilaian dan cadangan memori non-volatil di M1 akurat serta aman jangka panjang.',
  },
  m1_diniyah_tahfidz: {
    quickFix:
      'Susun ulang jadwal halaqah tahfidz dan diniyah sore agar tidak bertabrakan dengan jam remedial/ekstrakurikuler sekolah formal.',
    systemicFix:
      'Integrasikan silabus berjenjang Diniyah, Tahfidz, dan pembiasaan bahasa ke dalam kalender kurikulum terpadu lengkap dengan buku mutabaah seragam.',
    picUnit: 'Waka Kurikulum, Koordinator Diniyah & Koordinator Tahfidz',
    circuitImpact:
      'Mengharmoniskan memori kurikulum sekolah formal dan kepesantriannya di M1 tanpa membebani daya serap santri.',
  },
  q1_hadir: {
    quickFix:
      'Aktifkan sistem guru piket dengan bank lembar tugas terstruktur agar kelas yang gurunya berhalangan tetap belajar efektif.',
    systemicFix:
      'Tinjau rekap kehadiran mengajar bulanan, cari akar kendala (jadwal bentrok atau sakit berulang), dan susun skema pengganti resmi.',
    picUnit: 'Waka Kurikulum & Guru Piket',
    circuitImpact:
      'Menghilangkan jeda daya (zero duty-cycle drop) pada pengajaran di ruang kelas.',
  },
  q1_kompetensi: {
    quickFix:
      'Adakan sesi berbagi praktik baik berdurasi 45 menit antar-guru di internal sekolah tanpa menunggu undangan pelatihan luar.',
    systemicFix:
      'Jadwalkan komunitas belajar (Kombel) rutin dua mingguan dan alokasikan dana pelatihan kompetensi pedagogik di RKAS.',
    picUnit: 'Waka Kurikulum & Koordinator Kombel Guru',
    circuitImpact:
      'Memperbarui kapasitas driver Q1 agar teknik mengajar tetap relevan dan bertenaga.',
  },
  q1_rasio: {
    quickFix:
      'Audit ulang jadwal mengajar guru yang melebihi 28 JP dan distribusikan sebagian tugas piket/pembinaan kepada guru dengan jam lebih longgar.',
    systemicFix:
      'Rencanakan formasi kebutuhan guru per mapel dan batasi tugas rangkap administratif berlebih sebelum pembagian SK tahun ajaran baru.',
    picUnit: 'Kepala Sekolah & Waka Kurikulum',
    circuitImpact:
      'Menyeimbangkan beban arus (load balancing) agar tidak terjadi kelelahan/overheat pada guru inti.',
  },
  q1_inovasi: {
    quickFix:
      'Bagikan 3 contoh aktivitas kelas interaktif siap pakai (diskusi pasangan, studi kasus, kuis cepat) untuk langsung dicoba guru pekan ini.',
    systemicFix:
      'Lakukan observasi kelas kolaboratif (peer observation) yang berfokus pada umpan balik metode aktif dan diferensiasi belajar.',
    picUnit: 'Tim Supervisi & Para Guru',
    circuitImpact:
      'Meningkatkan kualitas penguatan sinyal pembelajaran menuju port siswa J1.',
  },
  q1_apresiasi_tendik: {
    quickFix:
      'Pastikan pencairan gaji/insentif tendik tepat waktu pada awal bulan dan berikan pengakuan terbuka atas kontribusi mereka saat rapat bulanan atau apel lembaga.',
    systemicFix:
      'Tetapkan program apresiasi Tendik Teladan setiap semester, kejelasan uraian tugas tanpa lembur tak tercatat, serta alokasikan anggaran pelatihan teknis tendik di RKAS.',
    picUnit: 'Kepala Sekolah, Kepala TU & Bendahara',
    circuitImpact:
      'Menjaga kestabilan bias dan pendinginan driver pendukung Q1 agar layanan administrasi, data, perpustakaan, dan kebersihan tetap sigap menopang kelas.',
  },
  q1_musyrif_asrama: {
    quickFix:
      'Terapkan jadwal shift piket malam musyrif yang jelas agar tidak ada rayon asrama kosong pengawasan dan tata ulang pembagian santri per musyrif.',
    systemicFix:
      'Tetapkan rasio ideal maksimal 1 musyrif mendampingi 20 santri, berikan hak libur bergilir yang terstruktur, serta latih pengasuhan humanis ramah anak.',
    picUnit: 'Kepala Pengasuhan/Asrama & Pimpinan Pondok',
    circuitImpact:
      'Mencegah kelelahan (overheat) pengasuh 24 jam pada driver Q1 sehingga pendampingan santri di asrama tetap hangat dan aman.',
  },
  j1_hadir_siswa: {
    quickFix:
      'Wajibkan wali kelas menghubungi orang tua pada hari yang sama jika siswa tidak hadir 2 hari berturut-turut tanpa keterangan.',
    systemicFix:
      'Bangun sistem pemantauan presensi harian terpadu dengan BK dan pengasuhan untuk menangani siswa rawan absen lebih awal.',
    picUnit: 'Waka Kesiswaan, Wali Kelas & Guru BK',
    circuitImpact:
      'Menjaga koneksi aktif (link uptime) siswa agar tidak tertinggal dari arus pembelajaran.',
  },
  j1_ortu: {
    quickFix:
      'Kirimkan ringkasan perkembangan belajar tengah semester serta adakan sesi konsultasi singkat (tatap muka atau daring 30 menit) sesuai jam luang wali murid.',
    systemicFix:
      'Jadwalkan pertemuan rutin komite dan forum orang tua per jenjang minimal dua kali per semester dengan agenda solusi bersama.',
    picUnit: 'Waka Kesiswaan, Wali Kelas & Humas',
    circuitImpact:
      'Memulihkan protokol komunikasi dua arah (handshake) antara sekolah dan keluarga.',
  },
  j1_ekskul: {
    quickFix:
      'Survei minat siswa terhadap pilihan ekskul saat ini dan jadwalkan pentas karya/lomba internal antar-kelas untuk memicu partisipasi.',
    systemicFix:
      'Evaluasi pembina dan jadwal latihan ekskul tiap semester serta akomodasi prestasi non-akademik dalam penghargaan siswa.',
    picUnit: 'Waka Kesiswaan & Pembina Ekstrakurikuler',
    circuitImpact:
      'Mengoptimalkan port ekspansi minat dan bakat siswa secara merata.',
  },
  j1_iklim_aman: {
    quickFix:
      'Aktifkan kanal aduan rahasia siswa (kotak aduan fisik & tautan daring) yang diperiksa rutin oleh tim TPPK dan BK setiap minggu.',
    systemicFix:
      'Laksanakan sosialisasi anti-perundungan berkala, pelatihan mediasi bagi wali kelas/pengasuh asrama, dan survei rasa aman tiap semester.',
    picUnit: 'Tim TPPK, Guru BK & Waka Kesiswaan',
    circuitImpact:
      'Memberikan proteksi lonjakan (surge protection) agar iklim belajar siswa aman dan kondusif.',
  },
  j1_kesehatan_karakter: {
    quickFix:
      'Lengkapi obat dasar P3K di ruang UKS yang kosong dan aktifkan jadwal pendampingan pembiasaan adab/ibadah harian oleh wali kelas atau musyrif.',
    systemicFix:
      'Jalankan kemitraan skrining kesehatan berkala bersama puskesmas setempat serta evaluasi rutin buku pantau ibadah dan akhlak siswa tiap bulan.',
    picUnit: 'Waka Kesiswaan/Kesantrian, Pembina UKS & Wali Kelas',
    circuitImpact:
      'Menstabilkan ketahanan fisik dan karakter siswa di port J1 agar siap menerima proses pembelajaran.',
  },
  j1_perizinan_walisantri: {
    quickFix:
      'Terapkan pencatatan wajib izin keluar/pulang di pos keamanan dengan konfirmasi telepon/pesan wali santri sebelum santri meninggalkan pondok.',
    systemicFix:
      'Gunakan kartu penjemput resmi/aplikasi izin santri dan jadwalkan pengiriman ringkasan bulanan hafalan, ibadah, serta kesehatan ke wali santri.',
    picUnit: 'Keamanan Pondok, Pengasuhan & Wali Kelas/Musyrif',
    circuitImpact:
      'Mengamankan gerbang I/O J1 serta menjaga kepercayaan wali santri jarak jauh melalui komunikasi dua arah yang teratur.',
  },
  j1_kelelahan_santri: {
    quickFix:
      'Kunci jam padam lampu tidur asrama maksimal pukul 22.00 WIB, hentikan kegiatan tambahan larut malam, dan periksa kesehatan santri yang sering mengantuk di kelas.',
    systemicFix:
      'Audit keseimbangan jadwal 24 jam santri per semester agar selalu tersedia jeda istirahat siang/sore (qailulah & rekreasi sehat) serta pantau tren kunjungan UKS bulanan.',
    picUnit: 'Pengasuhan Santri, Waka Kesiswaan/Kesantrian & Pembina UKS',
    circuitImpact:
      'Mencegah thermal overload pada peserta didik sehingga konsentrasi belajar, hafalan tahfidz, dan daya tahan tubuh santri tetap optimal.',
  },
  ic2_ketuntasan: {
    quickFix:
      'Petakan siswa yang belum tuntas KKTP pada kompetensi dasar lalu gelar klinik remedial kelompok kecil sebelum masuk materi baru.',
    systemicFix:
      'Terapkan asesmen diagnostik awal bab agar guru dapat memberi pendampingan lebih dini sebelum ujian sumatif.',
    picUnit: 'Guru Mapel & Waka Kurikulum',
    circuitImpact:
      'Menjaga akurasi sinyal hasil belajar agar kesenjangan antar-siswa tidak melebar.',
  },
  ic2_rapor_mutu: {
    quickFix:
      'Identifikasi 2 indikator terendah di Rapor Pendidikan (misal numerasi atau literasi) dan sisipkan latihan soal penalaran 10 menit di kelas.',
    systemicFix:
      'Jadikan rekomendasi Rapor Pendidikan sebagai acuan utama penyusunan program prioritas dan anggaran RKAS tahun berikutnya.',
    picUnit: 'Tim Penjaminan Mutu Sekolah (TPMS) & Waka Kurikulum',
    circuitImpact:
      'Menyelaraskan tegangan referensi sekolah dengan standar mutu pendidikan nasional.',
  },
  ic2_supervisi: {
    quickFix:
      'Jadwalkan sesi coaching 15 menit bagi guru yang baru disupervisi untuk menyepakati 1 perbaikan konkret dan cek ulang 3 minggu lagi.',
    systemicFix:
      'Tutup setiap siklus supervisi akademik dengan rencana pendampingan individu serta evaluasi ulang sebelum akhir semester.',
    picUnit: 'Kepala Sekolah & Tim Supervisor',
    circuitImpact:
      'Menutup loop umpan balik (closed-loop feedback) dari IC2 kembali ke U1 dan Q1.',
  },
  ic2_kelulusan: {
    quickFix:
      'Lakukan pendataan rencana studi lanjut/kerja seluruh siswa tingkat akhir dan adakan bimbingan intensif bagi yang belum punya arah jelas.',
    systemicFix:
      'Bangun program bimbingan karier, kemitraan perguruan tinggi/industri, dan pendataan alumni (tracer study) secara rutin tiap tahun.',
    picUnit: 'Guru BK, Wali Kelas Akhir & Waka Humas',
    circuitImpact:
      'Memastikan uji kelayakan output akhir (final QA) lulusan siap ke jenjang berikutnya.',
  },
  ic2_audit_mutu: {
    quickFix:
      'Sebarkan survei kepuasan layanan singkat kepada orang tua dan siswa lalu rangkum 3 keluhan teratas untuk langsung ditangani tim manajemen.',
    systemicFix:
      'Jalankan siklus Audit Mutu Internal (SPMI/EDS) 8 standar tiap akhir semester yang hasilnya otomatis menjadi dasar penyusunan RKAS tahun berikutnya.',
    picUnit: 'Tim Penjaminan Mutu Sekolah (TPMS) & Kepala Sekolah',
    circuitImpact:
      'Menyempurnakan diagnostik kalibrasi menyeluruh di IC2 sehingga perbaikan ke U1 tepat sasaran.',
  },
  ic2_mutu_tahfidz_adab: {
    quickFix:
      'Petakan santri yang tertinggal target hafalan atau materi diniyah pekan ini dan bentuk kelompok murojaah terbimbing 20 menit setiap ba’da Maghrib/Subuh.',
    systemicFix:
      'Selenggarakan munaqasyah tahfidz, ujian syafahi/tahriri Diniyah, dan rapor kemandirian asrama tiap semester dengan tindak lanjut pendampingan individual.',
    picUnit: 'Koordinator Tahfidz, Pengasuhan & Tim Mutu Pondok',
    circuitImpact:
      'Memastikan sensor output IC2 mengukur ketuntasan kompetensi sekolah maupun karakter khas pesantren secara utuh.',
  },
};

export const COMPONENT_CALIBRATION_PLAYBOOK: Record<ComponentId, ComponentPlaybook> = {
  U1: {
    title: 'Solusi Stabilisasi Tata Kelola, Pengasuhan & Kepemimpinan (U1)',
    steps: [
      'Sinkronkan jadwal RKT sekolah formal dan kepengasuhan pondok dalam rapat koordinasi mingguan satu komando.',
      'Publikasikan SOP layanan inti, aturan tunggal santri, serta arsip 8 standar akreditasi dan koordinasi yayasan-komite.',
      'Tetapkan batas respons maksimal 48 jam untuk kendala mendesak di kelas maupun asrama.',
    ],
  },
  VR1: {
    title: 'Solusi Penstabilan Daya Anggaran, Sarpras & Asrama (VR1)',
    steps: [
      'Percepat serapan anggaran pos prioritas belajar dan tertibkan verifikasi SPJ bulanan.',
      'Perbaiki kerusakan ringan ruang kelas, perangkat lab/Wi-Fi, kamar asrama, MCK, dan fasilitas dapur gizi.',
      'Kunci pos cadangan pemeliharaan darurat dan pastikan inventaris aset, APAR, listrik, serta air bersih aman 24 jam.',
    ],
  },
  M1: {
    title: 'Solusi Penguatan Memori Kurikulum Formal, Diniyah & Data (M1)',
    steps: [
      'Gunakan repositori modul ajar bersama dan selaraskan silabus sekolah pagi dengan jadwal Diniyah, Tahfidz, serta Bahasa.',
      'Jadwalkan 15 menit literasi terstruktur untuk mengaktifkan kembali pemanfaatan perpustakaan.',
      'Verifikasi silang Dapodik/EMIS/e-Rapor serta amankan kisi-kisi bank soal dan arsip nilai digital secara terpusat.',
    ],
  },
  Q1: {
    title: 'Solusi Pendinginan Beban Guru, Musyrif Asrama & Tendik (Q1)',
    steps: [
      'Aktifkan guru piket dan jadwal shift piket malam musyrif asrama agar tidak ada kelas atau rayon yang kosong pengawasan.',
      'Hidupkan komunitas belajar guru serta pelatihan pengasuhan humanis tanpa kekerasan bagi musyrif secara rutin.',
      'Evaluasi distribusi jam mengajar (JP) dan rasio santri per musyrif (maksimal 1:20) agar tidak terjadi kelelahan berlebih.',
      'Pastikan hak bulanan tendik dan musyrif tepat waktu, beri penghargaan kinerja berkala, serta sertakan dalam diklat teknis.',
    ],
  },
  J1: {
    title: 'Solusi Penguatan Koneksi Siswa, Perizinan & Kebugaran Santri (J1)',
    steps: [
      'Terapkan pemantauan presensi harian, kontrol ketat perizinan keluar/pulang santri, dan verifikasi penjemput resmi.',
      'Kirim laporan rutin perkembangan belajar, tahfidz, dan kesehatan ke wali santri jarak jauh serta jaga kanal aduan TPPK aktif.',
      'Kawal pembiasaan adab/ibadah harian, lengkapi stok UKS 24 jam, dan kunci jam tidur malam serta jeda istirahat agar santri tidak kelelahan kronis.',
    ],
  },
  IC2: {
    title: 'Solusi Penutupan Loop Evaluasi Mutu Sekolah & Kepesantriannya (IC2)',
    steps: [
      'Gelar klinik remedial bagi siswa belum tuntas KKTP dan kelompok murojaah terbimbing bagi santri yang tertinggal hafalan/diniyah.',
      'Tindak lanjuti hasil supervisi kelas dan evaluasi pengasuhan dengan sesi coaching dalam 3 pekan.',
      'Laksanakan Audit Mutu Internal (SPMI) & survei layanan wali santri semesteran sebagai umpan balik resmi ke U1 & RKAS.',
    ],
  },
};
