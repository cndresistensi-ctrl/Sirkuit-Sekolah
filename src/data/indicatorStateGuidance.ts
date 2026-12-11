import { HealthStatus, StateGuidance } from '../types/schoolPcb';

export const INDICATOR_STATE_GUIDANCE: Record<
  string,
  Record<HealthStatus, StateGuidance>
> = {
  u1_rkjm: {
    kritis: {
      shortcoming:
        'Banyak program kerja RKT terbengkalai atau berjalan mendadak tanpa koordinasi lintas bidang, sehingga kalender sekolah kacau.',
      solution:
        'Hentikan penambahan agenda baru sementara, susun ulang skala prioritas RKT 30 hari, dan terapkan rapat kendali mingguan wajib.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah memanggil Waka Kurikulum, Sarpras, dan Kesantrian hari Senin untuk menetapkan 5 program wajib tuntas bulan ini beserta jadwal penanggung jawabnya.',
    },
    waspada: {
      shortcoming:
        'Sebagian program berjalan sesuai rencana, tetapi beberapa agenda mulai mundur dan menumpuk di akhir bulan/semester.',
      solution:
        'Aktifkan pemantauan progres dua mingguan dengan daftar periksa target per penanggung jawab unit.',
      actionExample:
        'Contoh dilaksanakan: Setiap tanggal 15 dan 30, seluruh Waka mengisi lembar cek status program RKT (Selesai/Tertunda/Kendala) sebelum rapat koordinasi.',
    },
    optimal: {
      shortcoming:
        'Tidak ada kekurangan berarti; ritme eksekusi program sekolah berjalan sinkron dan tepat waktu.',
      solution:
        'Pertahankan disiplin evaluasi bulanan serta dokumentasikan praktik baik kalender kegiatan untuk tahun ajaran berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Membagikan kalender kegiatan bulanan yang sudah terkalibrasi kepada seluruh guru dan wali murid di awal bulan.',
    },
  },
  u1_transparansi: {
    kritis: {
      shortcoming:
        'Alur tugas, surat-menyurat, dan pengelolaan anggaran tidak terbuka; staf bingung siapa yang berwenang mengambil keputusan.',
      solution:
        'Terbitkan SK pembagian tugas resmi dan ringkasan SOP layanan inti dalam satu dokumen yang wajib dibaca seluruh unit.',
      actionExample:
        'Contoh dilaksanakan: Kepala Tata Usaha mencetak bagan alur 8 layanan sekolah (izin kegiatan, pengadaan, cuti, mutasi) dan menempelkannya di ruang guru serta grup resmi.',
    },
    waspada: {
      shortcoming:
        'SOP sudah ada sebagian, namun masih terjadi tumpang tindih kewenangan atau keterlambatan informasi antar bagian.',
      solution:
        'Perjelas batas tugas antar unit dan rapikan satu portal/folder arsip aturan yang mudah diakses.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan rapat penyelarasan 30 menit antara TU, bendahara, dan koordinator bidang untuk menyamakan format pengajuan kegiatan.',
    },
    optimal: {
      shortcoming:
        'Tata kelola terbuka dan pembagian kewenangan jelas; tidak ada hambatan birokrasi internal.',
      solution:
        'Lakukan pembaruan SOP berkala setiap awal tahun ajaran dan lanjutkan keterbukaan laporan RKAS kepada komite.',
      actionExample:
        'Contoh dilaksanakan: Menyajikan ringkasan capaian program dan serapan anggaran semester secara terbuka dalam rapat komite/yayasan.',
    },
  },
  u1_iklim_kerja: {
    kritis: {
      shortcoming:
        'Motivasi guru dan staf menurun akibat beban kerja timpang, komunikasi kaku, atau aspirasi lapangan tidak tertampung.',
      solution:
        'Lakukan dialog terbuka 1-on-1 untuk menyerap keluhan nyata dan segera kurangi beban administratif yang tidak mendesak.',
      actionExample:
        'Contoh dilaksanakan: Pimpinan mengadakan forum dengar pendapat santai bersama dewan guru/ustaz di luar rapat formal dan menata ulang jadwal piket yang memberatkan.',
    },
    waspada: {
      shortcoming:
        'Suasana kerja cukup kondusif namun mulai muncul kejenuhan atau miskomunikasi di beberapa kelompok tugas.',
      solution:
        'Perkuat komunikasi apresiatif dan distribusikan ulang tugas tambahan secara lebih merata.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan sesi apresiasi bulanan bagi tim guru/staf berdedikasi dan meninjau ulang pembagian panitia kegiatan agar tidak berulang pada orang yang sama.',
    },
    optimal: {
      shortcoming:
        'Iklim kerja solid, kolaboratif, dan staf merasa mendapat dukungan penuh dari pimpinan.',
      solution:
        'Jaga budaya saling menghargai dan libatkan guru senior dalam membimbing guru/ustaz baru.',
      actionExample:
        'Contoh dilaksanakan: Menyelenggarakan kegiatan kebersamaan guru/staf tiap semester dan survei umpan balik singkat untuk menjaga kenyamanan kerja.',
    },
  },
  u1_respons: {
    kritis: {
      shortcoming:
        'Laporan kerusakan, masalah siswa, atau kebutuhan mendesak dibiarkan berpekan-pekan tanpa keputusan pimpinan.',
      solution:
        'Tetapkan batas waktu penanganan maksimal 48 jam dan tunjuk petugas piket keputusan harian saat pimpinan dinas luar.',
      actionExample:
        'Contoh dilaksanakan: Membuat buku/grup khusus "Lapor Cepat Operasional" yang wajib direspons Kepala Sekolah atau Waka terkait maksimal H+1.',
    },
    waspada: {
      shortcoming:
        'Masalah mendesak ditangani, tetapi sering menunggu rapat besar sehingga solusi terasa lambat di kelas.',
      solution:
        'Berikan wewenang batas tertentu kepada masing-masing Waka untuk memutuskan penanganan cepat di bidangnya.',
      actionExample:
        'Contoh dilaksanakan: Memberi kewenangan langsung kepada Waka Sarpras untuk perbaikan ringan di bawah nominal tertentu tanpa menunggu rapat pimpinan.',
    },
    optimal: {
      shortcoming:
        'Kecepatan respons pimpinan tinggi; gangguan operasional terselesaikan sebelum mengganggu kegiatan belajar.',
      solution:
        'Catat pola kendala yang sering berulang agar bisa dicegah secara permanen di RKAS berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Merekap log kendala bulanan dan mengubah 3 masalah yang paling sering muncul menjadi program pencegahan rutin.',
    },
  },
  vr1_serapan: {
    kritis: {
      shortcoming:
        'Pencairan dana kegiatan belajar macet atau bukti SPJ banyak tertunda, berisiko mengganggu operasional harian dan temuan audit.',
      solution:
        'Lakukan rekonsiliasi kas darurat pekan ini, tuntaskan berkas SPJ tertunggak, dan cairkan pos belanja belajar yang mendesak.',
      actionExample:
        'Contoh dilaksanakan: Bendahara dan Kepala Sekolah mengaudit seluruh nota belanja bulan berjalan selama 2 hari dan menjadwalkan pencairan dana praktik/ATK yang tertahan.',
    },
    waspada: {
      shortcoming:
        'Serapan berjalan tetapi ritmenya tidak merata, sering menumpuk di akhir triwulan atau membutuhkan revisi RKAS berulang.',
      solution:
        'Terapkan jadwal pencairan bulanan dan batas akhir pengumpulan kuitansi maksimal 5 hari setelah kegiatan.',
      actionExample:
        'Contoh dilaksanakan: Bendahara mengirimkan pengingat jadwal pengajuan anggaran tiap tanggal 20 agar panitia kegiatan menyiapkan RAB tepat waktu.',
    },
    optimal: {
      shortcoming:
        'Aliran dana lancar sesuai rencana RKAS dengan bukti pertanggungjawaban lengkap dan tertib.',
      solution:
        'Pertahankan ketertiban verifikasi kas bulanan serta sinkronisasi RKAS dengan kebutuhan mutu pembelajaran.',
      actionExample:
        'Contoh dilaksanakan: Menyajikan laporan realisasi triwulan yang rapi dan sinkron antara buku kas, rekening, dan bukti fisik kegiatan.',
    },
  },
  vr1_kelas: {
    kritis: {
      shortcoming:
        'Terdapat ruang kelas bocor, gelap, pengap, atau sanitasi/toilet rusak berat yang langsung menurunkan kenyamanan belajar.',
      solution:
        'Lakukan perbaikan darurat segera pada ruang terdampak dan pindahkan sementara aktivitas belajar ke ruang aman jika perlu.',
      actionExample:
        'Contoh dilaksanakan: Memanggil tukang hari ini untuk menambal atap bocor, mengganti lampu/kipas kelas mati, dan memperbaiki keran serta pintu toilet siswa.',
    },
    waspada: {
      shortcoming:
        'Kelas layak pakai, namun beberapa kerusakan ringan (meja goyang, cat kusam, engsel, keran menetes) belum tertangani.',
      solution:
        'Jadwalkan perbaikan ringan mingguan menggunakan daftar cek kondisi ruangan per kelas/asrama.',
      actionExample:
        'Contoh dilaksanakan: Wali kelas dan pengurus kelas mengisi formulir cek kondisi kelas tiap akhir bulan agar Waka Sarpras langsung menjadwalkan perbaikan akhir pekan.',
    },
    optimal: {
      shortcoming:
        'Seluruh ruang kelas, pencahayaan, ventilasi, dan sanitasi bersih, aman, serta siap mendukung belajar efektif.',
      solution:
        'Lanjutkan inspeksi bulanan dan libatkan siswa/santri dalam menjaga kebersihan serta perawatan fasilitas bersama.',
      actionExample:
        'Contoh dilaksanakan: Melaksanakan gerakan rawat kelas rutin tiap Jumat bersih disertai penghargaan kelas terbersih dan terawat per bulan.',
    },
  },
  vr1_lab_ict: {
    kritis: {
      shortcoming:
        'Alat praktik lab rusak/kurang, proyektor kelas mati, atau internet putus sehingga guru tidak bisa menjalankan pembelajaran digital.',
      solution:
        'Inventarisasi seluruh perangkat rusak minggu ini, prioritaskan perbaikan unit inti, dan pisahkan jaringan Wi-Fi khusus pembelajaran.',
      actionExample:
        'Contoh dilaksanakan: Teknisi sekolah mengecek seluruh komputer lab dan proyektor, menukar unit yang masih sehat ke kelas aktif, serta menaikkan kapasitas akses internet area belajar.',
    },
    waspada: {
      shortcoming:
        'Perangkat tersedia sebagian tetapi sering rebutan jadwal proyektor atau koneksi Wi-Fi melambat saat dipakai bersamaan.',
      solution:
        'Atur sistem peminjaman terjadwal dan tambah perangkat/titik akses secara bertahap pada RKAS.',
      actionExample:
        'Contoh dilaksanakan: Membuat jadwal reservasi ruang lab/proyektor berbasis tabel bersama dan memasang 1–2 router tambahan di koridor kelas yang sinyalnya lemah.',
    },
    optimal: {
      shortcoming:
        'Alat praktikum, proyektor, dan jaringan internet berfungsi cepat dan mendukung pembelajaran interaktif.',
      solution:
        'Lakukan perawatan berkala (pembersihan debu, update perangkat lunak) setiap libur semester.',
      actionExample:
        'Contoh dilaksanakan: Operator TIK melakukan cek rutin perangkat lab dan kecepatan jaringan setiap awal bulan sebelum jadwal asesmen berbasis komputer.',
    },
  },
  vr1_cadangan: {
    kritis: {
      shortcoming:
        'Sekolah tidak memiliki dana cadangan pemeliharaan mendadak sehingga kerusakan kecil sekalipun harus menunggu berbulan-bulan.',
      solution:
        'Segera sisihkan pos cadangan pemeliharaan ringan melalui realokasi anggaran non-prioritas di RKAS.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah dan Bendahara menggeser pos belanja seremonial yang kurang mendesak menjadi pos cadangan perbaikan listrik, air, dan kunci darurat.',
    },
    waspada: {
      shortcoming:
        'Pos cadangan ada tetapi sangat tipis, membuat beberapa perbaikan non-darurat terpaksa ditunda ke triwulan berikutnya.',
      solution:
        'Naikkan rasio cadangan pemeliharaan rutin secara bertahap hingga minimal 10% dari pagu operasional.',
      actionExample:
        'Contoh dilaksanakan: Menetapkan pagu khusus dana pemeliharaan ringan bulanan dalam RKAS agar perbaikan di bawah Rp1 juta bisa langsung dikerjakan.',
    },
    optimal: {
      shortcoming:
        'Dana penyangga pemeliharaan mencukupi; gangguan listrik, air, atau fasilitas selesai ditangani tanpa mengganggu kas utama.',
      solution:
        'Pertahankan disiplin penggunaan pos cadangan khusus untuk kebutuhan perawatan nyata disertai nota lengkap.',
      actionExample:
        'Contoh dilaksanakan: Mencatat setiap penggunaan dana pemeliharaan darurat dalam kartu riwayat alat/gedung untuk merencanakan penggantian jangka panjang.',
    },
  },
  m1_perangkat: {
    kritis: {
      shortcoming:
        'Banyak guru mengajar tanpa modul ajar atau ATP yang jelas, mengakibatkan materi antarkelas tidak seragam dan sulit dievaluasi.',
      solution:
        'Gelar lokakarya kerja singkat per rumpun mapel untuk melengkapi perangkat ajar menggunakan format praktis siap pakai.',
      actionExample:
        'Contoh dilaksanakan: Waka Kurikulum mengumpulkan guru per rumpun selama 2 jam sepulang mengajar untuk menyusun dan mengunggah minimal modul ajar 1 bulan ke depan ke folder bersama.',
    },
    waspada: {
      shortcoming:
        'Sebagian besar guru sudah punya perangkat ajar, namun masih ada yang terlambat mengumpulkan atau belum menyesuaikan dengan kondisi kelas.',
      solution:
        'Lakukan pendampingan kelompok kecil oleh koordinator mapel sebelum pekan belajar dimulai.',
      actionExample:
        'Contoh dilaksanakan: Koordinator MGMP internal memeriksa kelengkapan modul ajar anggota timnya dua minggu sebelum awal semester dan membantu guru yang kesulitan.',
    },
    optimal: {
      shortcoming:
        'Perangkat ajar dan ATP guru lengkap, mutakhir, serta terdokumentasi rapi di repositori kurikulum.',
      solution:
        'Dorong guru memperkaya modul dengan bahan ajar kontekstual dan bank soal HOTS.',
      actionExample:
        'Contoh dilaksanakan: Mengarsipkan modul ajar terbaik masing-masing mapel ke pustaka digital internal sebagai referensi guru baru.',
    },
  },
  m1_proyek: {
    kritis: {
      shortcoming:
        'Kegiatan proyek kokurikuler/karakter macet karena jadwal bentrok, minim panduan, atau guru pembimbing kebingungan teknis.',
      solution:
        'Sederhanakan panduan proyek menjadi langkah mingguan konkret dan tetapkan koordinator jadwal blok yang jelas.',
      actionExample:
        'Contoh dilaksanakan: Tim Kurikulum menetapkan jadwal tetap 2 JP setiap hari Jumat untuk pendampingan proyek beserta lembar cek progres siswa yang mudah dipantau.',
    },
    waspada: {
      shortcoming:
        'Proyek berjalan tetapi sering menumpuk di pekan terakhir menjelang rapor tanpa proses refleksi yang matang.',
      solution:
        'Pecah target proyek menjadi beberapa titik cek (milestone) mingguan agar siswa terbimbing bertahap.',
      actionExample:
        'Contoh dilaksanakan: Menentukan jadwal wajib: Pekan 1–2 riset masalah, Pekan 3–4 pembuatan karya, Pekan 5 pameran karya mini di halaman sekolah.',
    },
    optimal: {
      shortcoming:
        'Proyek penguatan karakter terlaksana terstruktur dan menghasilkan karya nyata yang bermakna bagi siswa/santri.',
      solution:
        'Dokumentasikan karya terbaik dan libatkan orang tua atau masyarakat saat gelar karya semester.',
      actionExample:
        'Contoh dilaksanakan: Mengundang wali murid saat pameran hasil proyek akhir semester dan memberi umpan balik tertulis pada portofolio setiap kelompok.',
    },
  },
  m1_literasi: {
    kritis: {
      shortcoming:
        'Perpustakaan sepi pengunjung, koleksi buku kurang relevan, dan kebiasaan membaca/menulis siswa sangat rendah.',
      solution:
        'Hidupkan program wajib baca 15 menit terstruktur dan hadirkan sudut baca di kelas/asrama.',
      actionExample:
        'Contoh dilaksanakan: Pustakawan bersama wali kelas menyiapkan 1 keranjang buku pilihan bergantian di tiap kelas untuk program membaca 15 menit setiap pagi sebelum jam pertama.',
    },
    waspada: {
      shortcoming:
        'Perpustakaan hanya ramai saat ada tugas tertentu dari guru, belum menjadi kebiasaan belajar harian siswa.',
      solution:
        'Kolaborasikan tugas literasi antar-mata pelajaran dengan koleksi perpustakaan fisik maupun digital.',
      actionExample:
        'Contoh dilaksanakan: Setiap bulan guru Bahasa Indonesia, IPA, dan Agama memberi satu tugas berbasis pencarian referensi di perpustakaan atau modul bacaan digital.',
    },
    optimal: {
      shortcoming:
        'Budaya literasi aktif; siswa rutin meminjam buku dan memanfaatkan sumber belajar digital untuk mendukung pelajaran.',
      solution:
        'Perbarui koleksi buku baru sesuai usulan minat siswa setiap semester dan adakan lomba resensi/karya tulis.',
      actionExample:
        'Contoh dilaksanakan: Memasang papan rekomendasi "Buku Pilihan Santri/Siswa Bulan Ini" dan memperbarui 10% koleksi perpustakaan tiap tahun anggaran.',
    },
  },
  m1_dapodik: {
    kritis: {
      shortcoming:
        'Banyak data siswa/PTK tidak valid, residu NISN menumpuk, atau input e-Rapor terlambat sehingga menghambat administrasi resmi.',
      solution:
        'Bentuk tim satgas pembersihan data (operator + wali kelas) untuk menuntaskan seluruh residu dalam 5 hari kerja.',
      actionExample:
        'Contoh dilaksanakan: Operator mencetak daftar siswa ber-residu NIK/NISN per kelas, lalu wali kelas langsung meminta foto KK/akte terbaru ke orang tua melalui grup kelas.',
    },
    waspada: {
      shortcoming:
        'Data pokok relatif rapi tetapi sinkronisasi sering dilakukan mepet tenggat waktu dan memicu revisi mendadak.',
      solution:
        'Buat jadwal verifikasi silang H-14 sebelum batas penutupan Dapodik atau pembagian rapor.',
      actionExample:
        'Contoh dilaksanakan: Menetapkan tenggat internal pengisian nilai rapor 7 hari sebelum tanggal cetak rapor agar wali kelas dan operator punya waktu memeriksa kekeliruan.',
    },
    optimal: {
      shortcoming:
        'Seluruh data Dapodik, rombel, PTK, dan e-Rapor valid tepat waktu tanpa residu.',
      solution:
        'Pertahankan prosedur verifikasi berkala setiap kali ada mutasi siswa masuk/keluar.',
      actionExample:
        'Contoh dilaksanakan: Operator langsung memperbarui data mutasi maksimal 3 hari setelah surat pindah diterima sehingga data selalu mutakhir.',
    },
  },
  q1_hadir: {
    kritis: {
      shortcoming:
        'Sering terjadi jam kosong di kelas karena guru berhalangan tanpa guru pengganti maupun tugas terstruktur.',
      solution:
        'Wajibkan mekanisme guru piket aktif dan siapkan map tugas darurat per mata pelajaran di ruang guru.',
      actionExample:
        'Contoh dilaksanakan: Setiap guru menyiapkan 2 paket lembar aktivitas mandiri di map piket; jika berhalangan hadir, guru piket langsung masuk kelas membimbing tugas tersebut.',
    },
    waspada: {
      shortcoming:
        'Kehadiran guru cukup baik, namun sesekali masih ada kelas yang menunggu lama saat pergantian jam atau izin mendadak.',
      solution:
        'Perketat disiplin konfirmasi izin H-1 dan pantau rekap presensi mengajar bulanan bersama tim kurikulum.',
      actionExample:
        'Contoh dilaksanakan: Guru yang izin dinas/sakit wajib mengirim materi/tugas ke guru piket paling lambat pukul 06.30 pagi sebelum bel masuk berbunyi.',
    },
    optimal: {
      shortcoming:
        'Jam pelajaran terlaksana penuh dengan kehadiran guru yang sangat disiplin dan nyaris tanpa kelas kosong.',
      solution:
        'Berikan apresiasi pada guru dengan kehadiran terbaik dan jaga ritme ketepatan waktu bel pergantian jam.',
      actionExample:
        'Contoh dilaksanakan: Mengumumkan rekap kedisiplinan jam belajar bulanan di forum guru sebagai bentuk penghargaan dan motivasi bersama.',
    },
  },
  q1_kompetensi: {
    kritis: {
      shortcoming:
        'Mayoritas guru belum mengikuti pembaruan metode mengajar atau pelatihan selama lebih dari 6 bulan.',
      solution:
        'Aktifkan komunitas belajar internal mingguan/dua mingguan dengan narasumber dari guru sejawat yang sudah terlatih.',
      actionExample:
        'Contoh dilaksanakan: Waka Kurikulum menjadwalkan sesi berbagi praktik baik 45 menit setiap hari Kamis siang (misal tentang cara membuat asesmen formatif cepat).',
    },
    waspada: {
      shortcoming:
        'Pelatihan hanya diikuti oleh sebagian kecil guru yang itu-itu saja, belum merata ke seluruh pendidik.',
      solution:
        'Terapkan sistem "1 guru pulang pelatihan wajib berbagi ke 5 rekan sejawat" di forum komunitas belajar.',
      actionExample:
        'Contoh dilaksanakan: Guru yang baru mengikuti diklat/MGMP kabupaten diberi slot 30 menit pada rapat guru berikutnya untuk mempraktikkan materi yang didapat.',
    },
    optimal: {
      shortcoming:
        'Para pendidik aktif mengembangkan diri melalui komunitas belajar, MGMP, dan pelatihan berkelanjutan.',
      solution:
        'Dukung guru mendokumentasikan inovasi pembelajarannya menjadi karya tulis atau media ajar sekolah.',
      actionExample:
        'Contoh dilaksanakan: Mengumpulkan modul atau media pembelajaran inovatif hasil Kombel guru setiap akhir semester dalam pameran inovasi internal.',
    },
  },
  q1_rasio: {
    kritis: {
      shortcoming:
        'Ketimpangan beban mengajar tajam; ada guru kelebihan jam ekstrem (>30 JP) dan merangkap banyak tugas hingga kelelahan.',
      solution:
        'Tata ulang distribusi jam mengajar dan alihkan sebagian tugas piket/administratif kepada staf atau guru dengan JP rendah.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah dan Waka Kurikulum memetakan tabel JP seluruh guru pekan ini dan memangkas tugas panitia berlebih bagi guru yang sudah mengajar di atas 28 JP.',
    },
    waspada: {
      shortcoming:
        'Beban mengajar umum cukup wajar, namun beberapa mapel inti masih padat atau ukuran rombel mulai melebihi kapasitas ideal.',
      solution:
        'Rencanakan penyesuaian pembagian kelas atau rekrutmen/penugasan guru pendamping pada semester baru.',
      actionExample:
        'Contoh dilaksanakan: Mengoptimalkan jadwal paralel dan membatasi maksimal 2 tugas tambahan utama per guru agar fokus mengajar tetap terjaga.',
    },
    optimal: {
      shortcoming:
        'Beban mengajar dan rasio guru-siswa seimbang; guru memiliki waktu cukup untuk menyiapkan materi dan koreksi.',
      solution:
        'Pertahankan standar pemerataan jam kerja dan evaluasi kembali setiap ada perubahan jumlah rombel.',
      actionExample:
        'Contoh dilaksanakan: Menyusun draf distribusi JP semester depan secara terbuka 1 bulan sebelum tahun ajaran dimulai untuk memastikan keadilan beban.',
    },
  },
  q1_inovasi: {
    kritis: {
      shortcoming:
        'Pembelajaran masih didominasi ceramah satu arah dan mencatat buku teks tanpa diskusi, praktik, atau cek pemahaman.',
      solution:
        'Berikan 3 contoh teknik mengajar aktif yang ringan dan lakukan pendampingan langsung saat observasi kelas.',
      actionExample:
        'Contoh dilaksanakan: Guru mulai menerapkan metode "pikir-pasang-bagikan" (10 menit diskusi berpasangan) dan kuis keluar 3 soal di akhir pelajaran.',
    },
    waspada: {
      shortcoming:
        'Sebagian guru sudah mencoba metode variatif, namun banyak yang kembali ke metode ceramah saat materi padat.',
      solution:
        'Adakan observasi kelas antarteman (peer observation) agar guru saling meniru variasi aktivitas yang efektif namun hemat waktu.',
      actionExample:
        'Contoh dilaksanakan: Menjadwalkan 2 guru saling mengunjungi kelas selama 1 jam pelajaran lalu berdiskusi santai mengenai cara mengaktifkan siswa yang pasif.',
    },
    optimal: {
      shortcoming:
        'Mayoritas guru menerapkan pembelajaran aktif, dialogis, dan menyesuaikan pendampingan dengan kemampuan siswa.',
      solution:
        'Dorong integrasi pembelajaran berbasis proyek nyata dan pemanfaatan media digital interaktif.',
      actionExample:
        'Contoh dilaksanakan: Guru membagikan rekaman atau rencana aktivitas kelas terbaiknya dalam sesi Kombel agar dapat direplikasi di mata pelajaran lain.',
    },
  },
  q1_apresiasi_tendik: {
    kritis: {
      shortcoming:
        'Honorarium atau insentif tendik sering terlambat, beban kerja lapangan/administrasi menumpuk tanpa pengakuan formal, dan tendik hampir tidak pernah diikutkan pelatihan.',
      solution:
        'Prioritaskan pembayaran hak tendik tepat tanggal, rapikan pembagian kerja harian agar adil, serta berikan apresiasi resmi dari pimpinan.',
      actionExample:
        'Contoh dilaksanakan: Kepala sekolah dan bendahara menetapkan pos gaji/insentif tendik sebagai prioritas pencairan pertama setiap bulan serta menggelar dialog langsung mendengar keluhan staf TU, operator, dan penjaga.',
    },
    waspada: {
      shortcoming:
        'Hak dasar tendik umumnya sudah dibayarkan lancar, namun bentuk apresiasi kinerja serta pelatihan peningkatan keterampilan khusus tendik belum terprogram rutin.',
      solution:
        'Mulai program penghargaan Tendik Berdedikasi tiap semester dan jadwalkan pelatihan keterampilan teknis sesuai unit kerja masing-masing.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan pelatihan setengah hari tentang arsip digital, layanan ramah wali santri/ortu, atau katalog perpustakaan serta memberi piagam/insentif bagi 2 tendik paling sigap tiap akhir semester.',
    },
    optimal: {
      shortcoming:
        'Hak dan kesejahteraan tendik terpenuhi tepat waktu, kontribusi staf diakui setara dengan guru, dan peluang pengembangan diri tendik berjalan konsisten.',
      solution:
        'Pertahankan sistem apresiasi berbasis kinerja yang objektif serta libatkan perwakilan tendik dalam rapat evaluasi mutu lembaga.',
      actionExample:
        'Contoh dilaksanakan: Penyerahan penghargaan "Tendik Teladan" saat puncak akhir tahun ajaran di hadapan komite/yayasan dan dukungan sertifikasi keahlian (operator Dapodik/EMIS, pustakawan, atau tata laksana keuangan).',
    },
  },
  j1_hadir_siswa: {
    kritis: {
      shortcoming:
        'Angka ketidakhadiran/alpa siswa tinggi dan tidak langsung terdeteksi sehingga banyak siswa tertinggal jauh.',
      solution:
        'Terapkan aturan pelaporan harian wajib dari wali kelas kepada orang tua jika siswa absen tanpa kabar.',
      actionExample:
        'Contoh dilaksanakan: Setiap pukul 09.00 pagi, petugas piket/wali kelas mengirim pesan konfirmasi langsung ke orang tua bagi siswa yang belum hadir tanpa izin.',
    },
    waspada: {
      shortcoming:
        'Kehadiran siswa umumnya baik, namun sering turun di hari-hari tertentu (misal Senin pagi atau pasca-libur panjang).',
      solution:
        'Petakan siswa yang sering terlambat/absen bersama guru BK dan lakukan pembinaan personal sebelum menumpuk.',
      actionExample:
        'Contoh dilaksanakan: Guru BK memanggil siswa yang alpa ≥ 3 kali dalam sebulan untuk mencari akar masalah (transportasi, kesehatan, atau motivasi belajar).',
    },
    optimal: {
      shortcoming:
        'Tingkat kehadiran siswa tinggi dan konsisten; sistem deteksi dini absensi berjalan efektif.',
      solution:
        'Pertahankan pencatatan presensi real-time dan berikan penghargaan bagi kelas dengan kehadiran terbaik.',
      actionExample:
        'Contoh dilaksanakan: Menampilkan rekap kehadiran siswa per kelas tiap upacara/apel pekanan sebagai bentuk apresiasi kedisiplinan.',
    },
  },
  j1_ortu: {
    kritis: {
      shortcoming:
        'Komunikasi sekolah dengan orang tua terputus; wali murid sulit dihubungi dan jarang hadir saat diundang sekolah.',
      solution:
        'Ubah pola undangan kaku menjadi komunikasi ringkas dan fleksibel (luring singkat atau sesi daring malam hari bagi orang tua bekerja).',
      actionExample:
        'Contoh dilaksanakan: Wali kelas membuat sesi "Sapa Orang Tua Online 30 Menit" pukul 19.30 WIB per kelas untuk menyampaikan perkembangan belajar siswa secara ringkas.',
    },
    waspada: {
      shortcoming:
        'Orang tua biasanya hanya hadir saat pembagian rapor akhir semester, kurang terlibat dalam pemantauan proses belajar harian.',
      solution:
        'Kirimkan laporan ringkas perkembangan tengah semester dan libatkan komite dalam agenda non-rapor.',
      actionExample:
        'Contoh dilaksanakan: Mengirimkan kartu catatan capaian & kehadiran tengah semester via pesan resmi wali kelas agar orang tua bisa memberi dukungan di rumah.',
    },
    optimal: {
      shortcoming:
        'Sinergi sekolah, orang tua, dan komite berjalan erat dan responsif dalam mendukung perkembangan siswa.',
      solution:
        'Perluas kolaborasi orang tua sebagai narasumber kelas inspirasi atau mitra kegiatan karya siswa.',
      actionExample:
        'Contoh dilaksanakan: Mengundang orang tua dengan beragam profesi sebagai pembicara tamu 1 jam pada program pengenalan karier siswa.',
    },
  },
  j1_ekskul: {
    kritis: {
      shortcoming:
        'Banyak ekstrakurikuler vakum, jadwal latihan tidak jelas, dan minat siswa menyalurkan bakat sangat rendah.',
      solution:
        'Survei minat siswa ulang, tutup sementara ekskul yang kosong peminat, dan fokuskan pembinaan pada 5–6 ekskul unggulan yang aktif.',
      actionExample:
        'Contoh dilaksanakan: Waka Kesiswaan membagikan angket pilihan ekskul kepada seluruh siswa pekan ini dan menetapkan jadwal latihan rutin beserta pembina aktifnya.',
    },
    waspada: {
      shortcoming:
        'Ekskul berjalan, tetapi aktivitasnya cenderung musiman hanya ramai menjelang lomba tertentu saja.',
      solution:
        'Buat agenda tampil rutin di sekolah (seperti pentas Jumat atau liga antarkelas) agar latihan tetap bersemangat.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan panggung ekspresi dan ekshibisi ekskul sebulan sekali setelah kegiatan belajar atau saat penerimaan siswa baru.',
    },
    optimal: {
      shortcoming:
        'Mayoritas siswa aktif berkegiatan positif di ekskul dan organisasi, serta rutin menorehkan prestasi/karya.',
      solution:
        'Dukung pengiriman delegasi lomba terencana dan dokumentasikan prestasi siswa sebagai portofolio sekolah.',
      actionExample:
        'Contoh dilaksanakan: Mengarsipkan piagam serta catatan latihan tiap ekskul dan menampilkan karya unggulan pada acara akhir tahun ajaran.',
    },
  },
  j1_iklim_aman: {
    kritis: {
      shortcoming:
        'Terjadi kasus perundungan/konflik berulang, kanal aduan tidak berfungsi, atau siswa takut melapor kepada guru/BK.',
      solution:
        'Aktifkan segera Tim TPPK, sediakan kanal lapor rahasia yang aman, dan lakukan mediasi serta pendampingan wajib bagi korban dan pelaku.',
      actionExample:
        'Contoh dilaksanakan: Memasang kotak aduan aman di area privat serta formulir lapor anonim QR-code yang diperiksa langsung oleh guru BK dan Tim TPPK setiap hari.',
    },
    waspada: {
      shortcoming:
        'Tim TPPK dan aturan tata tertib sudah dibentuk, namun sosialisasi pencegahan perundungan masih jarang dilakukan.',
      solution:
        'Sisipkan edukasi etika pergaulan aman dan anti-kekerasan pada kegiatan rutin kelas/asrama setiap bulan.',
      actionExample:
        'Contoh dilaksanakan: Guru BK mengisi sesi 20 menit perwalian tentang batas bercanda yang sehat dan cara melapor bila melihat teman dirundung.',
    },
    optimal: {
      shortcoming:
        'Lingkungan sekolah/pondok aman, inklusif, bebas perundungan, dan siswa percaya pada layanan pendampingan BK.',
      solution:
        'Pertahankan respons cepat terhadap laporan sekecil apa pun dan lakukan survei rasa aman tiap semester.',
      actionExample:
        'Contoh dilaksanakan: Menggelar deklarasi sekolah ramah anak bersama perwakilan OSIS/santri dan menyebarkan survei rasa aman anonim setiap akhir semester.',
    },
  },
  ic2_ketuntasan: {
    kritis: {
      shortcoming:
        'Banyak siswa gagal mencapai KKTP pada materi inti karena kesulitan prasyarat tidak segera didampingi.',
      solution:
        'Hentikan pengejaran target bab sementara, petakan materi paling sulit, dan jalankan klinik remedial kelompok kecil.',
      actionExample:
        'Contoh dilaksanakan: Guru mengumpulkan 8–10 siswa yang belum tuntas pada bab inti selama 2×45 menit sepulang sekolah untuk pengulangan konsep dasar dengan latihan bertahap.',
    },
    waspada: {
      shortcoming:
        'Sebagian besar siswa tuntas, namun masih ada kelompok siswa yang tertinggal di beberapa mata pelajaran inti seperti matematika atau bahasa.',
      solution:
        'Terapkan kuis diagnostik singkat di awal bab agar guru tahu bagian mana yang harus diulang sebelum ujian.',
      actionExample:
        'Contoh dilaksanakan: Memberikan 3 soal prasyarat di 5 menit awal bab baru; jika lebih dari 30% siswa salah, guru mengulang konsep tersebut sebelum lanjut.',
    },
    optimal: {
      shortcoming:
        'Tingkat ketuntasan belajar tinggi dan siswa yang tertinggal segera terbantu lewat pendampingan terarah.',
      solution:
        'Kembangkan program pengayaan bagi siswa cepat tangkap agar potensi akademiknya terus berkembang.',
      actionExample:
        'Contoh dilaksanakan: Menyediakan tantangan proyek atau soal pendalaman olimpiade bagi siswa yang sudah tuntas di atas target KKTP.',
    },
  },
  ic2_rapor_mutu: {
    kritis: {
      shortcoming:
        'Indikator literasi, numerasi, atau karakter berada pada kategori rendah/merah dan belum masuk ke prioritas perbaikan RKAS.',
      solution:
        'Jadikan 2 indikator merah Rapor Pendidikan sebagai fokus utama latihan lintas mapel dan alokasikan dana pendukungnya.',
      actionExample:
        'Contoh dilaksanakan: Tim Mutu membedah Rapor Pendidikan dalam rapat dewan guru dan mewajibkan setiap mapel menyisipkan minimal 1 soal penalaran/bacaan teks pada ulangan harian.',
    },
    waspada: {
      shortcoming:
        'Capaian Rapor Pendidikan cukup baik pada sebagian aspek, namun numerasi atau kualitas pembelajaran masih stagnan.',
      solution:
        'Latih guru menyusun soal berbasis konteks nyata dan perkuat pembiasaan membaca pemahaman teks panjang.',
      actionExample:
        'Contoh dilaksanakan: Setiap hari Selasa dan Kamis pagi selama 10 menit siswa berlatih membaca grafik/tabel sederhana dan menarik kesimpulan bersama guru mapel.',
    },
    optimal: {
      shortcoming:
        'Capaian literasi, numerasi, dan kualitas pembelajaran berada di zona hijau/optimal dengan tren meningkat.',
      solution:
        'Pertahankan konsistensi mutu asesmen dan bagikan strategi sukses antarkelas.',
      actionExample:
        'Contoh dilaksanakan: Membandingkan tren Rapor Pendidikan 2 tahun terakhir bersama komite untuk menetapkan target peningkatan baru.',
    },
  },
  ic2_supervisi: {
    kritis: {
      shortcoming:
        'Supervisi kelas tidak berjalan atau hanya berakhir sebagai tumpukan berkas nilai tanpa pembinaan dan pengecekan ulang.',
      solution:
        'Tutup siklus supervisi dengan wajib mengadakan sesi coaching 15 menit dan kunjungan ulang dalam 3 minggu.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah menjadwalkan obrolan tindak lanjut bersama setiap guru pasca-supervisi untuk menyepakati 1 hal spesifik yang diperbaiki pada observasi berikutnya.',
    },
    waspada: {
      shortcoming:
        'Supervisi dilakukan sesuai jadwal, tetapi sebagian temuan perbaikan belum sempat dicek kembali keterlaksanaannya.',
      solution:
        'Libatkan guru senior sebagai pendamping sejawat agar beban tindak lanjut tidak menumpuk di Kepala Sekolah saja.',
      actionExample:
        'Contoh dilaksanakan: Membentuk tim supervisor pendamping (Kepala Sekolah + 3 guru senior) dengan lembar tindak lanjut 1 halaman yang ditinjau 3 minggu pasca-observasi.',
    },
    optimal: {
      shortcoming:
        'Siklus supervisi berjalan utuh dari observasi, umpan balik konstruktif, hingga perbaikan nyata di kelas.',
      solution:
        'Gunakan rangkuman temuan supervisi untuk merancang topik pelatihan Kombel guru semester berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Menyusun daftar 3 kebutuhan pelatihan guru berdasarkan data nyata hasil supervisi kelas untuk dimasukkan ke program Kombel.',
    },
  },
  ic2_kelulusan: {
    kritis: {
      shortcoming:
        'Ada risiko siswa tidak lulus/tinggal kelas tinggi, atau lulusan tingkat akhir belum memiliki pemetaan studi lanjut maupun kesiapan kerja.',
      solution:
        'Adakan pendampingan belajar intensif bagi siswa berisiko serta bimbingan karier/studi lanjut individual sejak awal semester.',
      actionExample:
        'Contoh dilaksanakan: Guru BK dan wali kelas akhir memetakan seluruh siswa kelas akhir menjadi 3 jalur (PTN/PTS, Vokasi/Kerja, Pondok Lanjut) dan memberi bimbingan pendaftaran bertahap.',
    },
    waspada: {
      shortcoming:
        'Tingkat kelulusan baik, tetapi pelacakan alumni (tracer study) dan bimbingan pilihan jurusan/karier masih kurang sistematis.',
      solution:
        'Mulai pendataan rencana lulusan lebih awal dan adakan pameran/sosialisasi jalur studi lanjut.',
      actionExample:
        'Contoh dilaksanakan: Mengundang alumni yang sudah kuliah atau bekerja dalam sesi bincang karier 1 jam bagi siswa kelas akhir.',
    },
    optimal: {
      shortcoming:
        'Tingkat kelulusan sangat tinggi dan lulusan siap melangkah ke perguruan tinggi, dunia kerja, atau jenjang lanjut dengan pemetaan jelas.',
      solution:
        'Jaga basis data alumni (tracer study) tahunan untuk memperkuat jejaring kemitraan sekolah.',
      actionExample:
        'Contoh dilaksanakan: Mengirimkan survei pelacakan alumni 6 bulan setelah kelulusan dan menampilkannya pada profil capaian sekolah.',
    },
  },
};
