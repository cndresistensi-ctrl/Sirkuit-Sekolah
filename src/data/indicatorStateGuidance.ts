import { HealthStatus, StateGuidance } from '../types/schoolPcb';

export const INDICATOR_STATE_GUIDANCE: Record<
  string,
  Record<HealthStatus, StateGuidance>
> = {
  u1_rkjm: {
    kritis: {
      analysis:
        'Sinyal clock U1 mengalami desinkronisasi parah: unit kurikulum, sarpras, dan kesiswaan berjalan sendiri-sendiri tanpa rujukan kalender RKT yang disepakati, sehingga kegiatan sering bentrok dan anggaran terserap tidak terarah.',
      shortcoming:
        'Banyak program kerja RKT terbengkalai atau berjalan mendadak tanpa koordinasi lintas bidang, sehingga kalender sekolah kacau.',
      solution:
        'Hentikan penambahan agenda baru sementara, susun ulang skala prioritas RKT 30 hari, dan terapkan rapat kendali mingguan wajib.',
      followUp:
        'Tindak lanjut: Kepala Sekolah mengevaluasi 5 program prioritas setiap Senin pagi selama 4 pekan berturut-turut dan menandatangani log progres mingguan Waka.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah memanggil Waka Kurikulum, Sarpras, dan Kesantrian hari Senin untuk menetapkan 5 program wajib tuntas bulan ini beserta jadwal penanggung jawabnya.',
    },
    waspada: {
      analysis:
        'Ritme eksekusi mulai melambat di tengah semester: beberapa program tertunda berantai dan berpotensi menumpuk bersama jadwal ujian atau kegiatan akhir semester.',
      shortcoming:
        'Sebagian program berjalan sesuai rencana, tetapi beberapa agenda mulai mundur dan menumpuk di akhir bulan/semester.',
      solution:
        'Aktifkan pemantauan progres dua mingguan dengan daftar periksa target per penanggung jawab unit.',
      followUp:
        'Tindak lanjut: Waka Bidang mengisi status program RKT setiap tanggal 15 dan 30 serta menyepakati jadwal pengganti maksimal H+7 bagi agenda yang bergeser.',
      actionExample:
        'Contoh dilaksanakan: Setiap tanggal 15 dan 30, seluruh Waka mengisi lembar cek status program RKT (Selesai/Tertunda/Kendala) sebelum rapat koordinasi.',
    },
    optimal: {
      analysis:
        'Clock tata kelola U1 stabil: instruksi kalender akademik tersinkron ke seluruh komponen PCB, sehingga serapan dana VR1 dan pelaksanaan pembelajaran Q1 berjalan tepat tempo.',
      shortcoming:
        'Tidak ada kekurangan berarti; ritme eksekusi program sekolah berjalan sinkron dan tepat waktu.',
      solution:
        'Pertahankan disiplin evaluasi bulanan serta dokumentasikan praktik baik kalender kegiatan untuk tahun ajaran berikutnya.',
      followUp:
        'Tindak lanjut: Lakukan tinjauan RKT akhir semester bersama TPMS dan jadikan catatan waktu pelaksanaan sebagai dasar penyusunan kalender akademik tahun depan.',
      actionExample:
        'Contoh dilaksanakan: Membagikan kalender kegiatan bulanan yang sudah terkalibrasi kepada seluruh guru dan wali murid di awal bulan.',
    },
  },
  u1_transparansi: {
    kritis: {
      analysis:
        'Alamat perintah (bus addressing) antar unit tidak terbaca jelas: staf melempar tanggung jawab, terjadi duplikasi pekerjaan, dan muncul kecurigaan terkait penggunaan anggaran serta kebijakan.',
      shortcoming:
        'Alur tugas, surat-menyurat, dan pengelolaan anggaran tidak terbuka; staf bingung siapa yang berwenang mengambil keputusan.',
      solution:
        'Terbitkan SK pembagian tugas resmi dan ringkasan SOP layanan inti dalam satu dokumen yang wajib dibaca seluruh unit.',
      followUp:
        'Tindak lanjut: Kepala TU mempublikasikan SOP 8 layanan utama dalam 7 hari kerja dan melakukan verifikasi pemahaman alur kerja pada rapat dinas bulanan.',
      actionExample:
        'Contoh dilaksanakan: Kepala Tata Usaha mencetak bagan alur 8 layanan sekolah (izin kegiatan, pengadaan, cuti, mutasi) dan menempelkannya di ruang guru serta grup resmi.',
    },
    waspada: {
      analysis:
        'Pedoman kerja sudah tersedia namun distribusinya belum merata atau masih ada perbedaan penafsiran prosedur antara guru baru, staf TU, dan bendahara.',
      shortcoming:
        'SOP sudah ada sebagian, namun masih terjadi tumpang tindih kewenangan atau keterlambatan informasi antar bagian.',
      solution:
        'Perjelas batas tugas antar unit dan rapikan satu portal/folder arsip aturan yang mudah diakses.',
      followUp:
        'Tindak lanjut: Audit kesesuaian SOP vs praktik lapangan dalam 1 bulan dan perbarui diagram alur tugas bila ditemukan tahapan yang berbelit.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan rapat penyelarasan 30 menit antara TU, bendahara, dan koordinator bidang untuk menyamakan format pengajuan kegiatan.',
    },
    optimal: {
      analysis:
        'Tata kelola transparan dan terstandar: setiap unit memahami hak, kewenangan, serta alur pertanggungjawaban sehingga mengurangi gesekan operasional.',
      shortcoming:
        'Tata kelola terbuka dan pembagian kewenangan jelas; tidak ada hambatan birokrasi internal.',
      solution:
        'Lakukan pembaruan SOP berkala setiap awal tahun ajaran dan lanjutkan keterbukaan laporan RKAS kepada komite.',
      followUp:
        'Tindak lanjut: Tinjau ulang relevansi SK tugas dan publikasikan ringkasan realisasi RKAS tiap triwulan di papan informasi serta rapat komite.',
      actionExample:
        'Contoh dilaksanakan: Menyajikan ringkasan capaian program dan serapan anggaran semester secara terbuka dalam rapat komite/yayasan.',
    },
  },
  u1_iklim_kerja: {
    kritis: {
      analysis:
        'Impedansi internal tinggi memicu panas dan kelelahan organisasi: ketimpangan beban serta komunikasi satu arah menurunkan kepatuhan mengajar di Q1 dan kualitas layanan siswa di J1.',
      shortcoming:
        'Motivasi guru dan staf menurun akibat beban kerja timpang, komunikasi kaku, atau aspirasi lapangan tidak tertampung.',
      solution:
        'Lakukan dialog terbuka 1-on-1 untuk menyerap keluhan nyata dan segera kurangi beban administratif yang tidak mendesak.',
      followUp:
        'Tindak lanjut: Kepala Sekolah menggelar sesi dialog bertahap dalam 2 pekan, memangkas rapat yang tidak esensial, lalu mengukur ulang kepuasan staf 2 bulan kemudian.',
      actionExample:
        'Contoh dilaksanakan: Pimpinan mengadakan forum dengar pendapat santai bersama dewan guru/ustaz di luar rapat formal dan menata ulang jadwal piket yang memberatkan.',
    },
    waspada: {
      analysis:
        'Kondisi kerja relatif aman namun muncul tanda-tanda kejenuhan pada personel tertentu yang sering dijadikan panitia berulang atau kurang mendapat umpan balik positif.',
      shortcoming:
        'Suasana kerja cukup kondusif namun mulai muncul kejenuhan atau miskomunikasi di beberapa kelompok tugas.',
      solution:
        'Perkuat komunikasi apresiatif dan distribusikan ulang tugas tambahan secara lebih merata.',
      followUp:
        'Tindak lanjut: Rotasi kepanitiaan kegiatan di semester berjalan dan evaluasi pemerataan beban non-mengajar melalui daftar tugas TU.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan sesi apresiasi bulanan bagi tim guru/staf berdedikasi dan meninjau ulang pembagian panitia kegiatan agar tidak berulang pada orang yang sama.',
    },
    optimal: {
      analysis:
        'Iklim kerja yang harmonis meningkatkan daya tahan tim: guru dan tendik saling menopang sehingga perubahan kurikulum dan program sekolah mudah diadopsi.',
      shortcoming:
        'Iklim kerja solid, kolaboratif, dan staf merasa mendapat dukungan penuh dari pimpinan.',
      solution:
        'Jaga budaya saling menghargai dan libatkan guru senior dalam membimbing guru/ustaz baru.',
      followUp:
        'Tindak lanjut: Lanjutkan survei iklim kerja anonim tiap akhir semester sebagai deteksi dini jika ada perubahan beban atau dinamika tim baru.',
      actionExample:
        'Contoh dilaksanakan: Menyelenggarakan kegiatan kebersamaan guru/staf tiap semester dan survei umpan balik singkat untuk menjaga kenyamanan kerja.',
    },
  },
  u1_respons: {
    kritis: {
      analysis:
        'Latensi keputusan tinggi membuat masalah kecil (kerusakan ringan, konflik siswa, atau kebutuhan alat) membeku lama dan membesar menjadi gangguan sistemik.',
      shortcoming:
        'Laporan kerusakan, masalah siswa, atau kebutuhan mendesak dibiarkan berpekan-pekan tanpa keputusan pimpinan.',
      solution:
        'Tetapkan batas waktu penanganan maksimal 48 jam dan tunjuk petugas piket keputusan harian saat pimpinan dinas luar.',
      followUp:
        'Tindak lanjut: Audit buku/kanal aduan operasional setiap Jumat sore selama 1 bulan dan pastikan 100% laporan mendesak berstatus "Ditangani" atau "Terjadwal".',
      actionExample:
        'Contoh dilaksanakan: Membuat buku/grup khusus "Lapor Cepat Operasional" yang wajib direspons Kepala Sekolah atau Waka terkait maksimal H+1.',
    },
    waspada: {
      analysis:
        'Eskalasi laporan sudah berjalan, tetapi seluruh keputusan kecil masih tersentral di Kepala Sekolah sehingga menimbulkan antrean saat pimpinan berhalangan.',
      shortcoming:
        'Masalah mendesak ditangani, tetapi sering menunggu rapat besar sehingga solusi terasa lambat di kelas.',
      solution:
        'Berikan wewenang batas tertentu kepada masing-masing Waka untuk memutuskan penanganan cepat di bidangnya.',
      followUp:
        'Tindak lanjut: Terbitkan memo delegasi kewenangan darurat per bidang (Sarpras, Kurikulum, Kesiswaan) dan tinjau kecepatan penyelesaiannya setelah 30 hari.',
      actionExample:
        'Contoh dilaksanakan: Memberi kewenangan langsung kepada Waka Sarpras untuk perbaikan ringan di bawah nominal tertentu tanpa menunggu rapat pimpinan.',
    },
    optimal: {
      analysis:
        'Mekanisme respons cepat menjaga gangguan lapangan tidak sempat mengganggu proses belajar di kelas maupun kenyamanan siswa.',
      shortcoming:
        'Kecepatan respons pimpinan tinggi; gangguan operasional terselesaikan sebelum mengganggu kegiatan belajar.',
      solution:
        'Catat pola kendala yang sering berulang agar bisa dicegah secara permanen di RKAS berikutnya.',
      followUp:
        'Tindak lanjut: Rekap kategori kendala paling sering tiap triwulan dan masukkan solusi pencegahannya ke program pemeliharaan rutin RKAS.',
      actionExample:
        'Contoh dilaksanakan: Merekap log kendala bulanan dan mengubah 3 masalah yang paling sering muncul menjadi program pencegahan rutin.',
    },
  },
  u1_kemitraan_yayasan: {
    kritis: {
      analysis:
        'Kesenjangan arah antara manajemen operasional sekolah dengan pengurus yayasan/komite berisiko menghambat persetujuan program strategis serta menurunkan kesiapan akreditasi.',
      shortcoming:
        'Koordinasi dengan yayasan/komite tersendat atau arsip 8 standar akreditasi dan dokumen legal belum tersusun sistematis.',
      solution:
        'Jadwalkan pertemuan penyelarasan kebijakan yayasan-komite segera dan bentuk tim kecil pengumpul bukti fisik 8 SNP.',
      followUp:
        'Tindak lanjut: Susun daftar cek kelengkapan 8 standar akreditasi dalam 14 hari dan serahkan laporan progres triwulanan kepada pengurus yayasan serta komite.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah bersama operator dan tim akreditasi memetakan dokumen 8 SNP yang masih kosong lalu mempresentasikan rencana pemenuhannya ke rapat yayasan.',
    },
    waspada: {
      analysis:
        'Hubungan kemitraan berjalan baik secara informal, namun belum didukung arsip akreditasi yang diperbarui secara berkala sehingga rawan panik menjelang visitasi.',
      shortcoming:
        'Koordinasi berjalan insidental dan sebagian dokumentasi kegiatan sekolah belum dirapikan menurut instrumen akreditasi BAN-PDM.',
      solution:
        'Tetapkan kalender rapat rutin triwulanan yayasan-komite dan sistem pengarsipan bukti akreditasi otomatis tiap selesai kegiatan.',
      followUp:
        'Tindak lanjut: Setiap selesai kegiatan besar, panitia wajib mengunggah berita acara, daftar hadir, dan foto ke folder 8 SNP dalam waktu maksimal 7 hari.',
      actionExample:
        'Contoh dilaksanakan: Membuat folder digital bersama "Arsip 8 Standar Akreditasi" dan mengevaluasi kelengkapannya setiap akhir triwulan bersama sekretaris yayasan.',
    },
    optimal: {
      analysis:
        'Sinergi yayasan, komite, dan manajemen sekolah kuat; dukungan pendanaan maupun legitimasi tata kelola siap menyokong peningkatan mutu dan akreditasi unggul.',
      shortcoming:
        'Koordinasi yayasan-komite harmonis dan portofolio bukti akreditasi tertata rapi siap audit.',
      solution:
        'Pertahankan keterbukaan capaian mutu kepada yayasan dan komite serta lakukan simulasi audit akreditasi internal setahun sekali.',
      followUp:
        'Tindak lanjut: Sampaikan laporan capaian tahunan serta rencana pengembangan lembaga pada rapat kerja tahunan bersama pengurus yayasan dan komite.',
      actionExample:
        'Contoh dilaksanakan: Menggelar rapat kerja tahunan sekolah-yayasan-komite berbasis data capaian Rapor Pendidikan dan arsip 8 SNP.',
    },
  },
  u1_sinkron_pengasuh: {
    kritis: {
      analysis:
        'Dualisme komando antara sekolah formal dan kepengasuhan pondok membuat jadwal ujian, libur, atau tata tertib santri saling bertabrakan; guru dan musyrif bingung mengikuti aturan mana.',
      shortcoming:
        'Sekolah pagi dan kepesantriannya berjalan sendiri-sendiri tanpa kalender terpadu, sering terjadi agenda mendadak yang mengorbankan jam belajar atau kegiatan asrama.',
      solution:
        'Hentikan penerbitan agenda sepihak, bentuk tim sinkronisasi mingguan Kepala Sekolah–Pengasuh Pondok–Kepala Asrama, dan terbitkan satu kalender serta buku tata tertib tunggal.',
      followUp:
        'Tindak lanjut: Rapat koordinasi lintas unit wajib tiap Senin/Kamis sore selama 1 bulan untuk menyepakati kalender bulanan sebelum dibagikan ke guru, musyrif, dan wali santri.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah duduk bersama Pengasuh Pondok dan Kepala Asrama menyusun satu tabel jadwal induk 24 jam (04.00–22.00) sehingga waktu sekolah, tahfidz, dan istirahat santri tidak saling berbenturan.',
    },
    waspada: {
      analysis:
        'Komunikasi pimpinan sekolah dan pondok umumnya baik, namun masih sesekali terjadi perubahan jadwal mendadak (misal kegiatan pondok saat jam KBM pagi atau ujian sekolah saat persiapan haul/lomba pondok).',
      shortcoming:
        'Kalender terpadu sudah dibuat di awal semester, tetapi perubahan kegiatan harian antar-bidang belum selalu dikonfirmasikan H-7.',
      solution:
        'Terapkan aturan pengajuan perubahan agenda lintas unit minimal H-7 pada forum koordinasi mingguan pimpinan sekolah-pondok.',
      followUp:
        'Tindak lanjut: Kepala TU dan Sekretaris Pondok meninjau kesesuaian kalender pekan depan setiap hari Jumat agar konflik ruang dan waktu dicegah lebih dini.',
      actionExample:
        'Contoh dilaksanakan: Menggunakan grup koordinasi khusus pimpinan sekolah dan pengasuh asrama yang mewajibkan izin silang jika ada kegiatan pondok mengambil jam pagi atau kegiatan sekolah mengambil jam sore.',
    },
    optimal: {
      analysis:
        'Sinkronisasi inti ganda (sekolah pagi + pondok 24 jam) bekerja harmonis: kebijakan pengasuhan dan pendidikan formal saling menguatkan dalam satu visi lembaga.',
      shortcoming:
        'Kalender terpadu, aturan disiplin santri, dan alur instruksi antara guru sekolah dan musyrif asrama berjalan seragam tanpa bentrokan.',
      solution:
        'Pertahankan rapat evaluasi bulanan terpadu dan dokumentasikan SOP sinergi sekolah–pesantren sebagai standar baku tahunan.',
      followUp:
        'Tindak lanjut: Tinjau ulang efektivitas jadwal terpadu setiap akhir semester dengan melibatkan masukan guru, musyrif, dan pengurus OSIS/organisasi santri.',
      actionExample:
        'Contoh dilaksanakan: Menerbitkan Buku Saku Kalender & Tata Tertib Terpadu PPM setiap awal tahun ajaran yang ditandatangani bersama Pimpinan Pondok dan Kepala Sekolah.',
    },
  },
  vr1_serapan: {
    kritis: {
      analysis:
        'Tegangan suplai keuangan mengalami brownout: dana kegiatan belajar tertahan atau SPJ menumpuk tidak tertib, menghentikan pengadaan bahan ajar dan berisiko temuan audit.',
      shortcoming:
        'Pencairan dana kegiatan belajar macet atau bukti SPJ banyak tertunda, berisiko mengganggu operasional harian dan temuan audit.',
      solution:
        'Lakukan rekonsiliasi kas darurat pekan ini, tuntaskan berkas SPJ tertunggak, dan cairkan pos belanja belajar yang mendesak.',
      followUp:
        'Tindak lanjut: Bendahara melakukan verifikasi harian atas SPJ tertunggak selama 1 minggu hingga 100% klir, lalu melaporkan posisi kas ke Kepala Sekolah.',
      actionExample:
        'Contoh dilaksanakan: Bendahara dan Kepala Sekolah mengaudit seluruh nota belanja bulan berjalan selama 2 hari dan menjadwalkan pencairan dana praktik/ATK yang tertahan.',
    },
    waspada: {
      analysis:
        'Arus kas mencukupi tetapi pola belanja menumpuk di akhir periode triwulan akibat pengajuan RAB unit sering terlambat dari jadwal.',
      shortcoming:
        'Serapan berjalan tetapi ritmenya tidak merata, sering menumpuk di akhir triwulan atau membutuhkan revisi RKAS berulang.',
      solution:
        'Terapkan jadwal pencairan bulanan dan batas akhir pengumpulan kuitansi maksimal 5 hari setelah kegiatan.',
      followUp:
        'Tindak lanjut: Cek persentase serapan RKAS setiap tanggal 25 dan kirimkan daftar kegiatan bulan depan kepada koordinator unit agar RAB diajukan lebih awal.',
      actionExample:
        'Contoh dilaksanakan: Bendahara mengirimkan pengingat jadwal pengajuan anggaran tiap tanggal 20 agar panitia kegiatan menyiapkan RAB tepat waktu.',
    },
    optimal: {
      analysis:
        'Regulasi daya keuangan stabil: setiap program prioritas mutu mendapat dukungan dana tepat waktu dengan pertanggungjawaban yang akuntabel.',
      shortcoming:
        'Aliran dana lancar sesuai rencana RKAS dengan bukti pertanggungjawaban lengkap dan tertib.',
      solution:
        'Pertahankan ketertiban verifikasi kas bulanan serta sinkronisasi RKAS dengan kebutuhan mutu pembelajaran.',
      followUp:
        'Tindak lanjut: Lakukan pemeriksaan kas internal rutin tiap akhir bulan dan arsipkan salinan digital SPJ per triwulan.',
      actionExample:
        'Contoh dilaksanakan: Menyajikan laporan realisasi triwulan yang rapi dan sinkron antara buku kas, rekening, dan bukti fisik kegiatan.',
    },
  },
  vr1_kelas: {
    kritis: {
      analysis:
        'Kondisi fisik ruang belajar dan sanitasi di bawah standar layak menimbulkan gangguan konsentrasi siswa, keluhan kesehatan, dan penurunan disiplin mengajar.',
      shortcoming:
        'Terdapat ruang kelas bocor, gelap, pengap, atau sanitasi/toilet rusak berat yang langsung menurunkan kenyamanan belajar.',
      solution:
        'Lakukan perbaikan darurat segera pada ruang terdampak dan pindahkan sementara aktivitas belajar ke ruang aman jika perlu.',
      followUp:
        'Tindak lanjut: Waka Sarpras menyelesaikan perbaikan darurat atap/sanitasi/kelistrikan kelas dalam 3–7 hari dan memverifikasi kelayakan ulang bersama wali kelas.',
      actionExample:
        'Contoh dilaksanakan: Memanggil tukang hari ini untuk menambal atap bocor, mengganti lampu/kipas kelas mati, dan memperbaiki keran serta pintu toilet siswa.',
    },
    waspada: {
      analysis:
        'Bangunan utama aman dipakai, tetapi kerusakan kecil yang dibiarkan berlarut-larut berpotensi membesar dan memicu biaya perbaikan jauh lebih mahal.',
      shortcoming:
        'Kelas layak pakai, namun beberapa kerusakan ringan (meja goyang, cat kusam, engsel, keran menetes) belum tertangani.',
      solution:
        'Jadwalkan perbaikan ringan mingguan menggunakan daftar cek kondisi ruangan per kelas/asrama.',
      followUp:
        'Tindak lanjut: Kumpulkan lembar inspeksi ruang kelas setiap akhir bulan dan targetkan 100% temuan ringan selesai pada pekan pertama bulan berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Wali kelas dan pengurus kelas mengisi formulir cek kondisi kelas tiap akhir bulan agar Waka Sarpras langsung menjadwalkan perbaikan akhir pekan.',
    },
    optimal: {
      analysis:
        'Lingkungan fisik kelas dan sanitasi yang bersih, terang, dan sejuk menjadi penopang kuat kenyamanan belajar di Q1 dan iklim aman di J1.',
      shortcoming:
        'Seluruh ruang kelas, pencahayaan, ventilasi, dan sanitasi bersih, aman, serta siap mendukung belajar efektif.',
      solution:
        'Lanjutkan inspeksi bulanan dan libatkan siswa/santri dalam menjaga kebersihan serta perawatan fasilitas bersama.',
      followUp:
        'Tindak lanjut: Terapkan cek silang kebersihan dan kelengkapan inventaris kelas (KIR) per semester sebagai dasar pengadaan sarpras tahunan.',
      actionExample:
        'Contoh dilaksanakan: Melaksanakan gerakan rawat kelas rutin tiap Jumat bersih disertai penghargaan kelas terbersih dan terawat per bulan.',
    },
  },
  vr1_lab_ict: {
    kritis: {
      analysis:
        'Kegagalan daya pada perangkat TIK dan laboratorium memutus jalur pembelajaran berbasis praktik/digital, memaksa guru kembali ke metode ceramah pasif.',
      shortcoming:
        'Alat praktik lab rusak/kurang, proyektor kelas mati, atau internet putus sehingga guru tidak bisa menjalankan pembelajaran digital.',
      solution:
        'Inventarisasi seluruh perangkat rusak minggu ini, prioritaskan perbaikan unit inti, dan pisahkan jaringan Wi-Fi khusus pembelajaran.',
      followUp:
        'Tindak lanjut: Teknisi/operator TIK menyelesaikan pemetaan unit layak vs rusak dalam 5 hari dan mengajukan RAB perbaikan atau penggantian segera ke Bendahara.',
      actionExample:
        'Contoh dilaksanakan: Teknisi sekolah mengecek seluruh komputer lab dan proyektor, menukar unit yang masih sehat ke kelas aktif, serta menaikkan kapasitas akses internet area belajar.',
    },
    waspada: {
      analysis:
        'Fasilitas TIK tersedia namun rasio terhadap jumlah rombel masih kurang atau kestabilan Wi-Fi menurun saat jam asesmen serentak.',
      shortcoming:
        'Perangkat tersedia sebagian tetapi sering rebutan jadwal proyektor atau koneksi Wi-Fi melambat saat dipakai bersamaan.',
      solution:
        'Atur sistem peminjaman terjadwal dan tambah perangkat/titik akses secara bertahap pada RKAS.',
      followUp:
        'Tindak lanjut: Evaluasi log peminjaman lab/proyektor setelah 1 bulan untuk menentukan prioritas pembelian perangkat baru pada triwulan berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Membuat jadwal reservasi ruang lab/proyektor berbasis tabel bersama dan memasang 1–2 router tambahan di koridor kelas yang sinyalnya lemah.',
    },
    optimal: {
      analysis:
        'Infrastruktur praktik dan konektivitas yang handal membuka jalan penuh bagi guru di Q1 untuk menerapkan pembelajaran aktif, asesmen digital, dan ANBK lancar.',
      shortcoming:
        'Alat praktikum, proyektor, dan jaringan internet berfungsi cepat dan mendukung pembelajaran interaktif.',
      solution:
        'Lakukan perawatan berkala (pembersihan debu, update perangkat lunak) setiap libur semester.',
      followUp:
        'Tindak lanjut: Operator TIK melakukan uji kelayakan dan kecepatan jaringan rutin sebulan sekali serta mencatat riwayat servis tiap perangkat.',
      actionExample:
        'Contoh dilaksanakan: Operator TIK melakukan cek rutin perangkat lab dan kecepatan jaringan setiap awal bulan sebelum jadwal asesmen berbasis komputer.',
    },
  },
  vr1_cadangan: {
    kritis: {
      analysis:
        'Tanpa kapasitor penyangga anggaran, setiap gangguan mendadak (pompa air mati, kaca pecah, korsleting) akan mengganggu kas operasional atau dibiarkan rusak lama.',
      shortcoming:
        'Sekolah tidak memiliki dana cadangan pemeliharaan mendadak sehingga kerusakan kecil sekalipun harus menunggu berbulan-bulan.',
      solution:
        'Segera sisihkan pos cadangan pemeliharaan ringan melalui realokasi anggaran non-prioritas di RKAS.',
      followUp:
        'Tindak lanjut: Kepala Sekolah dan Bendahara mengunci pos dana cadangan darurat pada rapat revisi RKAS terdekat dan menetapkan mekanisme pencairan cepat maksimal 24 jam.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah dan Bendahara menggeser pos belanja seremonial yang kurang mendesak menjadi pos cadangan perbaikan listrik, air, dan kunci darurat.',
    },
    waspada: {
      analysis:
        'Pos cadangan sudah terbentuk namun besarannya belum sebanding dengan usia gedung/jumlah fasilitas, sehingga perbaikan kerap ditunda bergantian.',
      shortcoming:
        'Pos cadangan ada tetapi sangat tipis, membuat beberapa perbaikan non-darurat terpaksa ditunda ke triwulan berikutnya.',
      solution:
        'Naikkan rasio cadangan pemeliharaan rutin secara bertahap hingga minimal 10% dari pagu operasional.',
      followUp:
        'Tindak lanjut: Hitung rata-rata biaya perbaikan darurat selama 6 bulan terakhir untuk menetapkan angka pagu cadangan yang realistis pada RKAS semester depan.',
      actionExample:
        'Contoh dilaksanakan: Menetapkan pagu khusus dana pemeliharaan ringan bulanan dalam RKAS agar perbaikan di bawah Rp1 juta bisa langsung dikerjakan.',
    },
    optimal: {
      analysis:
        'Ketersediaan dana penyangga menjaga stabilitas sarpras sepanjang tahun sehingga gangguan teknis tidak sempat merembet menjadi keluhan belajar.',
      shortcoming:
        'Dana penyangga pemeliharaan mencukupi; gangguan listrik, air, atau fasilitas selesai ditangani tanpa mengganggu kas utama.',
      solution:
        'Pertahankan disiplin penggunaan pos cadangan khusus untuk kebutuhan perawatan nyata disertai nota lengkap.',
      followUp:
        'Tindak lanjut: Evaluasi laporan penggunaan dana cadangan tiap akhir semester untuk memetakan aset tua yang perlu peremajaan permanen.',
      actionExample:
        'Contoh dilaksanakan: Mencatat setiap penggunaan dana pemeliharaan darurat dalam kartu riwayat alat/gedung untuk merencanakan penggantian jangka panjang.',
    },
  },
  vr1_inventaris_aset: {
    kritis: {
      analysis:
        'Lemahnya pencatatan aset, kelengkapan keselamatan (APAR/P3K), dan gangguan listrik/air menciptakan risiko keamanan warga sekolah/santri serta temuan serius pada audit aset maupun akreditasi.',
      shortcoming:
        'Banyak barang belum terdata di KIB/KIR, alat pemadam/P3K tidak tersedia atau kedaluwarsa, serta pasokan listrik dan air bersih sering macet.',
      solution:
        'Lakukan sensus cepat aset sekolah, lengkapi minimal APAR & kotak P3K aktif di titik strategis, dan perbaiki sumber pasokan air/listrik utama.',
      followUp:
        'Tindak lanjut: Tim Sarpras dan TU menuntaskan pengecekan K3 (APAR, MCB listrik, jalur evakuasi) dan pompa/tandon air dalam 10 hari serta melaporkan daftar barang berisiko ke pimpinan.',
      actionExample:
        'Contoh dilaksanakan: Memasang APAR aktif di dekat laboratorium/dapur asrama, mengisi kotak P3K per gedung, melabeli meja-komputer dengan kode aset, dan menyervis pompa air cadangan.',
    },
    waspada: {
      analysis:
        'Pencatatan inventaris dan utilitas dasar sudah berjalan, namun pembaruan kode barang baru dan jadwal cek rutin APAR/instalasi listrik masih sering terlewat.',
      shortcoming:
        'Sebagian aset belum berlabel kode KIR atau gangguan air/listrik sesekali terjadi tanpa prosedur cadangan cepat.',
      solution:
        'Terapkan kartu cek K3 & utilitas bulanan serta tertibkan pelabelan setiap barang baru yang dibeli lewat dana BOS/yayasan.',
      followUp:
        'Tindak lanjut: Setiap pengadaan sarpras baru wajib langsung dicatat di Buku Induk Inventaris oleh petugas aset maksimal H+3 sebelum barang diserahkan ke ruang pengguna.',
      actionExample:
        'Contoh dilaksanakan: Menempelkan stiker inventaris ruangan (KIR) di balik pintu setiap kelas dan memeriksa tanggal kedaluwarsa APAR serta kestabilan tekanan air setiap awal bulan.',
    },
    optimal: {
      analysis:
        'Tata kelola aset dan keselamatan fisik K3 yang tertib menjamin keberlanjutan operasional sekolah/pondok tanpa gangguan utilitas maupun kehilangan inventaris.',
      shortcoming:
        'Aset tercatat akurat di KIB/KIR, perlengkapan K3 siap pakai, dan listrik serta air bersih stabil sepanjang waktu.',
      solution:
        'Pertahankan sensus aset tahunan, uji berkala genset/pompa air, serta edukasi simulasi tanggap darurat sederhana bagi warga sekolah.',
      followUp:
        'Tindak lanjut: Lakukan rekonsiliasi data aset fisik dengan laporan keuangan tahunan setiap akhir tahun anggaran.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan simulasi jalur evakuasi singkat sekali setahun dan mencocokkan daftar barang rusak berat untuk proses penghapusan aset secara resmi.',
    },
  },
  vr1_asrama_dapur: {
    kritis: {
      analysis:
        'Kelebihan kapasitas asrama, kekurangan bilik MCK/air bersih, atau dapur yang kurang higienis memicu penyakit kulit/pencernaan massal di pondok dan langsung menurunkan kehadiran serta daya serap belajar santri.',
      shortcoming:
        'Kamar asrama sesak tanpa sirkulasi baik, MCK kotor/antre panjang, atau menu dan kebersihan dapur santri sering dikeluhkan tidak layak/terlambat.',
      solution:
        'Tata ulang penempatan santri agar kepadatan kamar terkendali, perbaiki segera instalasi MCK yang rusak, dan audit sanitasi dapur serta jam distribusi makan.',
      followUp:
        'Tindak lanjut: Kepala Asrama, Waka Sarpras, dan Tim UKS melakukan inspeksi kamar, MCK, serta dapur setiap 3 hari selama 2 pekan hingga standar kebersihan dan air terpenuhi.',
      actionExample:
        'Contoh dilaksanakan: Membuka ruangan cadangan atau mengatur ulang ranjang susun agar kamar tidak pengap, memperbaiki 4 pintu/keran MCK rusak, serta menstandarkan penutup makanan dan jadwal cuci alat makan di dapur.',
    },
    waspada: {
      analysis:
        'Fasilitas asrama dan dapur sudah memenuhi kebutuhan dasar, namun kepadatan kamar di angkatan tertentu, antrean mandi pagi, atau variasi gizi menu santri perlu penataan lebih teratur.',
      shortcoming:
        'Sebagian kamar asrama mulai padat atau jadwal pembersihan berkala MCK/toren air dan variasi menu dapur kadang kurang konsisten.',
      solution:
        'Buat daftar cek kebersihan kamar & MCK harian oleh pengurus santri/musyrif serta jadwalkan rotasi menu gizi seimbang 14 hari di dapur.',
      followUp:
        'Tindak lanjut: Evaluasi hasil inspeksi asrama dan masukan santri tentang makanan/MCK setiap akhir bulan bersama pengelola dapur.',
      actionExample:
        'Contoh dilaksanakan: Menempelkan jadwal menu gizi 2 mingguan di ruang makan santri, mengatur gelombang jadwal mandi pagi per rayon, dan lomba kebersihan kamar tiap Jumat.',
    },
    optimal: {
      analysis:
        'Asrama yang bersih, lapang, cukup air, serta dukungan dapur gizi yang higienis menjadi sumber daya fisik utama bagi santri dalam menuntaskan aktivitas belajar 24 jam.',
      shortcoming:
        'Kapasitas kamar ideal, MCK bersih dengan air lancar, dan sajian dapur pesantren higienis, bergizi, serta tepat waktu.',
      solution:
        'Pertahankan pengawasan mutu pangan dan kebersihan lingkungan asrama melalui kerja sama berkala dengan puskesmas/sanitarian.',
      followUp:
        'Tindak lanjut: Lakukan pemeriksaan kualitas air bersih dan kelayakan dapur serta peninjauan daya tampung asrama sebelum penerimaan santri baru (PSB).',
      actionExample:
        'Contoh dilaksanakan: Mengundang petugas puskesmas setiap semester untuk memeriksa kelayakan air bersih dan sanitasi dapur sekaligus menilai kamar asrama sehat teladan.',
    },
  },
  m1_perangkat: {
    kritis: {
      analysis:
        'Memori instruksi M1 tidak terisi lengkap: guru mengajar secara improvisasi tanpa ATP terukur, menyebabkan perbedaan materi antar-kelas paralel dan melemahnya pencapaian KKTP di IC2.',
      shortcoming:
        'Banyak guru mengajar tanpa modul ajar atau ATP yang jelas, mengakibatkan materi antarkelas tidak seragam dan sulit dievaluasi.',
      solution:
        'Gelar lokakarya kerja singkat per rumpun mapel untuk melengkapi perangkat ajar menggunakan format praktis siap pakai.',
      followUp:
        'Tindak lanjut: Waka Kurikulum menetapkan tenggat 10 hari kerja bagi seluruh guru mengunggah minimal ATP + modul ajar bab berjalan, lalu memverifikasi kelengkapannya.',
      actionExample:
        'Contoh dilaksanakan: Waka Kurikulum mengumpulkan guru per rumpun selama 2 jam sepulang mengajar untuk menyusun dan mengunggah minimal modul ajar 1 bulan ke depan ke folder bersama.',
    },
    waspada: {
      analysis:
        'Mayoritas perangkat ajar sudah disusun, namun sebagian masih berupa salinan generik yang belum disesuaikan dengan karakteristik siswa kelas nyata.',
      shortcoming:
        'Sebagian besar guru sudah punya perangkat ajar, namun masih ada yang terlambat mengumpulkan atau belum menyesuaikan dengan kondisi kelas.',
      solution:
        'Lakukan pendampingan kelompok kecil oleh koordinator mapel sebelum pekan belajar dimulai.',
      followUp:
        'Tindak lanjut: Koordinator rumpun melakukan telaah mutu modul ajar tiap pertengahan semester untuk memastikan kesesuaian dengan hasil asesmen diagnostik siswa.',
      actionExample:
        'Contoh dilaksanakan: Koordinator MGMP internal memeriksa kelengkapan modul ajar anggota timnya dua minggu sebelum awal semester dan membantu guru yang kesulitan.',
    },
    optimal: {
      analysis:
        'Repositori kurikulum M1 lengkap dan adaptif, menjadi panduan kokoh bagi guru di Q1 untuk menjaga kualitas pengajaran yang konsisten antar kelas.',
      shortcoming:
        'Perangkat ajar dan ATP guru lengkap, mutakhir, serta terdokumentasi rapi di repositori kurikulum.',
      solution:
        'Dorong guru memperkaya modul dengan bahan ajar kontekstual dan bank soal HOTS.',
      followUp:
        'Tindak lanjut: Perbarui bank modul ajar setiap libur antar-semester berdasarkan refleksi ketuntasan belajar siswa dari IC2.',
      actionExample:
        'Contoh dilaksanakan: Mengarsipkan modul ajar terbaik masing-masing mapel ke pustaka digital internal sebagai referensi guru baru.',
    },
  },
  m1_proyek: {
    kritis: {
      analysis:
        'Jalur pemrosesan paralel karakter/kokurikuler tersumbat: jadwal sering bentrok dan minim panduan rubrik membuat proyek hanya menjadi beban tambahan tanpa pembentukan kompetensi.',
      shortcoming:
        'Kegiatan proyek kokurikuler/karakter macet karena jadwal bentrok, minim panduan, atau guru pembimbing kebingungan teknis.',
      solution:
        'Sederhanakan panduan proyek menjadi langkah mingguan konkret dan tetapkan koordinator jadwal blok yang jelas.',
      followUp:
        'Tindak lanjut: Waka Kurikulum menerbitkan buku panduan ringkas proyek (maksimal 3 halaman per tema) dalam 1 pekan dan memantau keterlaksanaan jam blok tiap Jumat.',
      actionExample:
        'Contoh dilaksanakan: Tim Kurikulum menetapkan jadwal tetap 2 JP setiap hari Jumat untuk pendampingan proyek beserta lembar cek progres siswa yang mudah dipantau.',
    },
    waspada: {
      analysis:
        'Konsep proyek sudah berjalan namun ritmenya terburu-buru di akhir semester sehingga proses refleksi, kolaborasi, dan penilaian autentik siswa kurang tergali.',
      shortcoming:
        'Proyek berjalan tetapi sering menumpuk di pekan terakhir menjelang rapor tanpa proses refleksi yang matang.',
      solution:
        'Pecah target proyek menjadi beberapa titik cek (milestone) mingguan agar siswa terbimbing bertahap.',
      followUp:
        'Tindak lanjut: Koordinator proyek mengecek catatan progres kelompok setiap 2 pekan dan melaporkan kelas yang tertinggal kepada wali kelas.',
      actionExample:
        'Contoh dilaksanakan: Menentukan jadwal wajib: Pekan 1–2 riset masalah, Pekan 3–4 pembuatan karya, Pekan 5 pameran karya mini di halaman sekolah.',
    },
    optimal: {
      analysis:
        'Proyek kokurikuler berjalan sistematis dan bermakna, memperkuat profil karakter, kerja sama, dan kreativitas siswa secara nyata.',
      shortcoming:
        'Proyek penguatan karakter terlaksana terstruktur dan menghasilkan karya nyata yang bermakna bagi siswa/santri.',
      solution:
        'Dokumentasikan karya terbaik dan libatkan orang tua atau masyarakat saat gelar karya semester.',
      followUp:
        'Tindak lanjut: Kumpulkan portofolio proyek terbaik tiap semester dan evaluasi tema tahun berikutnya bersama siswa serta komite.',
      actionExample:
        'Contoh dilaksanakan: Mengundang wali murid saat pameran hasil proyek akhir semester dan memberi umpan balik tertulis pada portofolio setiap kelompok.',
    },
  },
  m1_literasi: {
    kritis: {
      analysis:
        'Lebar pita akses referensi sangat sempit: siswa kurang terbiasa membaca teks panjang atau mencari sumber belajar mandiri, yang langsung menekan skor literasi di Rapor Pendidikan.',
      shortcoming:
        'Perpustakaan sepi pengunjung, koleksi buku kurang relevan, dan kebiasaan membaca/menulis siswa sangat rendah.',
      solution:
        'Hidupkan program wajib baca 15 menit terstruktur dan hadirkan sudut baca di kelas/asrama.',
      followUp:
        'Tindak lanjut: Kepala Perpustakaan mendata buku yang paling diminati siswa dalam 1 pekan, mendistribusikan kotak baca kelas, dan merekap statistik kunjungan tiap akhir bulan.',
      actionExample:
        'Contoh dilaksanakan: Pustakawan bersama wali kelas menyiapkan 1 keranjang buku pilihan bergantian di tiap kelas untuk program membaca 15 menit setiap pagi sebelum jam pertama.',
    },
    waspada: {
      analysis:
        'Perpustakaan berfungsi sebagai ruang pinjam pasif, belum terhubung kuat dengan tugas harian mata pelajaran maupun sumber bacaan digital yang menarik.',
      shortcoming:
        'Perpustakaan hanya ramai saat ada tugas tertentu dari guru, belum menjadi kebiasaan belajar harian siswa.',
      solution:
        'Kolaborasikan tugas literasi antar-mata pelajaran dengan koleksi perpustakaan fisik maupun digital.',
      followUp:
        'Tindak lanjut: Jadwalkan minimal 1 kunjungan literasi terstruktur per kelas setiap bulan dan evaluasi rasio peminjaman per rombel tiap triwulan.',
      actionExample:
        'Contoh dilaksanakan: Setiap bulan guru Bahasa Indonesia, IPA, dan Agama memberi satu tugas berbasis pencarian referensi di perpustakaan atau modul bacaan digital.',
    },
    optimal: {
      analysis:
        'Perpustakaan dan sumber ajar digital hidup sebagai pusat belajar aktif yang memperkaya wawasan siswa dan menopang capaian literasi lintas mata pelajaran.',
      shortcoming:
        'Budaya literasi aktif; siswa rutin meminjam buku dan memanfaatkan sumber belajar digital untuk mendukung pelajaran.',
      solution:
        'Perbarui koleksi buku baru sesuai usulan minat siswa setiap semester dan adakan lomba resensi/karya tulis.',
      followUp:
        'Tindak lanjut: Sisihkan anggaran pembaruan koleksi bacaan setiap tahun RKAS berdasarkan survei minat baca siswa.',
      actionExample:
        'Contoh dilaksanakan: Memasang papan rekomendasi "Buku Pilihan Santri/Siswa Bulan Ini" dan memperbarui 10% koleksi perpustakaan tiap tahun anggaran.',
    },
  },
  m1_dapodik: {
    kritis: {
      analysis:
        'Korupsi/residu data pada ECC Dapodik dan e-Rapor berisiko menggagalkan penyaluran bantuan dana BOS, keterlambatan pencetakan rapor/ijazah, hingga tertahannya hak tunjangan guru.',
      shortcoming:
        'Banyak data siswa/PTK tidak valid, residu NISN menumpuk, atau input e-Rapor terlambat sehingga menghambat administrasi resmi.',
      solution:
        'Bentuk tim satgas pembersihan data (operator + wali kelas) untuk menuntaskan seluruh residu dalam 5 hari kerja.',
      followUp:
        'Tindak lanjut: Operator menarik daftar residu per kelas hari ini dan memantau penyelesaian berkas KK/akta dari wali kelas setiap 2 hari hingga status invalid = 0.',
      actionExample:
        'Contoh dilaksanakan: Operator mencetak daftar siswa ber-residu NIK/NISN per kelas, lalu wali kelas langsung meminta foto KK/akte terbaru ke orang tua melalui grup kelas.',
    },
    waspada: {
      analysis:
        'Data pokok sebagian besar valid, tetapi pola kerja mendadak menjelang tenggat sinkronisasi menciptakan tekanan tinggi dan rawan kesalahan ketik nilai.',
      shortcoming:
        'Data pokok relatif rapi tetapi sinkronisasi sering dilakukan mepet tenggat waktu dan memicu revisi mendadak.',
      solution:
        'Buat jadwal verifikasi silang H-14 sebelum batas penutupan Dapodik atau pembagian rapor.',
      followUp:
        'Tindak lanjut: Tetapkan simulasi kunci nilai e-Rapor H-7 sebelum cetak rapor dan audit perubahan data mutasi setiap akhir bulan.',
      actionExample:
        'Contoh dilaksanakan: Menetapkan tenggat internal pengisian nilai rapor 7 hari sebelum tanggal cetak rapor agar wali kelas dan operator punya waktu memeriksa kekeliruan.',
    },
    optimal: {
      analysis:
        'Integritas basis data tinggi memastikan seluruh pelaporan resmi sekolah, pencairan dana operasional, dan penerbitan dokumen kelulusan berjalan mulus.',
      shortcoming:
        'Seluruh data Dapodik, rombel, PTK, dan e-Rapor valid tepat waktu tanpa residu.',
      solution:
        'Pertahankan prosedur verifikasi berkala setiap kali ada mutasi siswa masuk/keluar.',
      followUp:
        'Tindak lanjut: Simpan cadangan (backup) basis data lokal dan ekspor laporan sinkronisasi tiap selesai periode cut-off Dapodik.',
      actionExample:
        'Contoh dilaksanakan: Operator langsung memperbarui data mutasi maksimal 3 hari setelah surat pindah diterima sehingga data selalu mutakhir.',
    },
  },
  m1_asesmen_formatif: {
    kritis: {
      analysis:
        'Penilaian belajar tidak memiliki standar validitas (tanpa kisi-kisi/telaah) dan arsip nilai tersebar di perangkat pribadi, sehingga sekolah rawan kehilangan riwayat akademik siswa dan gagal mendiagnosis kelemahan belajar.',
      shortcoming:
        'Banyak ulangan disusun tanpa kisi-kisi/telaah soal, asesmen formatif di tengah mengajar jarang dilakukan, serta arsip nilai/ijazah belum dicadangkan terpusat.',
      solution:
        'Wajibkan penyusunan kisi-kisi ringkas sebelum ujian dan kumpulkan salinan ledger nilai serta pindaian ijazah ke penyimpanan bersama sekolah.',
      followUp:
        'Tindak lanjut: Waka Kurikulum memeriksa kelengkapan kisi-kisi seluruh mapel H-10 sebelum PTS/PAS dan memastikan arsip nilai semester lalu tersimpan 100% di cloud sekolah.',
      actionExample:
        'Contoh dilaksanakan: Membentuk tim telaah soal per rumpun untuk mereview 100% naskah ujian agar memuat soal penalaran, serta memindai seluruh ledger nilai ke Google Drive resmi lembaga.',
    },
    waspada: {
      analysis:
        'Kisi-kisi dan bank soal mulai terbentuk, namun porsi soal masih didominasi hafalan tingkat rendah serta penggunaan asesmen formatif harian belum konsisten di semua kelas.',
      shortcoming:
        'Sebagian mapel masih memakai soal hafalan lama atau pengumpulan arsip nilai digital sering menunggu diminta berulang kali oleh bagian kurikulum.',
      solution:
        'Latih guru membuat soal konteks literasi-numerasi (HOTS) dan jadwalkan pengumpulan arsip bank soal otomatis setelah ujian selesai.',
      followUp:
        'Tindak lanjut: Lakukan sampling 3 soal per mapel setiap akhir ujian oleh tim kurikulum dan berikan umpan balik perbaikan untuk ujian berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Menambahkan kolom "Soal Penalaran/Kontekstual minimal 30%" pada format kartu soal dan mengunci batas unggah arsip nilai H+5 pasca ujian.',
    },
    optimal: {
      analysis:
        'Sistem penilaian berkualitas tinggi dan arsip digital tertib: guru mengetahui titik kesulitan siswa lebih dini lewat asesmen formatif dan dokumen akademik aman permanen.',
      shortcoming:
        'Bank soal, kisi-kisi, asesmen formatif kelas, dan arsip digital nilai/ijazah lengkap serta terverifikasi rapi.',
      solution:
        'Kembangkan analisis butir soal untuk membuang soal yang terlalu mudah/rancu dan perbarui cadangan arsip digital tiap semester.',
      followUp:
        'Tindak lanjut: Manfaatkan hasil analisis butir soal ujian semester ini untuk merancang program penguatan materi prasyarat di awal semester depan.',
      actionExample:
        'Contoh dilaksanakan: Menyimpan bank soal terkurasi per jenjang lengkap dengan analisis tingkat kesukaran butir soal di portal kurikulum sekolah.',
    },
  },
  m1_diniyah_tahfidz: {
    kritis: {
      analysis:
        'Kurikulum sekolah formal dan kepesantriannya menumpuk tanpa pemetaan jenjang: santri kelelahan hingga mengantuk di kelas pagi, sementara target hafalan dan diniyah tidak tercapai terukur.',
      shortcoming:
        'Tidak ada silabus berjenjang Diniyah/Tahfidz/Bahasa, pencatatan mutabaah santri macet, dan jadwal belajar sore-malam bentrok dengan tugas sekolah.',
      solution:
        'Susun pemetaan jam terpadu agar beban belajar seimbang, wajibkan buku mutabaah setoran harian, dan kelompokkan kelas Diniyah/Tahfidz berdasarkan kemampuan nyata santri.',
      followUp:
        'Tindak lanjut: Waka Kurikulum bersama Koordinator Diniyah dan Tahfidz menuntaskan silabus berjenjang dan memeriksa kepatuhan pengisian buku mutabaah setiap akhir pekan selama 1 bulan.',
      actionExample:
        'Contoh dilaksanakan: Menetapkan blok waktu khusus: pagi fokus sekolah formal tanpa tambahan tugas berat malam, sore-Ba’da Subuh khusus halaqah Tahfidz & Diniyah dengan batas akhir jam belajar pukul 21.30 WIB.',
    },
    waspada: {
      analysis:
        'Program Diniyah, Tahfidz, dan bahasa sudah berjalan rutin, namun sering kehilangan fokus saat mendekati PTS/PAS sekolah formal atau ketika pembimbing halaqah berhalangan.',
      shortcoming:
        'Silabus ada tetapi sebagian pengajar belum konsisten mengisi catatan mutabaah atau menyelaraskan jadwal ujian pondok dengan ujian sekolah.',
      solution:
        'Sinkronkan jadwal ujian sekolah dan munaqasyah pondok agar tidak jatuh di pekan yang sama serta sediakan guru/ustaz badal halaqah.',
      followUp:
        'Tindak lanjut: Koordinator Tahfidz & Diniyah memeriksa rekap progres mutabaah tiap 2 minggu dan melaporkan santri yang stagnan hafalannya.',
      actionExample:
        'Contoh dilaksanakan: Menggeser jadwal munaqasyah Diniyah 2 pekan lebih awal dari PAS sekolah formal sehingga santri bisa fokus penuh pada masing-masing ujian.',
    },
    optimal: {
      analysis:
        'Integrasi memori kurikulum formal dan kepesantriannya berjalan seimbang: santri menguasai ilmu umum sekaligus tekun ber-tahfidz, mendalami diniyah, dan aktif berbahasa.',
      shortcoming:
        'Kurikulum terpadu, silabus Diniyah/Tahfidz, dan mutabaah harian berjalan tertib sesuai jenjang tanpa memicu kejenuhan santri.',
      solution:
        'Perkaya bahan ajar Diniyah dan metode tahfidz/bahasa yang interaktif serta sinkronkan penilaiannya ke rapor terpadu lembaga.',
      followUp:
        'Tindak lanjut: Evaluasi kesesuaian target hafalan dan beban belajar terpadu setiap akhir tahun ajaran berdasarkan capaian aktual santri.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan pekan bahasa dan tasmi’ terbuka per semester yang terhubung langsung dengan rapor prestasi terpadu sekolah dan pondok.',
    },
  },
  q1_hadir: {
    kritis: {
      analysis:
        'Duty-cycle output driver Q1 turun drastis: jam pelajaran kosong berulang menurunkan disiplin siswa di J1, memicu kegaduhan kelas, dan menyebabkan target materi tidak tuntas di IC2.',
      shortcoming:
        'Sering terjadi jam kosong di kelas karena guru berhalangan tanpa guru pengganti maupun tugas terstruktur.',
      solution:
        'Wajibkan mekanisme guru piket aktif dan siapkan map tugas darurat per mata pelajaran di ruang guru.',
      followUp:
        'Tindak lanjut: Waka Kurikulum dan Guru Piket merekap jam kosong harian setiap pekan dan melakukan pembinaan langsung kepada guru yang absen tanpa tugas pengganti.',
      actionExample:
        'Contoh dilaksanakan: Setiap guru menyiapkan 2 paket lembar aktivitas mandiri di map piket; jika berhalangan hadir, guru piket langsung masuk kelas membimbing tugas tersebut.',
    },
    waspada: {
      analysis:
        'Kehadiran keseluruhan cukup baik, tetapi terdapat celah pada jam-jam pertama, pergantian jam, atau saat beberapa guru mengikuti agenda dinas bersamaan.',
      shortcoming:
        'Kehadiran guru cukup baik, namun sesekali masih ada kelas yang menunggu lama saat pergantian jam atau izin mendadak.',
      solution:
        'Perketat disiplin konfirmasi izin H-1 dan pantau rekap presensi mengajar bulanan bersama tim kurikulum.',
      followUp:
        'Tindak lanjut: Cek jurnal kelas setiap akhir pekan untuk mencocokkan jam efektif mengajar dengan jadwal pelajaran induk.',
      actionExample:
        'Contoh dilaksanakan: Guru yang izin dinas/sakit wajib mengirim materi/tugas ke guru piket paling lambat pukul 06.30 pagi sebelum bel masuk berbunyi.',
    },
    optimal: {
      analysis:
        'Kehadiran mengajar yang konsisten menjaga energi belajar siswa tetap penuh dari jam pertama hingga pulang sekolah.',
      shortcoming:
        'Jam pelajaran terlaksana penuh dengan kehadiran guru yang sangat disiplin dan nyaris tanpa kelas kosong.',
      solution:
        'Berikan apresiasi pada guru dengan kehadiran terbaik dan jaga ritme ketepatan waktu bel pergantian jam.',
      followUp:
        'Tindak lanjut: Integrasikan rekap presensi mengajar bulanan ke penilaian kinerja guru (PKG) tiap semester.',
      actionExample:
        'Contoh dilaksanakan: Mengumumkan rekap kedisiplinan jam belajar bulanan di forum guru sebagai bentuk penghargaan dan motivasi bersama.',
    },
  },
  q1_kompetensi: {
    kritis: {
      analysis:
        'Driver Q1 berjalan tanpa pembaruan kapasitas: guru terpaku pada kebiasaan lama dan tidak siap menghadapi tuntutan kurikulum baru maupun keberagaman kemampuan siswa.',
      shortcoming:
        'Mayoritas guru belum mengikuti pembaruan metode mengajar atau pelatihan selama lebih dari 6 bulan.',
      solution:
        'Aktifkan komunitas belajar internal mingguan/dua mingguan dengan narasumber dari guru sejawat yang sudah terlatih.',
      followUp:
        'Tindak lanjut: Tetapkan jadwal wajib Kombel internal minimal 2 kali per bulan dan pantau daftar hadir serta rencana praktik kelas dari tiap peserta.',
      actionExample:
        'Contoh dilaksanakan: Waka Kurikulum menjadwalkan sesi berbagi praktik baik 45 menit setiap hari Kamis siang (misal tentang cara membuat asesmen formatif cepat).',
    },
    waspada: {
      analysis:
        'Pengembangan kompetensi masih terpusat pada segelintir guru yang aktif, sementara guru lain belum terdorong menerapkan materi pelatihan di kelasnya.',
      shortcoming:
        'Pelatihan hanya diikuti oleh sebagian kecil guru yang itu-itu saja, belum merata ke seluruh pendidik.',
      solution:
        'Terapkan sistem "1 guru pulang pelatihan wajib berbagi ke 5 rekan sejawat" di forum komunitas belajar.',
      followUp:
        'Tindak lanjut: Buat matriks partisipasi pelatihan per guru tiap triwulan dan prioritaskan guru yang belum pernah ikut diklat untuk pelatihan berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Guru yang baru mengikuti diklat/MGMP kabupaten diberi slot 30 menit pada rapat guru berikutnya untuk mempraktikkan materi yang didapat.',
    },
    optimal: {
      analysis:
        'Budaya belajar sepanjang hayat antar-pendidik aktif menjaga daya inovasi sekolah agar metode mengajar dan asesmen terus meningkat kualitasnya.',
      shortcoming:
        'Para pendidik aktif mengembangkan diri melalui komunitas belajar, MGMP, dan pelatihan berkelanjutan.',
      solution:
        'Dukung guru mendokumentasikan inovasi pembelajarannya menjadi karya tulis atau media ajar sekolah.',
      followUp:
        'Tindak lanjut: Evaluasi dampak materi Kombel melalui hasil observasi kelas (supervisi) di akhir semester.',
      actionExample:
        'Contoh dilaksanakan: Mengumpulkan modul atau media pembelajaran inovatif hasil Kombel guru setiap akhir semester dalam pameran inovasi internal.',
    },
  },
  q1_rasio: {
    kritis: {
      analysis:
        'Ketidakseimbangan beban arus (load imbalance) memicu overheat pada guru kunci: jam mengajar berlebih ditambah tugas rangkap menggerus waktu persiapan materi dan koreksi tugas siswa.',
      shortcoming:
        'Ketimpangan beban mengajar tajam; ada guru kelebihan jam ekstrem (>30 JP) dan merangkap banyak tugas hingga kelelahan.',
      solution:
        'Tata ulang distribusi jam mengajar dan alihkan sebagian tugas piket/administratif kepada staf atau guru dengan JP rendah.',
      followUp:
        'Tindak lanjut: Audit daftar JP + tugas tambahan seluruh guru dalam 7 hari, kurangi minimal 1–2 tugas rangkap pada guru >28 JP, dan tinjau ulang menjelang semester baru.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah dan Waka Kurikulum memetakan tabel JP seluruh guru pekan ini dan memangkas tugas panitia berlebih bagi guru yang sudah mengajar di atas 28 JP.',
    },
    waspada: {
      analysis:
        'Distribusi jam mengajar umum cukup wajar, namun kepadatan pada beberapa mapel inti atau ukuran rombel besar mulai mengurangi efektivitas umpan balik individu.',
      shortcoming:
        'Beban mengajar umum cukup wajar, namun beberapa mapel inti masih padat atau ukuran rombel mulai melebihi kapasitas ideal.',
      solution:
        'Rencanakan penyesuaian pembagian kelas atau rekrutmen/penugasan guru pendamping pada semester baru.',
      followUp:
        'Tindak lanjut: Hitung proyeksi kebutuhan guru per mapel dan rasio siswa per kelas 2 bulan sebelum tahun ajaran baru dimulai.',
      actionExample:
        'Contoh dilaksanakan: Mengoptimalkan jadwal paralel dan membatasi maksimal 2 tugas tambahan utama per guru agar fokus mengajar tetap terjaga.',
    },
    optimal: {
      analysis:
        'Keseimbangan beban kerja menjaga kebugaran mengajar pendidik sehingga guru punya ruang cukup untuk menyiapkan diferensiasi materi dan pendampingan siswa.',
      shortcoming:
        'Beban mengajar dan rasio guru-siswa seimbang; guru memiliki waktu cukup untuk menyiapkan materi dan koreksi.',
      solution:
        'Pertahankan standar pemerataan jam kerja dan evaluasi kembali setiap ada perubahan jumlah rombel.',
      followUp:
        'Tindak lanjut: Tinjau ulang peta distribusi JP dan rasio rombel setiap penerimaan peserta didik baru (PPDB).',
      actionExample:
        'Contoh dilaksanakan: Menyusun draf distribusi JP semester depan secara terbuka 1 bulan sebelum tahun ajaran dimulai untuk memastikan keadilan beban.',
    },
  },
  q1_inovasi: {
    kritis: {
      analysis:
        'Penguatan sinyal pembelajaran lemah: pola ceramah satu arah membuat siswa pasif, tidak terdorong bernalar kritis, dan kesulitan belajar baru terdeteksi setelah nilai ujian turun.',
      shortcoming:
        'Pembelajaran masih didominasi ceramah satu arah dan mencatat buku teks tanpa diskusi, praktik, atau cek pemahaman.',
      solution:
        'Berikan 3 contoh teknik mengajar aktif yang ringan dan lakukan pendampingan langsung saat observasi kelas.',
      followUp:
        'Tindak lanjut: Tim Supervisi mendampingi guru yang masih monoton selama 3 pekan untuk mencoba minimal 1 aktivitas tanya-jawab/diskusi tiap pertemuan dan mengamati ulang hasilnya.',
      actionExample:
        'Contoh dilaksanakan: Guru mulai menerapkan metode "pikir-pasang-bagikan" (10 menit diskusi berpasangan) dan kuis keluar 3 soal di akhir pelajaran.',
    },
    waspada: {
      analysis:
        'Kemauan mencoba metode aktif sudah muncul pada sebagian guru, tetapi tekanan mengejar ketuntasan bab sering membuat kelas kembali ke pola hafalan.',
      shortcoming:
        'Sebagian guru sudah mencoba metode variatif, namun banyak yang kembali ke metode ceramah saat materi padat.',
      solution:
        'Adakan observasi kelas antarteman (peer observation) agar guru saling meniru variasi aktivitas yang efektif namun hemat waktu.',
      followUp:
        'Tindak lanjut: Kumpulkan rekap variasi metode ajar dari lembar supervisi semester berjalan dan bahas kendalanya di forum Kombel.',
      actionExample:
        'Contoh dilaksanakan: Menjadwalkan 2 guru saling mengunjungi kelas selama 1 jam pelajaran lalu berdiskusi santai mengenai cara mengaktifkan siswa yang pasif.',
    },
    optimal: {
      analysis:
        'Pembelajaran interaktif dan berdiferensiasi mengaktifkan keterlibatan siswa di J1 sekaligus mendongkrak pemahaman konsep secara mendalam di IC2.',
      shortcoming:
        'Mayoritas guru menerapkan pembelajaran aktif, dialogis, dan menyesuaikan pendampingan dengan kemampuan siswa.',
      solution:
        'Dorong integrasi pembelajaran berbasis proyek nyata dan pemanfaatan media digital interaktif.',
      followUp:
        'Tindak lanjut: Dokumentasikan skenario aktivitas pembelajaran aktif terbaik sebagai bank inspirasi internal bagi seluruh guru.',
      actionExample:
        'Contoh dilaksanakan: Guru membagikan rekaman atau rencana aktivitas kelas terbaiknya dalam sesi Kombel agar dapat direplikasi di mata pelajaran lain.',
    },
  },
  q1_apresiasi_tendik: {
    kritis: {
      analysis:
        'Bias pendukung driver Q1 melemah: pengabaian hak, beban tanpa pengakuan, dan ketiadaan pelatihan membuat staf TU, operator, pustakawan, dan petugas layanan bekerja seadanya serta memicu pergantian staf tinggi.',
      shortcoming:
        'Honorarium atau insentif tendik sering terlambat, beban kerja lapangan/administrasi menumpuk tanpa pengakuan formal, dan tendik hampir tidak pernah diikutkan pelatihan.',
      solution:
        'Prioritaskan pembayaran hak tendik tepat tanggal, rapikan pembagian kerja harian agar adil, serta berikan apresiasi resmi dari pimpinan.',
      followUp:
        'Tindak lanjut: Bendahara memastikan jadwal pencairan hak tendik di tanggal tetap tiap awal bulan dan Kepala Sekolah meninjau beban lembur serta keluhan tendik setelah 30 hari.',
      actionExample:
        'Contoh dilaksanakan: Kepala sekolah dan bendahara menetapkan pos gaji/insentif tendik sebagai prioritas pencairan pertama setiap bulan serta menggelar dialog langsung mendengar keluhan staf TU, operator, dan penjaga.',
    },
    waspada: {
      analysis:
        'Kesejahteraan dasar sudah terjaga namun tendik sering hanya dilihat sebagai tenaga pelengkap administratif, belum diikutsertakan dalam peningkatan keahlian dan apresiasi setara guru.',
      shortcoming:
        'Hak dasar tendik umumnya sudah dibayarkan lancar, namun bentuk apresiasi kinerja serta pelatihan peningkatan keterampilan khusus tendik belum terprogram rutin.',
      solution:
        'Mulai program penghargaan Tendik Berdedikasi tiap semester dan jadwalkan pelatihan keterampilan teknis sesuai unit kerja masing-masing.',
      followUp:
        'Tindak lanjut: Kepala TU menyusun kalender pelatihan minimal 1 kali per semester bagi tendik dan memantau efektivitas kerjanya pada evaluasi semester.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan pelatihan setengah hari tentang arsip digital, layanan ramah wali santri/ortu, atau katalog perpustakaan serta memberi piagam/insentif bagi 2 tendik paling sigap tiap akhir semester.',
    },
    optimal: {
      analysis:
        'Stabilitas bias dan dukungan bagi tendik membuat administrasi, keakuratan data M1, kebersihan VR1, serta layanan siswa berjalan mulus menopang fokus mengajar guru.',
      shortcoming:
        'Hak dan kesejahteraan tendik terpenuhi tepat waktu, kontribusi staf diakui setara dengan guru, dan peluang pengembangan diri tendik berjalan konsisten.',
      solution:
        'Pertahankan sistem apresiasi berbasis kinerja yang objektif serta libatkan perwakilan tendik dalam rapat evaluasi mutu lembaga.',
      followUp:
        'Tindak lanjut: Lakukan survei kepuasan dan kebutuhan pengembangan kompetensi tendik setahun sekali sebagai acuan RKAS.',
      actionExample:
        'Contoh dilaksanakan: Penyerahan penghargaan "Tendik Teladan" saat puncak akhir tahun ajaran di hadapan komite/yayasan dan dukungan sertifikasi keahlian (operator Dapodik/EMIS, pustakawan, atau tata laksana keuangan).',
    },
  },
  q1_musyrif_asrama: {
    kritis: {
      analysis:
        'Kekurangan musyrif atau kekosongan piket malam membuat asrama rawan pelanggaran disiplin, perundungan antar-santri, dan kelelahan kronis pengasuh yang memicu cara teguran keras.',
      shortcoming:
        'Satu musyrif mengawasi terlalu banyak santri (>30 orang), jadwal jaga malam sering kosong, dan pengasuh belum mendapat pembekalan psikologi remaja ramah anak.',
      solution:
        'Susun jadwal shift piket malam yang wajib terisi penuh, rekrut/tugaskan tambahan musyrif pendamping dari alumni/ustaz muda, dan hentikan pola hukuman fisik.',
      followUp:
        'Tindak lanjut: Kepala Asrama memeriksa buku serah terima piket malam setiap pagi selama 30 hari serta menggelar pembekalan pengasuhan humanis bersama guru BK/psikolog.',
      actionExample:
        'Contoh dilaksanakan: Membagi 240 santri ke 12 rayon dengan minimal 1 musyrif tetap + 1 asisten pembina per rayon serta menerapkan log jaga malam yang diparaf Kepala Asrama tiap pagi.',
    },
    waspada: {
      analysis:
        'Pengawasan dasar asrama sudah berjalan, namun beban musyrif yang merangkap banyak tugas administratif atau jadwal cuti/libur yang belum teratur mulai memicu kejenuhan.',
      shortcoming:
        'Rasio musyrif masih agak padat di beberapa rayon atau pembinaan keterampilan pengasuhan remaja dan pengelolaan konflik asrama belum rutin dilaksanakan.',
      solution:
        'Atur jadwal hari istirahat (off) bergilir bagi musyrif agar bugar kembali serta adakan forum berbagi kasus pengasuhan bulanan bersama guru BK.',
      followUp:
        'Tindak lanjut: Evaluasi beban kerja musyrif dan kepatuhan jadwal pengganti saat musyrif izin/libur setiap akhir bulan.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan diskusi kasus pengasuhan 1 jam setiap bulan antara musyrif asrama, wali kelas, dan guru BK untuk menyamakan cara menangani santri bermasalah.',
    },
    optimal: {
      analysis:
        'Ketangguhan dan kehangatan musyrif asrama menjaga stabilitas pengasuhan 24 jam: santri merasa aman, dibimbing seperti keluarga, dan disiplin asrama tumbuh dari kesadaran.',
      shortcoming:
        'Rasio musyrif ideal, piket malam tertib tanpa kekosongan, dan musyrif memiliki keterampilan pendampingan psikososial remaja yang baik.',
      solution:
        'Pertahankan kesejahteraan, jadwal libur bergilir, dan apresiasi khusus bagi musyrif asrama berdedikasi.',
      followUp:
        'Tindak lanjut: Lakukan evaluasi kinerja dan survei kenyamanan santri terhadap pendampingan kamar asrama setiap akhir semester.',
      actionExample:
        'Contoh dilaksanakan: Memberikan penghargaan "Musyrif Inspiratif" tiap semester serta mengirim perwakilan musyrif mengikuti pelatihan manajemen pengasuhan asrama modern.',
    },
  },
  j1_hadir_siswa: {
    kritis: {
      analysis:
        'Koneksi port J1 terputus-putus: tingginya ketidakhadiran siswa tanpa deteksi cepat membuat materi pelajaran terlewat berantai dan memperbesar risiko tinggal kelas atau putus sekolah.',
      shortcoming:
        'Angka ketidakhadiran/alpa siswa tinggi dan tidak langsung terdeteksi sehingga banyak siswa tertinggal jauh.',
      solution:
        'Terapkan aturan pelaporan harian wajib dari wali kelas kepada orang tua jika siswa absen tanpa kabar.',
      followUp:
        'Tindak lanjut: Wali kelas dan Guru BK melakukan panggilan orang tua atau kunjungan rumah (home visit) pada minggu berjalan bagi siswa dengan alpa ≥ 3 hari per bulan.',
      actionExample:
        'Contoh dilaksanakan: Setiap pukul 09.00 pagi, petugas piket/wali kelas mengirim pesan konfirmasi langsung ke orang tua bagi siswa yang belum hadir tanpa izin.',
    },
    waspada: {
      analysis:
        'Kehadiran rata-rata cukup stabil namun masih terdapat pola keterlambatan atau absen musiman pada hari tertentu maupun siswa dengan kendala motivasi spesifik.',
      shortcoming:
        'Kehadiran siswa umumnya baik, namun sering turun di hari-hari tertentu (misal Senin pagi atau pasca-libur panjang).',
      solution:
        'Petakan siswa yang sering terlambat/absen bersama guru BK dan lakukan pembinaan personal sebelum menumpuk.',
      followUp:
        'Tindak lanjut: Waka Kesiswaan merekap tren absensi mingguan per kelas dan mengevaluasi hasil pendampingan BK tiap akhir bulan.',
      actionExample:
        'Contoh dilaksanakan: Guru BK memanggil siswa yang alpa ≥ 3 kali dalam sebulan untuk mencari akar masalah (transportasi, kesehatan, atau motivasi belajar).',
    },
    optimal: {
      analysis:
        'Tingkat kehadiran siswa tinggi mencerminkan rasa nyaman dan keterikatan siswa terhadap lingkungan belajar sekolah/pondok.',
      shortcoming:
        'Tingkat kehadiran siswa tinggi dan konsisten; sistem deteksi dini absensi berjalan efektif.',
      solution:
        'Pertahankan pencatatan presensi real-time dan berikan penghargaan bagi kelas dengan kehadiran terbaik.',
      followUp:
        'Tindak lanjut: Tinjau rekap kehadiran semesteran sebagai bagian dari pemetaan kesejahteraan dan kenyamanan iklim kelas.',
      actionExample:
        'Contoh dilaksanakan: Menampilkan rekap kehadiran siswa per kelas tiap upacara/apel pekanan sebagai bentuk apresiasi kedisiplinan.',
    },
  },
  j1_ortu: {
    kritis: {
      analysis:
        'Protokol handshake antara sekolah dan keluarga gagal terhubung: masalah kedisiplinan atau penurunan belajar anak di rumah tidak terpantau bersama orang tua.',
      shortcoming:
        'Komunikasi sekolah dengan orang tua terputus; wali murid sulit dihubungi dan jarang hadir saat diundang sekolah.',
      solution:
        'Ubah pola undangan kaku menjadi komunikasi ringkas dan fleksibel (luring singkat atau sesi daring malam hari bagi orang tua bekerja).',
      followUp:
        'Tindak lanjut: Wali kelas memperbarui daftar kontak aktif seluruh wali murid dalam 7 hari dan memastikan tingkat kehadiran/respons minimal 75% pada sesi pertemuan berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Wali kelas membuat sesi "Sapa Orang Tua Online 30 Menit" pukul 19.30 WIB per kelas untuk menyampaikan perkembangan belajar siswa secara ringkas.',
    },
    waspada: {
      analysis:
        'Komunikasi dengan orang tua baru aktif di awal pendaftaran dan saat pengambilan rapor, sehingga dukungan belajar dan karakter di rumah kurang bersinergi.',
      shortcoming:
        'Orang tua biasanya hanya hadir saat pembagian rapor akhir semester, kurang terlibat dalam pemantauan proses belajar harian.',
      solution:
        'Kirimkan laporan ringkas perkembangan tengah semester dan libatkan komite dalam agenda non-rapor.',
      followUp:
        'Tindak lanjut: Cek persentase konfirmasi/tanggapan orang tua setelah pengiriman laporan tengah semester sebagai dasar perbaikan format komunikasi.',
      actionExample:
        'Contoh dilaksanakan: Mengirimkan kartu catatan capaian & kehadiran tengah semester via pesan resmi wali kelas agar orang tua bisa memberi dukungan di rumah.',
    },
    optimal: {
      analysis:
        'Kemitraan erat dengan orang tua dan komite memperkuat dukungan moral, fasilitas, serta sinkronisasi pembinaan karakter di sekolah dan di rumah.',
      shortcoming:
        'Sinergi sekolah, orang tua, dan komite berjalan erat dan responsif dalam mendukung perkembangan siswa.',
      solution:
        'Perluas kolaborasi orang tua sebagai narasumber kelas inspirasi atau mitra kegiatan karya siswa.',
      followUp:
        'Tindak lanjut: Lakukan survei singkat kepuasan dan masukan orang tua pada setiap akhir semester bersama pengurus komite.',
      actionExample:
        'Contoh dilaksanakan: Mengundang orang tua dengan beragam profesi sebagai pembicara tamu 1 jam pada program pengenalan karier siswa.',
    },
  },
  j1_ekskul: {
    kritis: {
      analysis:
        'Kanal ekspansi minat bakat siswa macet: energi dan waktu luang siswa tidak tersalurkan pada kegiatan positif sehingga menurunkan semangat bersekolah dan memicu pelanggaran tata tertib.',
      shortcoming:
        'Banyak ekstrakurikuler vakum, jadwal latihan tidak jelas, dan minat siswa menyalurkan bakat sangat rendah.',
      solution:
        'Survei minat siswa ulang, tutup sementara ekskul yang kosong peminat, dan fokuskan pembinaan pada 5–6 ekskul unggulan yang aktif.',
      followUp:
        'Tindak lanjut: Waka Kesiswaan mempublikasikan jadwal baru dalam 10 hari dan memantau daftar hadir pembina serta peserta setiap akhir bulan selama 1 semester.',
      actionExample:
        'Contoh dilaksanakan: Waka Kesiswaan membagikan angket pilihan ekskul kepada seluruh siswa pekan ini dan menetapkan jadwal latihan rutin beserta pembina aktifnya.',
    },
    waspada: {
      analysis:
        'Kegiatan ekstrakurikuler sudah berjalan namun belum merata menjangkau mayoritas siswa dan masih sering libur mendadak saat pembina berhalangan.',
      shortcoming:
        'Ekskul berjalan, tetapi aktivitasnya cenderung musiman hanya ramai menjelang lomba tertentu saja.',
      solution:
        'Buat agenda tampil rutin di sekolah (seperti pentas Jumat atau liga antarkelas) agar latihan tetap bersemangat.',
      followUp:
        'Tindak lanjut: Evaluasi keaktifan tiap ekskul di tengah semester dan gantikan pembina yang berhalangan berulang agar jadwal latihan tetap berjalan.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan panggung ekspresi dan ekshibisi ekskul sebulan sekali setelah kegiatan belajar atau saat penerimaan siswa baru.',
    },
    optimal: {
      analysis:
        'Ekosistem minat bakat yang hidup membangun kepercayaan diri, kepemimpinan OSIS/santri, dan prestasi non-akademik sekolah secara berkelanjutan.',
      shortcoming:
        'Mayoritas siswa aktif berkegiatan positif di ekskul dan organisasi, serta rutin menorehkan prestasi/karya.',
      solution:
        'Dukung pengiriman delegasi lomba terencana dan dokumentasikan prestasi siswa sebagai portofolio sekolah.',
      followUp:
        'Tindak lanjut: Rekap sertifikat/karya siswa tiap akhir semester sebagai bahan apresiasi sekolah dan pembaruan alokasi dana pembinaan di RKAS.',
      actionExample:
        'Contoh dilaksanakan: Mengarsipkan piagam serta catatan latihan tiap ekskul dan menampilkan karya unggulan pada acara akhir tahun ajaran.',
    },
  },
  j1_iklim_aman: {
    kritis: {
      analysis:
        'Kegagalan proteksi keamanan di J1 menciptakan lingkungan belajar penuh kecemasan: kasus perundungan atau kekerasan yang tidak tertangani tuntas langsung menjatuhkan kepercayaan orang tua dan konsentrasi belajar.',
      shortcoming:
        'Terjadi kasus perundungan/konflik berulang, kanal aduan tidak berfungsi, atau siswa takut melapor kepada guru/BK.',
      solution:
        'Aktifkan segera Tim TPPK, sediakan kanal lapor rahasia yang aman, dan lakukan mediasi serta pendampingan wajib bagi korban dan pelaku.',
      followUp:
        'Tindak lanjut: Tim TPPK dan BK memeriksa kotak/tautan aduan harian, menuntaskan mediasi setiap kasus maksimal 3×24 jam, dan melaporkan kondisi rasa aman siswa tiap bulan.',
      actionExample:
        'Contoh dilaksanakan: Memasang kotak aduan aman di area privat serta formulir lapor anonim QR-code yang diperiksa langsung oleh guru BK dan Tim TPPK setiap hari.',
    },
    waspada: {
      analysis:
        'Perangkat aturan anti-kekerasan sudah tersedia di atas kertas, tetapi edukasi pencegahan serta keberanian siswa melapor belum merata di seluruh kelas/asrama.',
      shortcoming:
        'Tim TPPK dan aturan tata tertib sudah dibentuk, namun sosialisasi pencegahan perundungan masih jarang dilakukan.',
      solution:
        'Sisipkan edukasi etika pergaulan aman dan anti-kekerasan pada kegiatan rutin kelas/asrama setiap bulan.',
      followUp:
        'Tindak lanjut: Lakukan survei rasa aman anonim siswa di pertengahan semester untuk mendeteksi titik rawan perundungan (kantin, asrama, lorong, atau media sosial).',
      actionExample:
        'Contoh dilaksanakan: Guru BK mengisi sesi 20 menit perwalian tentang batas bercanda yang sehat dan cara melapor bila melihat teman dirundung.',
    },
    optimal: {
      analysis:
        'Lingkungan yang aman, ramah anak, dan responsif menjaga kesehatan mental siswa serta mengokohkan reputasi kepercayaan masyarakat kepada lembaga.',
      shortcoming:
        'Lingkungan sekolah/pondok aman, inklusif, bebas perundungan, dan siswa percaya pada layanan pendampingan BK.',
      solution:
        'Pertahankan respons cepat terhadap laporan sekecil apa pun dan lakukan survei rasa aman tiap semester.',
      followUp:
        'Tindak lanjut: Perbarui pembekalan Tim TPPK dan pengurus OSIS/keamanan santri setiap pergantian tahun ajaran.',
      actionExample:
        'Contoh dilaksanakan: Menggelar deklarasi sekolah ramah anak bersama perwakilan OSIS/santri dan menyebarkan survei rasa aman anonim setiap akhir semester.',
    },
  },
  j1_kesehatan_karakter: {
    kritis: {
      analysis:
        'Melemahnya pembiasaan adab/ibadah dan ketidaksiapan layanan UKS mengganggu kesiapan fisik maupun moral siswa/santri, memicu tingginya absensi sakit dan pelanggaran disiplin harian.',
      shortcoming:
        'Pembiasaan akhlak/ibadah harian tidak terpantau konsisten dan ruang UKS kekurangan obat dasar, petugas piket, atau prosedur rujukan kesehatan cepat.',
      solution:
        'Aktifkan buku pantau pembiasaan adab/ibadah bersama wali kelas/musyrif dan segera lengkapi stok obat P3K dasar serta jadwal piket UKS.',
      followUp:
        'Tindak lanjut: Waka Kesiswaan/Kesantrian mengecek kelengkapan kotak P3K dan jadwal petugas UKS dalam 7 hari serta menjalin rujukan aktif dengan puskesmas setempat.',
      actionExample:
        'Contoh dilaksanakan: Mengadakan pengisian ulang seluruh kotak P3K sekolah/asrama pekan ini dan mewajibkan wali kelas/musyrif memantau ketertiban shalat berjamaah serta adab sapa pagi.',
    },
    waspada: {
      analysis:
        'Kegiatan keagamaan/karakter serta UKS sudah berjalan, tetapi sering kehilangan konsistensi saat jadwal padat dan belum didukung pemantauan kesehatan berkala.',
      shortcoming:
        'Pembiasaan karakter kadang kendur tanpa pengawasan langsung atau stok obat UKS tidak segera diisi ulang setelah habis terpakai.',
      solution:
        'Tetapkan daftar cek logistik UKS bulanan dan lakukan pembinaan karakter berbasis keteladanan serta penghargaan positif.',
      followUp:
        'Tindak lanjut: Pembina UKS memeriksa masa kedaluwarsa obat setiap awal bulan dan melaporkan tren keluhan kesehatan siswa kepada pimpinan tiap akhir bulan.',
      actionExample:
        'Contoh dilaksanakan: Bekerja sama dengan puskesmas untuk skrining kesehatan gigi/mata/gizi siswa sekali tiap semester dan memberi apresiasi kelas/kamar santri paling beradab dan bersih.',
    },
    optimal: {
      analysis:
        'Keselarasan karakter spiritual, adab pergaulan, dan kesehatan fisik siswa menjaga kesiapan prima peserta didik sepanjang hari belajar maupun aktivitas asrama.',
      shortcoming:
        'Pembiasaan ibadah/adab berjalan tertib dengan kesadaran positif dan layanan UKS sigap serta terhubung dengan layanan kesehatan mitra.',
      solution:
        'Pertahankan pembinaan berbasis teladan, kader kesehatan remaja (KKR/PMR), dan evaluasi berkala kebersihan asrama/kantin.',
      followUp:
        'Tindak lanjut: Audit kesiapan UKS serta laporan pembinaan karakter siswa sebagai bagian laporan semester kepada wali murid.',
      actionExample:
        'Contoh dilaksanakan: Memberdayakan kader kesehatan siswa (PMR/KKR) untuk edukasi perilaku hidup bersih sehat (PHBS) dan memelihara taman serta kantin sehat sekolah.',
    },
  },
  j1_perizinan_walisantri: {
    kritis: {
      analysis:
        'Lemahnya gerbang perizinan santri menimbulkan risiko keamanan serius (santri keluar tanpa sepengetahuan wali/pengasuh), sementara wali santri jarak jauh cemas karena minim kabar perkembangan anak.',
      shortcoming:
        'Santri bisa keluar area pondok atau dijemput tanpa verifikasi penjemput resmi, santri sering terlambat kembali usai libur, dan tidak ada laporan berkala ke wali santri.',
      solution:
        'Kunci akses keluar-masuk gerbang dengan buku/kartu izin resmi yang terverifikasi ke orang tua, serta wajibkan pengiriman kabar bulanan kondisi anak ke wali santri.',
      followUp:
        'Tindak lanjut: Kepala Keamanan Pondok dan Pengasuhan memeriksa catatan izin pos gerbang setiap pekan serta memastikan 100% wali santri menerima ringkasan kabar akhir bulan ini.',
      actionExample:
        'Contoh dilaksanakan: Menerbitkan Kartu Penjemput Resmi Wali Santri (berfoto/berkode), mencatat jam keluar-kembali di pos satpam, dan mewajibkan musyrif mengirim laporan mutabaah + kesehatan via grup/pesan pribadi tiap tanggal 1.',
    },
    waspada: {
      analysis:
        'Prosedur izin keluar/pulang sudah diterapkan, tetapi kedisiplinan kembali tepat waktu setelah liburan dan keteraturan pelaporan progres hafalan/ibadah ke wali santri masih sering terlambat.',
      shortcoming:
        'Sebagian santri masih menunda kembali ke asrama melebihi batas izin atau laporan bulanan ke orang tua baru dikirim jika orang tua bertanya lebih dulu.',
      solution:
        'Terapkan pengingat jadwal kembali ke pondok H-1 kepada wali santri dan gunakan template laporan bulanan ringkas agar musyrif cepat mengirimkannya.',
      followUp:
        'Tindak lanjut: Rekap persentase santri kembali tepat waktu tiap selesai masa liburan dan cek tingkat keterbacaan/respons laporan oleh wali santri.',
      actionExample:
        'Contoh dilaksanakan: Mengirim pengingat otomatis via broadcast resmi pondok H-1 sebelum batas waktu kembali dan memakai format pesan laporan bulanan 4 poin (Hafalan, Shalat, Kesehatan, Catatan Wali).',
    },
    optimal: {
      analysis:
        'Gerbang perizinan yang tertib dan komunikasi transparan ke wali santri jarak jauh membangun kepercayaan penuh orang tua terhadap keamanan dan pengasuhan pondok.',
      shortcoming:
        'Seluruh izin keluar/pulang terverifikasi aman dengan tingkat kedisiplinan kembali tinggi, dan wali santri mendapat informasi perkembangan anak secara rutin.',
      solution:
        'Pertahankan koordinasi erat antara pos keamanan, pengasuhan, dan wali kelas dalam memantau mobilitas serta kondisi santri.',
      followUp:
        'Tindak lanjut: Evaluasi masukan wali santri mengenai layanan kunjungan, perizinan, dan pelaporan melalui survei layanan tiap akhir semester.',
      actionExample:
        'Contoh dilaksanakan: Mengelola portal/rekap digital izin pulang-pergi santri yang otomatis memberi notifikasi kepada orang tua saat santri diizinkan keluar dan saat sudah kembali masuk asrama.',
    },
  },
  j1_kelelahan_santri: {
    kritis: {
      analysis:
        'Santri mengalami thermal overload (kelelahan kronis) akibat jadwal pagi–malam terlalu padat tanpa jeda tidur memadai, memicu mengantuk massal di kelas, penurunan daya ingat tahfidz, serta lonjakan sakit di UKS.',
      shortcoming:
        'Jam tidur santri kurang dari 6 jam, kegiatan pondok/ekstra kerap melewati pukul 22.30, banyak santri tertidur saat KBM, dan kunjungan UKS karena pusing/kelelahan meningkat tajam.',
      solution:
        'Segera terapkan jam padam lampu tidur wajib maksimal pukul 22.00 WIB, pangkas agenda malam non-esensial, dan jadwalkan pemeriksaan kondisi fisik santri yang sering kelelahan.',
      followUp:
        'Tindak lanjut: Pengasuhan, Waka Kurikulum, dan Pembina UKS mengaudit ulang jadwal 24 jam santri dalam 7 hari ke depan serta memantau penurunan angka tidur di kelas selama 3 pekan berturut-turut.',
      actionExample:
        'Contoh dilaksanakan: Mengeluarkan edaran pengasuhan bahwa seluruh aktivitas malam berakhir pukul 21.30 WIB, tidur wajib 22.00–04.00 WIB, serta mewajibkan istirahat siang (qailulah) 45 menit sebelum aktivitas sore.',
    },
    waspada: {
      analysis:
        'Kelelahan santri mulai muncul pada pekan padat tugas, persiapan ujian, atau agenda besar pondok sehingga fokus belajar di jam siang hingga sore mulai menurun.',
      shortcoming:
        'Jam tidur dasar rata-rata cukup, tetapi jeda pemulihan antar kegiatan masih sempit atau tugas malam/hafalan susulan sesekali menyita waktu istirahat santri.',
      solution:
        'Atur jeda transisi minimal 30–45 menit antara sekolah pagi dan kegiatan sore, serta batasi penugasan malam mendekati waktu tidur.',
      followUp:
        'Tindak lanjut: Guru piket dan musyrif merekap catatan santri mengantuk di kelas/halaqah tiap akhir pekan lalu menyesuaikannya pada rapat koordinasi sekolah–pondok.',
      actionExample:
        'Contoh dilaksanakan: Menyediakan waktu istirahat siang 13.30–14.30 tanpa kegiatan wajib dan mengalihkan olahraga/rekreasi santai tiap akhir pekan untuk menyegarkan fisik santri.',
    },
    optimal: {
      analysis:
        'Keseimbangan ritme belajar, ibadah, istirahat siang, dan tidur malam menjaga kebugaran fisik dan ketajaman mental santri sehingga daya serap pelajaran dan hafalan tetap tinggi.',
      shortcoming:
        'Waktu tidur malam 6,5–7 jam terjaga konsisten, santri tampak bugar di kelas maupun halaqah, dan angka kunjungan UKS akibat kelelahan sangat rendah.',
      solution:
        'Pertahankan disiplin jam padam lampu malam, ketersediaan waktu istirahat siang, dan pemantauan gizi serta kesehatan santri secara berkala.',
      followUp:
        'Tindak lanjut: Laksanakan survei kebugaran dan tingkat kejenuhan santri sekali tiap tengah semester sebagai sensor dini sebelum muncul beban berlebih.',
      actionExample:
        'Contoh dilaksanakan: Mempertahankan jadwal terpadu 24 jam yang menyisakan waktu tidur tenang pukul 22.00–04.00, jeda qailulah siang, dan kegiatan rihlah/eksplorasi bakat yang menyenangkan.',
    },
  },
  ic2_ketuntasan: {
    kritis: {
      analysis:
        'Sensor output IC2 mendeteksi kegagalan pemahaman massal: banyak siswa dipaksa lanjut ke materi baru padahal konsep prasyaratnya belum dikuasai, memperlebar kesenjangan nilai.',
      shortcoming:
        'Banyak siswa gagal mencapai KKTP pada materi inti karena kesulitan prasyarat tidak segera didampingi.',
      solution:
        'Hentikan pengejaran target bab sementara, petakan materi paling sulit, dan jalankan klinik remedial kelompok kecil.',
      followUp:
        'Tindak lanjut: Guru mapel menyerahkan daftar siswa belum tuntas dan jadwal klinik remedial 2 minggu ke Waka Kurikulum, lalu melakukan tes ulang ketuntasan.',
      actionExample:
        'Contoh dilaksanakan: Guru mengumpulkan 8–10 siswa yang belum tuntas pada bab inti selama 2×45 menit sepulang sekolah untuk pengulangan konsep dasar dengan latihan bertahap.',
    },
    waspada: {
      analysis:
        'Mayoritas siswa tuntas, tetapi kesulitan pada beberapa kompetensi kunci berisiko menumpuk jika guru tidak mendiagnosis lebih awal sebelum ujian sumatif.',
      shortcoming:
        'Sebagian besar siswa tuntas, namun masih ada kelompok siswa yang tertinggal di beberapa mata pelajaran inti seperti matematika atau bahasa.',
      solution:
        'Terapkan kuis diagnostik singkat di awal bab agar guru tahu bagian mana yang harus diulang sebelum ujian.',
      followUp:
        'Tindak lanjut: Bandingkan persentase ketuntasan per bab tiap tengah semester untuk menentukan mapel yang membutuhkan jam tambahan/tutor sebaya.',
      actionExample:
        'Contoh dilaksanakan: Memberikan 3 soal prasyarat di 5 menit awal bab baru; jika lebih dari 30% siswa salah, guru mengulang konsep tersebut sebelum lanjut.',
    },
    optimal: {
      analysis:
        'Akurasi sinyal pembelajaran tinggi: ketuntasan tercapai merata disertai program pengayaan agar siswa berpotensi tinggi terus terfasilitasi.',
      shortcoming:
        'Tingkat ketuntasan belajar tinggi dan siswa yang tertinggal segera terbantu lewat pendampingan terarah.',
      solution:
        'Kembangkan program pengayaan bagi siswa cepat tangkap agar potensi akademiknya terus berkembang.',
      followUp:
        'Tindak lanjut: Dokumentasikan bank materi remedial dan pengayaan per mapel untuk dipakai lintas angkatan.',
      actionExample:
        'Contoh dilaksanakan: Menyediakan tantangan proyek atau soal pendalaman olimpiade bagi siswa yang sudah tuntas di atas target KKTP.',
    },
  },
  ic2_rapor_mutu: {
    kritis: {
      analysis:
        'Tegangan referensi mutu berada jauh di bawah standar nasional: kelemahan literasi, numerasi, atau karakter belum diterjemahkan ke program dan anggaran RKAS.',
      shortcoming:
        'Indikator literasi, numerasi, atau karakter berada pada kategori rendah/merah dan belum masuk ke prioritas perbaikan RKAS.',
      solution:
        'Jadikan 2 indikator merah Rapor Pendidikan sebagai fokus utama latihan lintas mapel dan alokasikan dana pendukungnya.',
      followUp:
        'Tindak lanjut: TPMS menyusun rencana perbaikan berbasis data Rapor Pendidikan dalam 14 hari untuk dikunci sebagai program wajib dalam RKAS.',
      actionExample:
        'Contoh dilaksanakan: Tim Mutu membedah Rapor Pendidikan dalam rapat dewan guru dan mewajibkan setiap mapel menyisipkan minimal 1 soal penalaran/bacaan teks pada ulangan harian.',
    },
    waspada: {
      analysis:
        'Capaian sekolah cukup baik tetapi stagnan pada indikator penalaran tingkat tinggi (numerasi dan literasi mendalam) karena latihan kelas masih dominan hafalan.',
      shortcoming:
        'Capaian Rapor Pendidikan cukup baik pada sebagian aspek, namun numerasi atau kualitas pembelajaran masih stagnan.',
      solution:
        'Latih guru menyusun soal berbasis konteks nyata dan perkuat pembiasaan membaca pemahaman teks panjang.',
      followUp:
        'Tindak lanjut: Gelar uji coba soal literasi-numerasi internal setiap tengah semester untuk mengukur progres sebelum pelaksanaan ANBK.',
      actionExample:
        'Contoh dilaksanakan: Setiap hari Selasa dan Kamis pagi selama 10 menit siswa berlatih membaca grafik/tabel sederhana dan menarik kesimpulan bersama guru mapel.',
    },
    optimal: {
      analysis:
        'Sekolah melampaui tolok ukur mutu nasional di komponen literasi, numerasi, dan karakter, membuktikan kesinambungan antara tata kelola U1 dan pengajaran Q1.',
      shortcoming:
        'Capaian literasi, numerasi, dan kualitas pembelajaran berada di zona hijau/optimal dengan tren meningkat.',
      solution:
        'Pertahankan konsistensi mutu asesmen dan bagikan strategi sukses antarkelas.',
      followUp:
        'Tindak lanjut: Tetapkan target peningkatan baru berbasis perbandingan Rapor Pendidikan tahunan dan laporkan ke yayasan serta komite.',
      actionExample:
        'Contoh dilaksanakan: Membandingkan tren Rapor Pendidikan 2 tahun terakhir bersama komite untuk menetapkan target peningkatan baru.',
    },
  },
  ic2_supervisi: {
    kritis: {
      analysis:
        'Loop umpan balik (closed-loop feedback) dari IC2 ke U1 dan Q1 terputus: guru mengajar tanpa umpan balik konstruktif sehingga kelemahan pengelolaan kelas berulang terus-menerus.',
      shortcoming:
        'Supervisi kelas tidak berjalan atau hanya berakhir sebagai tumpukan berkas nilai tanpa pembinaan dan pengecekan ulang.',
      solution:
        'Tutup siklus supervisi dengan wajib mengadakan sesi coaching 15 menit dan kunjungan ulang dalam 3 minggu.',
      followUp:
        'Tindak lanjut: Kepala Sekolah dan Tim Supervisor menuntaskan minimal 100% sesi umpan balik pasca-observasi paling lambat H+3 setelah kunjungan kelas.',
      actionExample:
        'Contoh dilaksanakan: Kepala Sekolah menjadwalkan obrolan tindak lanjut bersama setiap guru pasca-supervisi untuk menyepakati 1 hal spesifik yang diperbaiki pada observasi berikutnya.',
    },
    waspada: {
      analysis:
        'Kegiatan observasi kelas sudah berjalan administratif, tetapi belum semua temuan perbaikan diikuti pendampingan lanjutan untuk memastikan perubahan nyata.',
      shortcoming:
        'Supervisi dilakukan sesuai jadwal, tetapi sebagian temuan perbaikan belum sempat dicek kembali keterlaksanaannya.',
      solution:
        'Libatkan guru senior sebagai pendamping sejawat agar beban tindak lanjut tidak menumpuk di Kepala Sekolah saja.',
      followUp:
        'Tindak lanjut: Cek kembali lembar tindak lanjut 1 halaman pada pekan ketiga pasca-supervisi untuk memverifikasi perbaikan praktik mengajar.',
      actionExample:
        'Contoh dilaksanakan: Membentuk tim supervisor pendamping (Kepala Sekolah + 3 guru senior) dengan lembar tindak lanjut 1 halaman yang ditinjau 3 minggu pasca-observasi.',
    },
    optimal: {
      analysis:
        'Loop umpan balik tertutup bekerja efektif: temuan kelas di Q1 langsung menjadi topik pelatihan Kombel dan dasar pembinaan mutu berkelanjutan.',
      shortcoming:
        'Siklus supervisi berjalan utuh dari observasi, umpan balik konstruktif, hingga perbaikan nyata di kelas.',
      solution:
        'Gunakan rangkuman temuan supervisi untuk merancang topik pelatihan Kombel guru semester berikutnya.',
      followUp:
        'Tindak lanjut: Kompilasi tren kekuatan dan kebutuhan pelatihan guru di akhir semester untuk program penguatan PTK tahun ajaran berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Menyusun daftar 3 kebutuhan pelatihan guru berdasarkan data nyata hasil supervisi kelas untuk dimasukkan ke program Kombel.',
    },
  },
  ic2_kelulusan: {
    kritis: {
      analysis:
        'Output akhir papan sirkuit gagal tervalidasi: tingginya risiko siswa tidak tuntas atau lulusan tanpa kesiapan arah studi/kerja akan menurunkan kepercayaan masyarakat.',
      shortcoming:
        'Ada risiko siswa tidak lulus/tinggal kelas tinggi, atau lulusan tingkat akhir belum memiliki pemetaan studi lanjut maupun kesiapan kerja.',
      solution:
        'Adakan pendampingan belajar intensif bagi siswa berisiko serta bimbingan karier/studi lanjut individual sejak awal semester.',
      followUp:
        'Tindak lanjut: Wali kelas akhir dan Guru BK memetakan kondisi akademik serta rencana lanjutan seluruh siswa kelas akhir dalam 14 hari dan melibatkan orang tua bagi siswa berisiko.',
      actionExample:
        'Contoh dilaksanakan: Guru BK dan wali kelas akhir memetakan seluruh siswa kelas akhir menjadi 3 jalur (PTN/PTS, Vokasi/Kerja, Pondok Lanjut) dan memberi bimbingan pendaftaran bertahap.',
    },
    waspada: {
      analysis:
        'Tingkat kelulusan administratif baik, tetapi sekolah belum memetakan secara sistematis kesiapan dan keterserapan alumni setelah lulus.',
      shortcoming:
        'Tingkat kelulusan baik, tetapi pelacakan alumni (tracer study) dan bimbingan pilihan jurusan/karier masih kurang sistematis.',
      solution:
        'Mulai pendataan rencana lulusan lebih awal dan adakan pameran/sosialisasi jalur studi lanjut.',
      followUp:
        'Tindak lanjut: Kirimkan formulir pelacakan alumni pada bulan ke-3 dan ke-6 pasca-kelulusan serta analisis persentase keterserapannya.',
      actionExample:
        'Contoh dilaksanakan: Mengundang alumni yang sudah kuliah atau bekerja dalam sesi bincang karier 1 jam bagi siswa kelas akhir.',
    },
    optimal: {
      analysis:
        'Kesiapan lulusan dan rekam jejak alumni yang terpantau membuktikan seluruh komponen sekolah dari tata kelola hingga pembelajaran menghasilkan output berkualitas.',
      shortcoming:
        'Tingkat kelulusan sangat tinggi dan lulusan siap melangkah ke perguruan tinggi, dunia kerja, atau jenjang lanjut dengan pemetaan jelas.',
      solution:
        'Jaga basis data alumni (tracer study) tahunan untuk memperkuat jejaring kemitraan sekolah.',
      followUp:
        'Tindak lanjut: Publikasikan rekap keterserapan alumni pada rapat komite dan jadikan alumni aktif sebagai mitra pembinaan adik kelas.',
      actionExample:
        'Contoh dilaksanakan: Mengirimkan survei pelacakan alumni 6 bulan setelah kelulusan dan menampilkannya pada profil capaian sekolah.',
    },
  },
  ic2_audit_mutu: {
    kritis: {
      analysis:
        'Tidak adanya pengujian diagnostik SPMI membuat sekolah berjalan tanpa cermin evaluasi menyeluruh: kelemahan layanan berulang setiap tahun dan keluhan orang tua/siswa tidak terdokumentasi.',
      shortcoming:
        'Audit Mutu Internal (EDS/SPMI) 8 standar tidak dilaksanakan dan tidak ada survei kepuasan layanan orang tua maupun siswa.',
      solution:
        'Aktifkan kembali Tim Penjaminan Mutu Sekolah (TPMS) untuk menjalankan EDS ringkas 8 standar serta menyebarkan survei kepuasan layanan.',
      followUp:
        'Tindak lanjut: TPMS menuntaskan tabulasi EDS & survei layanan dalam 21 hari dan menyerahkan Matriks Rencana Tindak Lanjut (RTL) kepada Kepala Sekolah untuk masuk ke RKT/RKAS.',
      actionExample:
        'Contoh dilaksanakan: TPMS membagikan angket kepuasan layanan 10 pertanyaan ke wali murid dan siswa via tautan daring serta menggelar rapat audit 8 standar selama 1 hari.',
    },
    waspada: {
      analysis:
        'Pengisian EDS dan survei kepuasan sudah berjalan di akhir tahun, tetapi dokumen tindak lanjutnya sering berhenti di arsip tanpa dikawal penyelesaiannya.',
      shortcoming:
        'Pengisian EDS/survei sudah dilakukan tetapi analisis akar masalah dan eksekusi Rencana Tindak Lanjut (RTL) belum tuntas.',
      solution:
        'Tetapkan maksimal 5 prioritas temuan audit per semester lengkap dengan PIC dan tenggat waktu di Rencana Tindak Lanjut.',
      followUp:
        'Tindak lanjut: Kepala Sekolah memeriksa keterlaksanaan poin RTL hasil Audit Mutu Internal pada rapat evaluasi tengah semester berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Memilih 3 keluhan paling banyak dari survei orang tua (misal respons izin atau kebersihan toilet) lalu menugaskan unit terkait menyelesaikannya dalam 1 bulan.',
    },
    optimal: {
      analysis:
        'Siklus Penjaminan Mutu Internal (PPEPP: Penetapan, Pelaksanaan, Evaluasi, Pengendalian, Peningkatan) berjalan utuh dan siap menghadapi akreditasi maupun audit eksternal kapan saja.',
      shortcoming:
        'Audit Mutu Internal 8 standar berjalan terjadwal tiap semester dan umpan balik pengguna layanan langsung memicu perbaikan berkelanjutan.',
      solution:
        'Pertahankan siklus audit independen lintas unit serta publikasikan capaian peningkatan mutu kepada warga sekolah dan yayasan.',
      followUp:
        'Tindak lanjut: Gunakan hasil Audit Mutu Internal akhir tahun untuk menetapkan standar target mutu baru yang lebih tinggi pada RKJM/RKT tahun berikutnya.',
      actionExample:
        'Contoh dilaksanakan: Menyusun laporan tahunan Audit Mutu Internal lengkap dengan perbandingan skor sebelum dan sesudah tindak lanjut untuk dipaparkan ke komite serta yayasan.',
    },
  },
  ic2_mutu_tahfidz_adab: {
    kritis: {
      analysis:
        'Ketiadaan evaluasi berjenjang pada hafalan, diniyah, dan kemandirian membuat lembaga tidak tahu apakah program pesantren benar-benar membentuk kompetensi santri; target kelulusan pondok menumpuk di tahun terakhir.',
      shortcoming:
        'Mayoritas santri jauh di bawah target hafalan/diniyah tanpa klinik murojaah, dan penilaian kemandirian serta akhlak asrama belum terdokumentasi.',
      solution:
        'Adakan pemetaan capaian tahfidz/diniyah per santri sekarang juga, bentuk kelompok bimbingan khusus bagi yang tertinggal, dan mulai rapor pengasuhan semesteran.',
      followUp:
        'Tindak lanjut: Koordinator Tahfidz & Pengasuhan mengevaluasi progres santri kelompok bimbingan khusus setiap 2 pekan sebelum ujian munaqasyah akhir semester.',
      actionExample:
        'Contoh dilaksanakan: Menetapkan sesi murojaah terbimbing 20 menit ba’da Subuh bagi santri yang tertinggal hafalan dan membuat lembar rapor kemandirian asrama (kebersihan diri, amanah tugas, adab).',
    },
    waspada: {
      analysis:
        'Sebagian besar santri memenuhi standar minimal, namun selisih pencapaian antar-halaqah masih lebar dan penanaman kemandirian belum merata di semua tingkatan.',
      shortcoming:
        'Evaluasi semester sudah berjalan tetapi pendampingan intensif bagi santri lambat menghafal atau pembinaan kepemimpinan organisasi santri masih bersifat musiman.',
      solution:
        'Terapkan evaluasi tengah semester untuk mendeteksi santri tertinggal lebih dini dan aktifkan mentoring kakak kelas/pengurus organisasi santri.',
      followUp:
        'Tindak lanjut: Bandingkan hasil munaqasyah tiap halaqah setiap tengah semester untuk menyamakan metode bimbingan antar-ustaz/musyrif.',
      actionExample:
        'Contoh dilaksanakan: Menggelar tasmi’ uji coba tengah semester (setengah target) sehingga santri yang belum lancar langsung didampingi tutor sebaya selama 1 bulan sebelum ujian resmi.',
    },
    optimal: {
      analysis:
        'Sensor output kepesantriannya IC2 terkalibrasi penuh: lulusan unggul dalam akademik formal sekaligus memiliki capaian tahfidz, pemahaman diniyah, dan kemandirian karakter yang kuat.',
      shortcoming:
        'Mayoritas santri tuntas target tahfidz/diniyah berjenjang, mandiri mengelola kebutuhan asrama, dan aktif dalam kepemimpinan positif santri.',
      solution:
        'Pertahankan standar munaqasyah objektif dengan penguji silang serta kembangkan jalur prestasi MTQ, musabaqah kitab, atau pengabdian masyarakat santri.',
      followUp:
        'Tindak lanjut: Dokumentasikan capaian terpadu (rapor akademik + syahadah tahfidz/diniyah + rekam jejak organisasi santri) sebagai portofolio lulusan lembaga.',
      actionExample:
        'Contoh dilaksanakan: Menggelar wisuda/tasmi’ kubro terpadu di hadapan wali santri dan menyematkan laporan perkembangan kemandirian asrama bersama rapor akhir tahun.',
    },
  },
};
