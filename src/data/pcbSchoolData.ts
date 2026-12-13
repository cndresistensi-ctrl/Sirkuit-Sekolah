import {
  AnalogyConcept,
  PcbComponent,
  PcbTrace,
  ScenarioPreset,
  SchoolProfile,
} from '../types/schoolPcb';

export const DEFAULT_SCHOOL_PROFILE: SchoolProfile = {
  schoolName: 'PPM Al Azhar Muncar',
  principalName: 'Drs. Hendra Wijaya, M.Pd.',
  academicYear: '2026/2027 · Semester Ganjil',
  level: 'Pondok Pesantren',
  vision:
    'Menjadi pesantren modern unggul pencetak generasi berkarakter islami, berprestasi dan tangguh menghadapi tantangan global.',
  missions: [
    'Mewujudkan budaya institusi pesantren modern dengan standar mutu tinggi.',
    'Menyelenggarakan pendidikan terpadu kurikulum nasional, pesantren dan internasional berkualitas.',
    'Menciptakan lingkungan pesantren berbudaya ramah dan nyaman dengan 5R (Ringkas, Rapi, Resik, Rawat, Rajin).',
    'Menanamkan nilai-nilai akidah, ubudiyah dan amaliyah ahlusunnah wal jamaah dalam kehidupan sehari-hari.',
    'Mempersiapkan santri menjadi generasi pemimpin, pembelajar shalih likulli zaman wal makan dengan merespon perkembangan teknologi dan sosial.',
  ],
  graduateProfilePillars: [
    {
      id: 'gp_karakter_aswaja',
      title: 'Berkarakter Islami, Akidah & Amaliyah Aswaja',
      measurableTarget:
        '≥ 85% santri konsisten dalam nilai akidah, ubudiyah, dan amaliyah Ahlussunnah wal Jamaah sehari-hari',
      targetScore: 85,
      huluIndicatorIds: ['u1_sinkron_pengasuh', 'vr1_asrama_dapur'],
      prosesIndicatorIds: ['q1_musyrif_asrama', 'j1_kesehatan_karakter', 'j1_iklim_aman'],
      hilirIndicatorIds: ['ic2_mutu_tahfidz_adab'],
    },
    {
      id: 'gp_terpadu_berprestasi',
      title: 'Berprestasi Akademik, Diniyah & Kurikulum Terpadu',
      measurableTarget:
        '≥ 85% santri tuntas kurikulum nasional (KKTP/Rapor Pendidikan), pesantren (Tahfidz & Diniyah), serta penguasaan bahasa',
      targetScore: 85,
      huluIndicatorIds: ['u1_rkjm', 'm1_perangkat', 'm1_diniyah_tahfidz'],
      prosesIndicatorIds: ['m1_literasi', 'm1_asesmen_formatif', 'q1_inovasi'],
      hilirIndicatorIds: ['ic2_ketuntasan', 'ic2_rapor_mutu', 'ic2_mutu_tahfidz_adab'],
    },
    {
      id: 'gp_mutu_5r',
      title: 'Budaya Pesantren Modern Standar Mutu Tinggi & 5R',
      measurableTarget:
        '≥ 85% kepatuhan tata kelola mutu tinggi, SPMI, K3, dan lingkungan ramah-nyaman berbudaya 5R (Ringkas, Rapi, Resik, Rawat, Rajin)',
      targetScore: 85,
      huluIndicatorIds: ['u1_transparansi', 'u1_kemitraan_yayasan', 'vr1_kelas', 'vr1_inventaris_aset'],
      prosesIndicatorIds: ['q1_apresiasi_tendik', 'j1_perizinan_walisantri'],
      hilirIndicatorIds: ['ic2_supervisi', 'ic2_audit_mutu'],
    },
    {
      id: 'gp_pemimpin_global',
      title: 'Pemimpin Pembelajar Shalih & Tangguh Hadapi Tantangan Global',
      measurableTarget:
        '≥ 85% santri melek teknologi/proyek sosial, bugar tanpa kelelahan kronis, aktif berorganisasi, dan siap lanjut studi',
      targetScore: 85,
      huluIndicatorIds: ['vr1_lab_ict', 'm1_proyek'],
      prosesIndicatorIds: ['j1_hadir_siswa', 'j1_ekskul', 'j1_kelelahan_santri'],
      hilirIndicatorIds: ['ic2_kelulusan'],
    },
  ],
};

export const INITIAL_PCB_COMPONENTS: PcbComponent[] = [
  {
    id: 'U1',
    partName: 'Mikrokontroler Utama (CPU)',
    packageType: 'QFP-64',
    schoolUnit: 'Kepala Sekolah, Pengasuhan & Tata Kelola',
    ledLabel: 'LED-CLK',
    electricalRole: 'Pengatur Clock & Eksekusi Kebijakan',
    analogySummary:
      'Bertindak sebagai pusat pemrosesan instruksi yang menyinkronkan ritme kerja sekolah formal dan kepengasuhan pondok 24 jam melalui rapat koordinasi, supervisi, dan keputusan strategis.',
    failureSymptom:
      'Jika clock lambat atau macet, agenda sekolah dan pondok saling bertabrakan, keputusan terlambat, dan unit lain bekerja tanpa arah yang sinkron.',
    weight: 20,
    pinout: [
      { pin: 'PIN 01 · CLK', functionLabel: 'Jadwal & Kalender Akademik' },
      { pin: 'PIN 02 · CTRL', functionLabel: 'SK Pembagian Tugas & Kebijakan' },
      { pin: 'PIN 03 · BUS', functionLabel: 'Koordinasi Wakil Kepala Sekolah' },
      { pin: 'PIN 04 · RST', functionLabel: 'Penanganan Krisis & Eskalasi' },
      { pin: 'PIN 05 · REG', functionLabel: 'Sinergi Yayasan & Kepatuhan Akreditasi' },
      { pin: 'PIN 06 · PND', functionLabel: 'Sinkronisasi Sekolah & Kepengasuhan 24 Jam' },
    ],
    position: { x: 345, y: 185, w: 230, h: 155 },
    indicators: [
      {
        id: 'u1_rkjm',
        code: 'U1-A',
        componentId: 'U1',
        name: 'Keterlaksanaan Program Kerja (RKJM/RKT)',
        description: 'Persentase program kerja tahunan sekolah yang berjalan tepat waktu sesuai kalender akademik.',
        formula: '(Program terlaksana tepat waktu ÷ Total program RKT semester) × 100%',
        evidence: 'Dokumen RKT/RKJM, kalender akademik, notulen rapat evaluasi bulanan, daftar hadir kegiatan.',
        pcbMetricAnalogy: 'Clock Synchronization — menjaga seluruh unit bekerja pada siklus instruksi yang seragam tanpa penumpukan antrean.',
        concreteExample: 'Contoh: Sekolah merencanakan 20 program pada RKT semester ganjil (seperti MPLS, PTS, workshop guru, dan gelar karya). Sebanyak 17 program berjalan tepat jadwal dan 3 bergeser minggu, sehingga capaian = (17 ÷ 20) × 100% = 85%.',
        rubric: {
          optimal: '≥ 80% program berjalan sesuai jadwal tanpa penundaan beruntun',
          waspada: '60–79% terlaksana, sebagian program bertumpuk di akhir semester',
          kritis: '< 60% terlaksana, banyak agenda mendadak atau dibatalkan',
        },
        value: 86,
        target: 85,
        unit: '%',
        actionAdvice: 'Lakukan rapat tinjauan bulanan berbasis daftar periksa target per wakil kepala sekolah.',
      },
      {
        id: 'u1_transparansi',
        code: 'U1-B',
        componentId: 'U1',
        name: 'Transparansi Tata Kelola & SOP',
        description: 'Kejelasan pembagian tugas, alur surat-menyurat, dan keterbukaan informasi program serta anggaran.',
        formula: '(Jumlah unit/layanan ber-SOP jelas & dipublikasikan ÷ Total layanan inti sekolah) × 100%',
        evidence: 'SK Pembagian Tugas Guru, bagan struktur organisasi, papan informasi RKAS, dokumen SOP layanan.',
        pcbMetricAnalogy: 'Bus Addressing — memastikan setiap paket perintah tahu persis alamat tujuan dan penanggung jawabnya.',
        concreteExample: 'Contoh: Dari 8 layanan inti sekolah (PPDB, mutasi, legalisir, izin kegiatan, pengadaan sarpras, cuti guru, pengaduan, peminjaman ruang), 7 layanan memiliki SOP tertulis dan jadwal terbuka → (7 ÷ 8) × 100% = 88%.',
        rubric: {
          optimal: '≥ 80% alur tugas & anggaran terdokumentasi dan mudah diakses warga sekolah',
          waspada: '60–79% berjalan tetapi masih ada tumpang tindih kewenangan antar tim',
          kritis: '< 60% tidak ada SOP tertulis, keputusan sering membingungkan pelaksana',
        },
        value: 88,
        target: 85,
        unit: '%',
        actionAdvice: 'Publikasikan SOP layanan sekolah dan papan jadwal kegiatan secara terbuka kepada guru serta komite.',
      },
      {
        id: 'u1_iklim_kerja',
        code: 'U1-C',
        componentId: 'U1',
        name: 'Indeks Kepuasan & Iklim Kerja Staf',
        description: 'Skor kenyamanan kerja, kejelasan arahan pimpinan, dan keadilan beban tugas menurut guru dan tendik.',
        formula: 'Rata-rata skor survei anonim guru & tendik pada skala 0–100 per semester',
        evidence: 'Rekap hasil kuesioner iklim kerja guru/tendik dan catatan forum aspirasi dewan guru.',
        pcbMetricAnalogy: 'Impedance Matching — kesesuaian sinyal pimpinan dengan kapasitas penerima agar tidak menimbulkan panas berlebih.',
        concreteExample: 'Contoh: Dari 40 guru dan staf TU yang mengisi survei 5 pertanyaan (skala 1–5), total skor rata-rata adalah 4,1 dari 5 → (4,1 ÷ 5) × 100 = 82 poin.',
        rubric: {
          optimal: '≥ 80 poin — komunikasi terbuka, guru merasa didukung dan dihargai',
          waspada: '60–79 poin — mulai muncul keluhan miskomunikasi atau beban tidak merata',
          kritis: '< 60 poin — konflik internal tinggi dan penurunan motivasi kerja tim',
        },
        value: 82,
        target: 80,
        unit: 'poin',
        actionAdvice: 'Adakan forum dialog dua arah rutin untuk menyerap kendala operasional di tingkat kelas.',
      },
      {
        id: 'u1_respons',
        code: 'U1-D',
        componentId: 'U1',
        name: 'Kecepatan Respons Kebijakan & Masalah',
        description: 'Ketepatan waktu pimpinan dalam merespons laporan kendala mendesak dari guru, siswa, atau orang tua.',
        formula: '(Laporan kendala ditangani ≤ 48 jam ÷ Total laporan mendesak masuk) × 100',
        evidence: 'Buku log kendala harian, disposisi surat masuk, riwayat tindak lanjut aduan sekolah.',
        pcbMetricAnalogy: 'Interrupt Latency — seberapa cepat CPU menangani sinyal darurat (IRQ) sebelum memicu gangguan sistem.',
        concreteExample: 'Contoh: Sepanjang satu triwulan masuk 25 laporan mendesak (atap bocor, konflik jadwal, pengajuan dana lomba). Sebanyak 21 ditindaklanjuti dalam ≤ 2 hari kerja → (21 ÷ 25) × 100 = 84 poin.',
        rubric: {
          optimal: '≥ 80 poin — mayoritas kendala operasional ditangani ≤ 48 jam',
          waspada: '60–79 poin — penyelesaian sering menunggu rapat besar sehingga tertunda',
          kritis: '< 60 poin — laporan menumpuk tanpa kepastian keputusan berpekan-pekan',
        },
        value: 84,
        target: 80,
        unit: 'poin',
        actionAdvice: 'Tetapkan batas waktu penyelesaian (SLA) maksimal 48 jam untuk kendala sarana atau kesiswaan.',
      },
      {
        id: 'u1_kemitraan_yayasan',
        code: 'U1-E',
        componentId: 'U1',
        name: 'Sinergi Yayasan, Komite & Kepatuhan Akreditasi',
        description:
          'Keselarasan program lembaga dengan arahan yayasan/pengasuh, peran aktif komite sekolah, serta kesiapan dokumen 8 Standar Akreditasi (BAN-PDM) dan regulasi.',
        formula:
          '(Standar akreditasi & berita acara koordinasi yayasan-komite terpenuhi ÷ Total komponen tata kelola) × 100%',
        evidence:
          'Notulen rapat berkala yayasan/komite, bundel bukti fisik 8 SNP akreditasi, dokumen izin operasional & SK kepengurusan sah.',
        pcbMetricAnalogy:
          'Bus Protocol & Compliance — menjaga sinyal kendali internal selaras dengan standar regulasi eksternal dan arah strategis yayasan.',
        concreteExample:
          'Contoh: Dari 20 item kelengkapan dokumen akreditasi dan jadwal koordinasi triwulanan yayasan-komite, sebanyak 17 item lengkap terarsip rapi dan sinkron → (17 ÷ 20) × 100% = 85%.',
        rubric: {
          optimal:
            '≥ 80% koordinasi yayasan-komite harmonis dan arsip akreditasi siap diaudit kapan saja',
          waspada:
            '60–79% koordinasi berjalan insidental dan dokumen akreditasi baru dikebut saat visitasi',
          kritis:
            '< 60% terjadi miskomunikasi kebijakan dengan yayasan/komite atau dokumen legal/akreditasi kedaluwarsa',
        },
        value: 85,
        target: 85,
        unit: '%',
        actionAdvice:
          'Jadwalkan sinkronisasi triwulanan bersama yayasan/komite dan rapikan arsip bukti 8 standar akreditasi setiap semester.',
      },
      {
        id: 'u1_sinkron_pengasuh',
        code: 'U1-F',
        componentId: 'U1',
        name: 'Tata Kelola Kepengasuhan 24 Jam & Sinergi Sekolah–Pondok',
        description:
          'Keterpaduan kebijakan, kalender kegiatan, dan alur instruksi antara manajemen sekolah formal (pagi) dengan unit kepengasuhan asrama/pondok (sore–malam).',
        formula:
          '(Rapat koordinasi rutin sekolah–pondok terlaksana + kesesuaian kalender kegiatan tanpa bentrok ÷ Total agenda terpadu) × 100%',
        evidence:
          'Kalender terpadu sekolah & pesantren, notulen rapat mingguan Kepala Sekolah–Kepala Pondok–Kepala Asrama, buku tata tertib terintegrasi.',
        pcbMetricAnalogy:
          'Dual-Core Synchronization — menyatukan dua inti kendali (Sekolah Pagi & Asrama 24 Jam) pada satu jalur sinyal agar santri tidak menerima aturan ganda.',
        concreteExample:
          'Contoh: Dari 24 agenda bulanan dan aturan pembinaan santri antara sekolah formal dan kepesantriannya, sebanyak 21 agenda tersinkron tanpa bentrok jadwal maupun aturan → (21 ÷ 24) × 100% ≈ 88%.',
        rubric: {
          optimal:
            '≥ 80% sekolah dan pondok bekerja dalam satu komando kalender terpadu tanpa tumpang tindih kebijakan',
          waspada:
            '60–79% koordinasi kadang terlambat sehingga agenda sekolah mendadak bentrok dengan acara pondok',
          kritis:
            '< 60% muncul dualisme kebijakan antara sekolah formal dan pengasuhan asrama yang membingungkan santri maupun guru',
        },
        value: 86,
        target: 85,
        unit: '%',
        actionAdvice:
          'Selenggarakan rapat sinkronisasi mingguan Kepala Sekolah bersama Pengasuh/Kepala Asrama dan satukan kalender akademik-kepesantriannya.',
      },
    ],
  },
  {
    id: 'VR1',
    partName: 'Regulator Daya (Voltage Regulator)',
    packageType: 'TO-220 + Cap',
    schoolUnit: 'Keuangan, Sarpras & Asrama',
    ledLabel: 'LED-5V',
    electricalRole: 'Penstabil Tegangan & Suplai Daya',
    analogySummary:
      'Menyalurkan daya listrik yang stabil ke seluruh komponen sekolah dan asrama agar tidak terjadi drop tegangan (kekurangan dana/fasilitas) atau gangguan layanan santri.',
    failureSymptom:
      'Tegangan tidak stabil memicu brownout: fasilitas kelas dan kamar asrama rusak, dapur gizi terganggu, honor tersendat, dan praktik belajar berhenti.',
    weight: 18,
    pinout: [
      { pin: 'VIN · BOS', functionLabel: 'Penerimaan Dana BOS & Komite' },
      { pin: 'VOUT · 5V', functionLabel: 'Belanja Operasional & Honor' },
      { pin: 'CAP · RES', functionLabel: 'Dana Pemeliharaan Sarpras' },
      { pin: 'GND · AUD', functionLabel: 'Pelaporan SPJ & Audit Transparan' },
      { pin: 'FUSE · K3', functionLabel: 'Inventaris Aset, K3, Listrik & Air' },
      { pin: 'LOD · ASR', functionLabel: 'Kelayakan Asrama, MCK & Dapur Gizi' },
    ],
    position: { x: 55, y: 55, w: 205, h: 145 },
    indicators: [
      {
        id: 'vr1_serapan',
        code: 'VR1-A',
        componentId: 'VR1',
        name: 'Ketepatan Serapan & Pelaporan RKAS',
        description: 'Kesesuaian realisasi belanja BOS/komite terhadap rencana kebutuhan serta ketepatan pelaporan SPJ.',
        formula: '(Realisasi belanja sesuai pos RKAS & ber-SPJ valid ÷ Pagu rencana periode) × 100%',
        evidence: 'Aplikasi ARKAS/RKAS, buku kas umum, kwitansi transaksi sah, berita acara pemeriksaan kas.',
        pcbMetricAnalogy: 'Voltage Regulation — memastikan output daya tepat 5.0V tanpa drop (serapan macet) atau overvoltage (belanja melenceng).',
        concreteExample: 'Contoh: Pagu RKAS triwulan II sebesar Rp120 juta; terserap tepat pos kegiatan Rp106,8 juta lengkap dengan bukti SPJ tepat tanggal → (106,8 ÷ 120) × 100% = 89%.',
        rubric: {
          optimal: '≥ 80% serapan tepat jadwal dengan bukti SPJ tertib dan sah',
          waspada: '60–79% serapan tertahan atau revisi RKAS terlalu sering',
          kritis: '< 60% dana mengendap atau banyak catatan temuan kelengkapan SPJ',
        },
        value: 89,
        target: 85,
        unit: '%',
        actionAdvice: 'Susun jadwal pencairan per triwulan dan verifikasi bukti pengeluaran setiap akhir bulan.',
      },
      {
        id: 'vr1_kelas',
        code: 'VR1-B',
        componentId: 'VR1',
        name: 'Kelaikan Ruang Kelas & Sanitasi',
        description: 'Persentase ruang belajar, meja-kursi, pencahayaan, ventilasi, dan toilet siswa dalam kondisi layak.',
        formula: '(Jumlah ruang kelas & toilet kondisi baik/layak ÷ Total ruang tersedia) × 100%',
        evidence: 'Kartu inventaris ruangan (KIR), checklist inspeksi kebersihan & fisik bulanan sarpras.',
        pcbMetricAnalogy: 'Thermal Stability — ruangan yang pengap, bocor, atau lampunya mati menurunkan daya tahan kerja siswa dan guru.',
        concreteExample: 'Contoh: Sekolah memiliki 18 ruang kelas dan 6 unit toilet (24 ruang). Sebanyak 19 ruang berfungsi baik tanpa kebocoran/kerusakan berat → (19 ÷ 24) × 100% ≈ 79%.',
        rubric: {
          optimal: '≥ 80% ruang kelas terang, bersih, aman, dan toilet berfungsi baik',
          waspada: '60–79% ada kerusakan ringan (kipas, engsel, cat, keran) yang belum diperbaiki',
          kritis: '< 60% ada ruang rusak berat, atap bocor, atau sanitasi tidak layak pakai',
        },
        value: 78,
        target: 85,
        unit: '%',
        actionAdvice: 'Prioritaskan alokasi pemeliharaan ringan sebelum kerusakan membesar pada ruang kelas inti.',
      },
      {
        id: 'vr1_lab_ict',
        code: 'VR1-C',
        componentId: 'VR1',
        name: 'Kesiapan Perangkat Lab & Jaringan Internet',
        description: 'Ketersediaan alat praktik IPA/komputer, proyektor kelas, dan kestabilan koneksi internet belajar.',
        formula: '(Perangkat praktik & titik akses internet aktif ÷ Total kebutuhan standar kelas) × 100%',
        evidence: 'Daftar inventaris lab & TIK, log perbaikan perangkat, hasil uji kecepatan Wi-Fi sekolah.',
        pcbMetricAnalogy: 'Power Rail Capacity — perangkat praktik dan internet yang lambat membuat modul pembelajaran digital gagal berjalan.',
        concreteExample: 'Contoh: Sekolah membutuhkan 30 unit perangkat komputer lab dan 12 proyektor (42 unit). Yang berfungsi siap pakai ada 31 unit → (31 ÷ 42) × 100% ≈ 74%.',
        rubric: {
          optimal: '≥ 80% alat praktik dan internet siap dipakai kapan saja tanpa antre panjang',
          waspada: '60–79% beberapa proyektor redup, alat praktik kurang, atau Wi-Fi sering putus',
          kritis: '< 60% praktikum tidak dapat berjalan karena alat rusak atau internet mati',
        },
        value: 74,
        target: 80,
        unit: '%',
        actionAdvice: 'Lakukan inventarisasi alat praktik rusak dan jadwalkan peremajaan bertahap per semester.',
      },
      {
        id: 'vr1_cadangan',
        code: 'VR1-D',
        componentId: 'VR1',
        name: 'Kesiapan Dana Pemeliharaan Darurat',
        description: 'Kecukupan pos cadangan pemeliharaan mendadak agar perbaikan kecil tidak menunggu semester depan.',
        formula: '(Pos anggaran pemeliharaan tersedia ÷ Standar kebutuhan pemeliharaan rutin) × 100%',
        evidence: 'Rincian pos belanja pemeliharaan pada RKAS dan catatan waktu perbaikan darurat.',
        pcbMetricAnalogy: 'Decoupling Capacitor — menyimpan cadangan muatan sesaat untuk meredam lonjakan kebutuhan mendadak.',
        concreteExample: 'Contoh: Standar cadangan pemeliharaan ringan semester ditetapkan Rp15 juta, dan sekolah mengalokasikan Rp12 juta pada RKAS → (12 ÷ 15) × 100% = 80%.',
        rubric: {
          optimal: '≥ 80% cadangan memadai; perbaikan listrik, air, atau kunci selesai dalam 1–2 hari',
          waspada: '60–79% dana terbatas sehingga harus menunda perbaikan non-darurat',
          kritis: '< 60% tidak ada alokasi cadangan; kerusakan dibiarkan berbulan-bulan',
        },
        value: 80,
        target: 75,
        unit: '%',
        actionAdvice: 'Sisihkan pos pemeliharaan rutin minimal 10% dari pagu operasional non-rutin.',
      },
      {
        id: 'vr1_inventaris_aset',
        code: 'VR1-E',
        componentId: 'VR1',
        name: 'Ketertiban Inventaris Aset, K3 & Utilitas (Listrik/Air)',
        description:
          'Keteraturan pencatatan barang inventaris (KIB/KIR), kesiapan peralatan keselamatan kerja (APAR, P3K, jalur evakuasi), serta keandalan listrik dan air bersih.',
        formula:
          '(Unit inventaris terlabeli + perlengkapan K3 aktif + utilitas listrik/air stabil ÷ Total titik cek) × 100%',
        evidence:
          'Buku Induk Inventaris/KIB & KIR tiap ruang, kartu cek masa berlaku APAR, denah evakuasi, dan log pemeliharaan genset/pompa air.',
        pcbMetricAnalogy:
          'Thermal Fuse & Grounding — pengaman fisik terhadap gangguan kelistrikan, krisis air, dan risiko kecelakaan lingkungan belajar.',
        concreteExample:
          'Contoh: Dari 50 titik pengecekan aset, label barang, APAR/P3K, panel listrik aman, dan pasokan air bersih kelas/asrama, sebanyak 41 titik memenuhi standar → (41 ÷ 50) × 100% = 82%.',
        rubric: {
          optimal:
            '≥ 80% aset tercatat rapi, APAR/P3K siap pakai, dan listrik/air bersih stabil sepanjang hari',
          waspada:
            '60–79% sebagian aset belum berlabel kode atau air/listrik sesekali terganggu tanpa cadangan cepat',
          kritis:
            '< 60% data inventaris kacau, tidak ada alat keselamatan K3 layak, atau sering krisis air/listrik',
        },
        value: 82,
        target: 85,
        unit: '%',
        actionAdvice:
          'Lakukan pelabelan inventaris tahunan, cek berkala APAR/instalasi listrik, dan siapkan cadangan tandon air/genset.',
      },
      {
        id: 'vr1_asrama_dapur',
        code: 'VR1-F',
        componentId: 'VR1',
        name: 'Kelayakan Asrama Santri, MCK & Dapur Gizi',
        description:
          'Kewajaran kepadatan kamar asrama, sirkulasi udara & kebersihan tempat tidur, kecukupan bilik MCK/air, serta higienitas dapur dan kecukupan gizi makan santri.',
        formula:
          '(Skor kelayakan kamar & MCK asrama + skor kebersihan dapur & ketepatan gizi makan santri ÷ 2)',
        evidence:
          'Data kapasitas kamar asrama vs jumlah santri, checklist kebersihan kamar & MCK mingguan, menu gizi terjadwal, inspeksi higienitas dapur.',
        pcbMetricAnalogy:
          'Base Power & Cooling — ketahanan fisik santri selama 24 jam bergantung pada kenyamanan istirahat asrama, kecukupan air MCK, dan asupan gizi dapur.',
        concreteExample:
          'Contoh: Dari 20 kamar asrama & blok MCK, 17 blok bersih/tidak overkapasitas (85%), dan standar menu gizi serta higienitas dapur mencapai 81% → rata-rata 83%.',
        rubric: {
          optimal:
            '≥ 80% kamar tidak padat berlebih, MCK bersih/air lancar, dan makanan santri higienis bergizi tepat waktu',
          waspada:
            '60–79% beberapa kamar mulai padat atau antrean MCK panjang saat pagi dan variasi menu dapur kurang terjaga',
          kritis:
            '< 60% asrama kumuh/overkapasitas, MCK bermasalah, atau keluhan higienitas dan keterlambatan makan santri',
        },
        value: 83,
        target: 85,
        unit: '%',
        actionAdvice:
          'Terapkan inspeksi kebersihan asrama-MCK mingguan, jaga rasio penghuni kamar, dan evaluasi menu serta kebersihan dapur tiap bulan.',
      },
    ],
  },
  {
    id: 'M1',
    partName: 'Modul Memori (Flash & RAM)',
    packageType: 'SO-DIMM / SPI',
    schoolUnit: 'Kurikulum Formal, Diniyah & Data',
    ledLabel: 'LED-MEM',
    electricalRole: 'Penyimpanan Instruksi & Integritas Data',
    analogySummary:
      'Menyimpan seluruh instruksi kurikulum formal dan kepesantriannya (Diniyah/Tahfidz), koleksi perpustakaan, serta basis data akademik siswa (Dapodik & EMIS) tanpa korupsi data.',
    failureSymptom:
      'Data korup atau memori bertumpuk membuat jadwal sekolah-diniyah bentrok, modul tidak seragam, nilai terlambat diinput, dan hafalan tidak tercatat rapi.',
    weight: 16,
    pinout: [
      { pin: 'ROM · KUR', functionLabel: 'KOSP & Perangkat Ajar' },
      { pin: 'RAM · LMS', functionLabel: 'Akses Perpustakaan & Materi Harian' },
      { pin: 'ECC · DAT', functionLabel: 'Validitas Dapodik & E-Rapor' },
      { pin: 'CLK · P5', functionLabel: 'Jadwal Proyek Kokurikuler' },
      { pin: 'ROM · ARC', functionLabel: 'Bank Soal, Kisi-Kisi & Arsip Digital' },
      { pin: 'DIN · THF', functionLabel: 'Kurikulum Diniyah, Tahfidz & Bahasa' },
    ],
    position: { x: 660, y: 55, w: 205, h: 145 },
    indicators: [
      {
        id: 'm1_perangkat',
        code: 'M1-A',
        componentId: 'M1',
        name: 'Kelengkapan Modul Ajar & ATP Guru',
        description: 'Persentase mata pelajaran/guru yang menyusun Alur Tujuan Pembelajaran dan modul ajar mutakhir.',
        formula: '(Jumlah guru dengan perangkat ajar lengkap & terverifikasi ÷ Total guru) × 100%',
        evidence: 'Dokumen Kurikulum Satuan Pendidikan (KOSP), folder/LMS modul ajar, lembar telaah kurikulum.',
        pcbMetricAnalogy: 'Firmware Integrity — modul ajar yang lengkap memastikan instruksi pembelajaran konsisten di setiap kelas.',
        concreteExample: 'Contoh: Dari 40 guru pengampu mata pelajaran, 36 guru telah mengunggah ATP, modul ajar, dan instrumen asesmen sebelum pekan pertama → (36 ÷ 40) × 100% = 90%.',
        rubric: {
          optimal: '≥ 80% guru memiliki modul ajar mutakhir dan terdokumentasi di arsip sekolah',
          waspada: '60–79% sebagian guru masih menyusul di tengah semester',
          kritis: '< 60% mengajar tanpa rencana tertulis atau masih memakai berkas lama yang tidak relevan',
        },
        value: 90,
        target: 85,
        unit: '%',
        actionAdvice: 'Gunakan repositori bersama tingkat MGMP sekolah agar guru saling melengkapi perangkat ajar.',
      },
      {
        id: 'm1_proyek',
        code: 'M1-B',
        componentId: 'M1',
        name: 'Keterlaksanaan Proyek Kokurikuler',
        description: 'Tingkat ketuntasan pelaksanaan proyek penguatan karakter dan pembelajaran kolaboratif lintas mapel.',
        formula: '(Tahapan proyek terlaksana sesuai rubrik ÷ Total tahapan proyek terjadwal) × 100%',
        evidence: 'Modul proyek, jadwal fasilitasi koordinator, portofolio karya siswa, rapor proyek.',
        pcbMetricAnalogy: 'Co-Processing Thread — jalur pemrosesan paralel yang melatih keterampilan kolaborasi di luar jam teori.',
        concreteExample: 'Contoh: Target semester menetapkan 3 tema proyek di 6 jenjang/tingkat (18 unit kegiatan), 15 kegiatan tuntas lengkap dengan asesmen karya → (15 ÷ 18) × 100% ≈ 83%.',
        rubric: {
          optimal: '≥ 80% proyek berjalan terstruktur dengan pendampingan aktif dan asesmen jelas',
          waspada: '60–79% proyek berjalan sekadar formalitas di minggu terakhir',
          kritis: '< 60% proyek terhambat oleh bentrok jadwal dan kurangnya koordinasi tim',
        },
        value: 83,
        target: 80,
        unit: '%',
        actionAdvice: 'Integrasikan tema proyek dengan jadwal blok mingguan agar tidak membebani jam tatap muka.',
      },
      {
        id: 'm1_literasi',
        code: 'M1-C',
        componentId: 'M1',
        name: 'Pemanfaatan Perpustakaan & Bahan Ajar Digital',
        description: 'Tingkat keaktifan kunjungan literasi, peminjaman buku, serta pemanfaatan bahan ajar digital oleh siswa.',
        formula: '(Siswa aktif meminjam/mengakses sumber belajar per bulan ÷ Total siswa) × 100%',
        evidence: 'Buku registrasi kunjungan/sirkulasi perpustakaan, statistik akses repositori digital sekolah.',
        pcbMetricAnalogy: 'Memory Bandwidth — seberapa cepat dan sering komponen lain membaca referensi dari penyimpanan pusat.',
        concreteExample: 'Contoh: Dari 500 siswa, tercatat rata-rata 360 siswa aktif meminjam buku fisik atau mengakses bahan bacaan digital dalam satu bulan → (360 ÷ 500) × 100% = 72%.',
        rubric: {
          optimal: '≥ 80% siswa memanfaatkan koleksi bacaan dan perpustakaan hidup sebagai pusat belajar',
          waspada: '60–79% kunjungan hanya ramai saat tugas tertentu dari guru',
          kritis: '< 60% perpustakaan pasif, koleksi usang, dan minim program literasi terjadwal',
        },
        value: 72,
        target: 80,
        unit: '%',
        actionAdvice: 'Jadwalkan 15 menit literasi terstruktur dan perbarui koleksi bacaan sesuai minat siswa.',
      },
      {
        id: 'm1_dapodik',
        code: 'M1-D',
        componentId: 'M1',
        name: 'Akurasi & Ketepatan Sinkronisasi Data',
        description: 'Validitas data pokok siswa, rombel, PTK, serta ketepatan waktu pengisian e-Rapor dan Dapodik.',
        formula: '(Data valid tanpa residu/anomali ÷ Total entitas data siswa & PTK) × 100%',
        evidence: 'Status validasi Dapodik (0 invalid), verifikasi NISN, rekap ketepatan input nilai e-Rapor.',
        pcbMetricAnalogy: 'Error-Correcting Code (ECC) — memastikan data administrasi bebas galat agar tidak merusak pelaporan resmi.',
        concreteExample: 'Contoh: Dari 540 entitas data siswa dan PTK di Dapodik serta nilai rapor semester, 508 data bersih tanpa residu NIK/NISN atau keterlambatan → (508 ÷ 540) × 100% ≈ 94%.',
        rubric: {
          optimal: '≥ 80% data sinkron tepat waktu dengan tingkat residu kesalahan minimal',
          waspada: '60–79% sinkronisasi sering mepet tenggat dan butuh revisi berulang',
          kritis: '< 60% banyak data ganda, NISN bermasalah, atau rapor tertahan',
        },
        value: 94,
        target: 90,
        unit: '%',
        actionAdvice: 'Terapkan verifikasi silang antara wali kelas dan operator sebelum batas waktu sinkronisasi.',
      },
      {
        id: 'm1_asesmen_formatif',
        code: 'M1-E',
        componentId: 'M1',
        name: 'Kualitas Bank Soal, Asesmen Formatif & Arsip Digital',
        description:
          'Ketersediaan kisi-kisi, butir soal bernalar (literasi-numerasi/HOTS), penerapan asesmen formatif di tengah belajar, dan pengarsipan nilai serta ijazah digital.',
        formula:
          '(Mapel memiliki kisi-kisi, rubrik asesmen formatif & arsip nilai digital tertib ÷ Total mapel) × 100%',
        evidence:
          'Kisi-kisi & kartu soal PAS/PAT, telaah soal oleh tim kurikulum, sampel asesmen formatif kelas, dan cadangan arsip nilai/ijazah di cloud.',
        pcbMetricAnalogy:
          'Checksum & Non-Volatile Backup — memvalidasi keakuratan pengukuran belajar dan menjamin arsip penting tersimpan aman permanen.',
        concreteExample:
          'Contoh: Dari 16 mata pelajaran inti, sebanyak 13 mapel sudah memiliki kisi-kisi soal penalaran, rubrik asesmen formatif, dan cadangan arsip nilai digital → (13 ÷ 16) × 100% ≈ 81%.',
        rubric: {
          optimal:
            '≥ 80% asesmen menguji pemahaman mendalam dan seluruh arsip akademik terdokumentasi aman',
          waspada:
            '60–79% soal masih didominasi hafalan atau arsip nilai hanya tersimpan di laptop masing-masing guru',
          kritis:
            '< 60% ulangan tanpa kisi-kisi/telaah soal dan arsip nilai serta dokumen kelulusan berisiko hilang',
        },
        value: 81,
        target: 85,
        unit: '%',
        actionAdvice:
          'Wajibkan telaah kisi-kisi soal sebelum ujian dan simpan salinan arsip nilai serta ijazah di penyimpanan terpusat.',
      },
      {
        id: 'm1_diniyah_tahfidz',
        code: 'M1-F',
        componentId: 'M1',
        name: 'Sinkronisasi Kurikulum Diniyah, Tahfidz & Bahasa Asing',
        description:
          'Keterpaduan silabus dan jadwal pelajaran umum pagi dengan kurikulum Diniyah/Kitab Kuning, halaqah Tahfidz Al-Qur’an, serta pembiasaan Bahasa Arab/Inggris agar seimbang dan tidak memicu kejenuhan santri.',
        formula:
          '(Kelas/halaqah memiliki silabus terintegrasi, buku mutabaah & jadwal seimbang ÷ Total rombel/halaqah) × 100%',
        evidence:
          'Dokumen kurikulum terpadu sekolah–pesantren, jadwal halaqah tahfidz & kelas diniyah, buku mutabaah setoran hafalan dan bahasa.',
        pcbMetricAnalogy:
          'Dual-Bank Memory Mapping — memetakan alamat memori kurikulum umum dan kepesantriannya tanpa tumpang tindih atau kebanjiran beban belajar.',
        concreteExample:
          'Contoh: Dari 18 rombel/halaqah Diniyah dan Tahfidz, sebanyak 15 kelompok berjalan tertib sesuai silabus berjenjang dan buku mutabaah terisi konsisten → (15 ÷ 18) × 100% ≈ 83%.',
        rubric: {
          optimal:
            '≥ 80% materi umum, Diniyah, Tahfidz, dan bahasa terintegrasi proporsional dengan progres mutabaah terpantau',
          waspada:
            '60–79% silabus Diniyah/Tahfidz berjalan tetapi sering bertabrakan dengan jam persiapan ujian atau tugas sekolah formal',
          kritis:
            '< 60% tidak ada silabus Diniyah/Tahfidz berjenjang, buku mutabaah macet, dan santri kelelahan akibat beban jam menumpuk',
        },
        value: 83,
        target: 85,
        unit: '%',
        actionAdvice:
          'Integrasikan kalender ujian sekolah dan munaqasyah pondok sejak awal semester serta pantau buku mutabaah tiap pekan.',
      },
    ],
  },
  {
    id: 'Q1',
    partName: 'Array Driver / Penguat Daya',
    packageType: 'MOSFET-Array',
    schoolUnit: 'Guru, Musyrif Asrama & Tendik',
    ledLabel: 'LED-DRV',
    electricalRole: 'Penguat Sinyal Kurikulum ke Kelas',
    analogySummary:
      'Mengubah instruksi kurikulum berdaya rendah menjadi energi pembelajaran dan pengasuhan nyata melalui kompetensi guru, ketangguhan musyrif asrama 24 jam, serta apresiasi tenaga kependidikan.',
    failureSymptom:
      'Overheating atau drop arus pada driver menyebabkan jam kosong, metode mengajar monoton, kelelahan guru/musyrif, dan melemahnya motivasi staf pendukung.',
    weight: 20,
    pinout: [
      { pin: 'GATE · PED', functionLabel: 'Kompetensi Pedagogik & Metode' },
      { pin: 'DRN · HDR', functionLabel: 'Kehadiran & Disiplin Mengajar' },
      { pin: 'SRC · RAS', functionLabel: 'Beban Jam & Rasio Guru-Siswa' },
      { pin: 'THM · KKG', functionLabel: 'Pelatihan & Komunitas Belajar' },
      { pin: 'BIAS · TDK', functionLabel: 'Apresiasi & Kesejahteraan Tendik' },
      { pin: 'ASY · MSR', functionLabel: 'Rasio, Piket & Pembinaan Musyrif Asrama' },
    ],
    position: { x: 55, y: 360, w: 205, h: 145 },
    indicators: [
      {
        id: 'q1_hadir',
        code: 'Q1-A',
        componentId: 'Q1',
        name: 'Tingkat Kehadiran Mengajar Guru',
        description: 'Persentase jam pelajaran tatap muka yang terlaksana penuh dengan kehadiran guru atau pengganti terstruktur.',
        formula: '(Jam mengajar terlaksana penuh ÷ Total jam pelajaran terjadwal) × 100%',
        evidence: 'Rekap presensi harian guru, jurnal kelas, buku catatan guru piket.',
        pcbMetricAnalogy: 'Duty Cycle Output — menentukan apakah daya pembelajaran benar-benar tersalurkan ke kelas tanpa jeda kosong.',
        concreteExample: 'Contoh: Dalam 1 bulan terdapat 1.600 jam pelajaran terjadwal; 1.472 jam terlaksana efektif (termasuk tugas terstruktur saat izin resmi) → (1.472 ÷ 1.600) × 100% = 92%.',
        rubric: {
          optimal: '≥ 80% jam pelajaran terisi efektif, nyaris tanpa kelas kosong',
          waspada: '60–79% beberapa kali terjadi jam kosong tanpa tugas pengganti',
          kritis: '< 60% sering terjadi ketidakhadiran guru tanpa mekanisme penggantian piket',
        },
        value: 92,
        target: 90,
        unit: '%',
        actionAdvice: 'Siapkan guru piket dan bank tugas terstruktur jika ada guru yang berhalangan dinas.',
      },
      {
        id: 'q1_kompetensi',
        code: 'Q1-B',
        componentId: 'Q1',
        name: 'Partisipasi Pelatihan & Komunitas Belajar',
        description: 'Persentase guru aktif mengikuti pelatihan, MGMP/KKG, atau komunitas belajar internal dalam 6 bulan terakhir.',
        formula: '(Jumlah guru aktif ikut pelatihan/kombel ≥ 2 kali ÷ Total guru) × 100%',
        evidence: 'Daftar hadir komunitas belajar sekolah, sertifikat pelatihan, catatan berbagi praktik baik.',
        pcbMetricAnalogy: 'Driver Firmware Tuning — pembaruan keterampilan mencegah komponen bekerja usang di tengah perubahan teknologi.',
        concreteExample: 'Contoh: Dari 38 guru, sebanyak 29 guru aktif mengikuti sesi komunitas belajar internal dan pelatihan asesmen semester ini → (29 ÷ 38) × 100% ≈ 76%.',
        rubric: {
          optimal: '≥ 80% guru rutin memperbarui praktik mengajar di komunitas belajar',
          waspada: '60–79% pelatihan hanya diikuti kelompok guru tertentu saja',
          kritis: '< 60% tidak ada agenda pengembangan kompetensi guru yang berjalan rutin',
        },
        value: 76,
        target: 80,
        unit: '%',
        actionAdvice: 'Hidupkan sesi berbagi praktik baik internal antar guru setiap dua minggu sekali.',
      },
      {
        id: 'q1_rasio',
        code: 'Q1-C',
        componentId: 'Q1',
        name: 'Keseimbangan Beban Mengajar & Rasio Kelas',
        description: 'Skor kewajaran beban jam mengajar (JP) dan jumlah siswa per kelas agar tidak terjadi kelelahan ekstrem.',
        formula: '(Guru dengan beban jam ideal 18–28 JP & rasio kelas wajar ÷ Total guru) × 100',
        evidence: 'Jadwal pelajaran induk, rekap distribusi jam mengajar, data rombel Dapodik.',
        pcbMetricAnalogy: 'Load Balancing — jika satu transistor menanggung seluruh arus, komponen akan cepat panas dan rusak.',
        concreteExample: 'Contoh: Dari 37 guru, sebanyak 30 guru memiliki beban 20–26 JP dengan rata-rata 32 siswa per rombel, sedangkan 7 guru merangkap berlebih → (30 ÷ 37) × 100 ≈ 81 poin.',
        rubric: {
          optimal: '≥ 80 poin — beban JP dan tugas tambahan terdistribusi proporsional',
          waspada: '60–79 poin — beberapa guru mapel inti kelebihan jam atau rangkap tugas berat',
          kritis: '< 60 poin — ketimpangan beban tajam yang memicu kelelahan dan penurunan mutu ajar',
        },
        value: 81,
        target: 80,
        unit: 'poin',
        actionAdvice: 'Petakan ulang distribusi jam mengajar agar tugas tambahan dan tatap muka merata.',
      },
      {
        id: 'q1_inovasi',
        code: 'Q1-D',
        componentId: 'Q1',
        name: 'Penerapan Pembelajaran Aktif & Diferensiasi',
        description: 'Persentase guru yang menggunakan metode diskusi, praktik, proyek, atau penyesuaian kebutuhan belajar siswa.',
        formula: '(Guru menerapkan pembelajaran aktif saat observasi kelas ÷ Guru disupervisi) × 100%',
        evidence: 'Instrumen observasi pembelajaran kelas, contoh lembar kerja siswa, portofolio tugas variatif.',
        pcbMetricAnalogy: 'Signal Amplification Quality — kualitas penguatan sinyal agar siswa bukan sekadar mendengar, tapi aktif berpikir.',
        concreteExample: 'Contoh: Dari 24 guru yang diobservasi oleh tim supervisi semester ini, 19 guru telah memakai diskusi kelompok, alat peraga, atau asesmen formatif → (19 ÷ 24) × 100% ≈ 79%.',
        rubric: {
          optimal: '≥ 80% pembelajaran di kelas interaktif dan memberi ruang tanya-jawab siswa',
          waspada: '60–79% masih didominasi ceramah satu arah dan hafalan buku teks',
          kritis: '< 60% metode monoton tanpa evaluasi pemahaman siswa di tengah pelajaran',
        },
        value: 79,
        target: 80,
        unit: '%',
        actionAdvice: 'Dampingi guru melalui observasi kelas kolaboratif yang fokus pada umpan balik konstruktif.',
      },
      {
        id: 'q1_apresiasi_tendik',
        code: 'Q1-E',
        componentId: 'Q1',
        name: 'Apresiasi, Kesejahteraan & Pengembangan Tendik',
        description:
          'Skor ketepatan pemberian hak/insentif, penghargaan kinerja, serta kesempatan peningkatan kapasitas bagi Tenaga Kependidikan (TU, operator, pustakawan, laboran, kebersihan, keamanan, dan staf administrasi pondok).',
        formula:
          '(Skor ketepatan hak bulanan + program apresiasi kinerja + partisipasi pelatihan Tendik ÷ 3)',
        evidence:
          'Daftar terima honor/insentif tepat waktu, piagam/SK penghargaan Tendik berprestasi, sertifikat/daftar hadir diklat Tendik, dan rekap survei kepuasan kerja.',
        pcbMetricAnalogy:
          'Gate Bias & Heatsink — menjaga stabilitas bias listrik dan pendinginan driver pendukung agar staf TU, operator, dan layanan teknis tidak mengalami kejenuhan maupun drop motivasi.',
        concreteExample:
          'Contoh: Dari 15 tendik (TU, operator, pustakawan, laboran, keamanan/kebersihan), gaji/honor diterima tepat waktu 100%, terdapat program penghargaan Tendik teladan tiap semester, dan 10 orang mengikuti bimtek layanan/arsip digital → rata-rata 80 poin.',
        rubric: {
          optimal:
            '≥ 80 poin — hak/insentif tepat waktu, apresiasi kinerja berjalan rutin, dan tendik rutin mengikuti pengembangan kapasitas',
          waspada:
            '60–79 poin — pembayaran hak dasar lancar, namun penghargaan formal maupun pelatihan khusus tendik masih jarang dilakukan',
          kritis:
            '< 60 poin — honor/insentif sering terlambat, beban administratif menumpuk tanpa pengakuan, dan pengembangan kompetensi tendik terabaikan',
        },
        value: 80,
        target: 80,
        unit: 'poin',
        actionAdvice:
          'Pastikan hak bulanan tendik cair tepat waktu, beri penghargaan kinerja berkala, dan sertakan tendik dalam pelatihan teknis administrasi/layanan.',
      },
      {
        id: 'q1_musyrif_asrama',
        code: 'Q1-F',
        componentId: 'Q1',
        name: 'Rasio, Kesiapan Piket & Pembinaan Musyrif Asrama',
        description:
          'Kecukupan jumlah musyrif/wali asuh dibanding jumlah santri, ketertiban jadwal piket pendampingan malam, serta pelatihan psikologi remaja dan pengasuhan humanis.',
        formula:
          '(Skor kewajaran rasio musyrif-santri + kepatuhan piket malam + pembinaan pengasuhan ÷ 3)',
        evidence:
          'SK penugasan musyrif per kamar/rayon, jadwal piket malam, log serah terima jaga asrama, daftar hadir pelatihan pengasuhan tanpa kekerasan.',
        pcbMetricAnalogy:
          '24-Hour Driver Cooling — menjaga penggerak pengasuhan malam tetap terjaga stabil tanpa kelelahan kronis maupun kekosongan pengawasan.',
        concreteExample:
          'Contoh: Rasio 1 musyrif mendampingi 18–20 santri di 10 dari 12 rayon (83%), piket malam terisi 85%, dan pelatihan pengasuhan humanis terlaksana untuk 80% musyrif → rata-rata 83 poin.',
        rubric: {
          optimal:
            '≥ 80 poin — rasio musyrif ideal, piket malam penuh tanpa kekosongan, dan musyrif terampil mendampingi secara persuasif',
          waspada:
            '60–79 poin — satu musyrif merangkap terlalu banyak santri atau jadwal libur bergilir belum tertata rapi',
          kritis:
            '< 60 poin — asrama sering kosong pengawasan di malam hari atau pola teguran masih mengandalkan hukuman keras',
        },
        value: 83,
        target: 85,
        unit: 'poin',
        actionAdvice:
          'Atur rasio maksimal 1 musyrif per 20 santri, terapkan sistem shift piket malam tertulis, dan latih pengasuhan ramah anak secara berkala.',
      },
    ],
  },
  {
    id: 'J1',
    partName: 'Port I/O & Antarmuka Jaringan',
    packageType: 'RJ45 / Header-20',
    schoolUnit: 'Kesiswaan, Perizinan & Wali Santri',
    ledLabel: 'LED-IO',
    electricalRole: 'Koneksi Eksternal & Layanan Siswa',
    analogySummary:
      'Menghubungkan sistem internal sekolah-pesantren dengan dunia luar: kehadiran siswa, kontrol izin pulang santri, keterlibatan wali santri jarak jauh, ekstrakurikuler, keamanan, dan UKS.',
    failureSymptom:
      'Konektor longgar mengakibatkan komunikasi wali santri terputus, santri keluar pondok tanpa izin aman, absensi naik, dan kasus perundungan terlambat ditangani.',
    weight: 14,
    pinout: [
      { pin: 'TX · ORT', functionLabel: 'Komunikasi Wali Kelas & Orang Tua' },
      { pin: 'RX · SIS', functionLabel: 'Kehadiran & Aspirasi Siswa' },
      { pin: 'SHD · BKP', functionLabel: 'Layanan BK & Pencegahan Kekerasan' },
      { pin: 'EXT · EKS', functionLabel: 'Ekstrakurikuler & Mitra Industri' },
      { pin: 'PWR · UKS', functionLabel: 'Karakter, Pembiasaan Ibadah & UKS' },
      { pin: 'SEC · IZN', functionLabel: 'Kontrol Izin Pulang & Laporan Wali Santri' },
      { pin: 'SLP · RST', functionLabel: 'Jam Tidur & Pencegahan Kelelahan Santri' },
    ],
    position: { x: 660, y: 360, w: 205, h: 145 },
    indicators: [
      {
        id: 'j1_hadir_siswa',
        code: 'J1-A',
        componentId: 'J1',
        name: 'Tingkat Kehadiran Siswa',
        description: 'Rata-rata kehadiran harian siswa tanpa ketidakhadiran tanpa keterangan (alpa) berkepanjangan.',
        formula: '(Total hari hadir seluruh siswa ÷ Total hari efektif wajib hadir) × 100%',
        evidence: 'Rekap presensi wali kelas, laporan bulanan kesiswaan, catatan kunjungan rumah BK.',
        pcbMetricAnalogy: 'Link Uptime — konektivitas input siswa terhadap proses belajar di sekolah setiap hari.',
        concreteExample: 'Contoh: Dengan 500 siswa dalam 20 hari belajar (10.000 hari-siswa), tercatat 9.100 kehadiran hadir fisik → (9.100 ÷ 10.000) × 100% = 91%.',
        rubric: {
          optimal: '≥ 80% kehadiran tinggi, kasus alpa langsung terdeteksi wali kelas',
          waspada: '60–79% angka absensi meningkat di kelas tertentu atau pasca-libur',
          kritis: '< 60% banyak siswa sering membolos atau berisiko putus sekolah',
        },
        value: 91,
        target: 90,
        unit: '%',
        actionAdvice: 'Terapkan notifikasi dini wali kelas kepada orang tua jika siswa absen 2 hari berturut-turut.',
      },
      {
        id: 'j1_ortu',
        code: 'J1-B',
        componentId: 'J1',
        name: 'Partisipasi Orang Tua & Komite Sekolah',
        description: 'Kehadiran serta kontribusi aktif orang tua/wali murid dalam pertemuan perkembangan belajar dan program komite.',
        formula: '(Orang tua hadir/merespons aktif kegiatan sekolah ÷ Total wali murid) × 100%',
        evidence: 'Daftar hadir pertemuan wali murid, notulen rapat komite, statistik respons informasi wali kelas.',
        pcbMetricAnalogy: 'Handshake Protocol — komunikasi dua arah yang berhasil antara sekolah dan keluarga di rumah.',
        concreteExample: 'Contoh: Pada pertemuan konsultasi belajar tengah semester, 370 dari 500 wali murid hadir langsung atau mengikuti sesi daring → (370 ÷ 500) × 100% = 74%.',
        rubric: {
          optimal: '≥ 80% orang tua terlibat aktif memantau perkembangan belajar anak',
          waspada: '60–79% komunikasi hanya satu arah saat pengambilan rapor akhir',
          kritis: '< 60% sulit menghubungi wali murid saat siswa mengalami kendala belajar',
        },
        value: 74,
        target: 80,
        unit: '%',
        actionAdvice: 'Sediakan opsi pertemuan daring singkat dan laporan ringkas berkala agar orang tua bekerja tetap terlibat.',
      },
      {
        id: 'j1_ekskul',
        code: 'J1-C',
        componentId: 'J1',
        name: 'Keaktifan Ekstrakurikuler & Minat Bakat',
        description: 'Persentase siswa yang mengikuti kegiatan ekstrakurikuler, OSIS/MPK, atau pembinaan prestasi secara rutin.',
        formula: '(Siswa aktif minimal 1 ekskul/organisasi ÷ Total siswa) × 100%',
        evidence: 'Daftar hadir pembina ekstrakurikuler, jadwal latihan rutin, rekap partisipasi lomba/karya.',
        pcbMetricAnalogy: 'Expansion Ports — kanal tambahan untuk menyalurkan potensi unik siswa di luar pelajaran inti.',
        concreteExample: 'Contoh: Dari 500 siswa, sebanyak 410 siswa tercatat aktif mengikuti Pramuka, futsal, paduan suara, KIR, atau OSIS → (410 ÷ 500) × 100% = 82%.',
        rubric: {
          optimal: '≥ 80% siswa aktif berkegiatan positif dan pembinaan berjalan terjadwal',
          waspada: '60–79% aktivitas ekskul hanya aktif menjelang lomba tertentu',
          kritis: '< 60% sebagian besar ekskul vakum atau kurang diminati siswa',
        },
        value: 82,
        target: 75,
        unit: '%',
        actionAdvice: 'Evaluasi jenis ekstrakurikuler sesuai minat siswa dan jadwalkan pentas karya semester.',
      },
      {
        id: 'j1_iklim_aman',
        code: 'J1-D',
        componentId: 'J1',
        name: 'Indeks Keamanan & Pencegahan Perundungan',
        description: 'Kesiapan Tim Pencegahan dan Penanganan Kekerasan (TPPK), kanal pengaduan siswa, dan efektivitas layanan BK.',
        formula: 'Skor gabungan kelengkapan TPPK, survei rasa aman siswa, dan kecepatan mediasi BK (0–100)',
        evidence: 'SK Tim TPPK, kotak/kanal aduan aman siswa, log pendampingan BK, hasil survei iklim keamanan.',
        pcbMetricAnalogy: 'Surge Protection & Shielding — melindungi ekosistem sekolah dari gangguan eksternal maupun konflik antar-siswa.',
        concreteExample: 'Contoh: TPPK aktif menjalankan sosialisasi anti-perundungan, kanal aduan berfungsi, dan survei rasa aman 300 siswa memperoleh rata-rata 4,35/5 → 87 poin.',
        rubric: {
          optimal: '≥ 80 poin — siswa merasa aman melapor dan sekolah cepat mencegah konflik',
          waspada: '60–79 poin — kanal aduan ada tetapi siswa masih ragu menggunakannya',
          kritis: '< 60 poin — kasus perundungan/intoleransi berulang tanpa penanganan tuntas',
        },
        value: 87,
        target: 85,
        unit: 'poin',
        actionAdvice: 'Pastikan kanal lapor anonim siswa aktif dipantau tim BK setiap pekan.',
      },
      {
        id: 'j1_kesehatan_karakter',
        code: 'J1-E',
        componentId: 'J1',
        name: 'Pembinaan Karakter, Adab Ibadah & Layanan UKS',
        description:
          'Konsistensi pembiasaan adab/akhlak, ketertiban ibadah harian siswa/santri, serta kesiapan ruang UKS, stok P3K, dan edukasi kesehatan.',
        formula:
          '(Skor keterlaksanaan pembiasaan adab/ibadah + skor kesiapan ruang & layanan UKS ÷ 2)',
        evidence:
          'Jurnal pantau ibadah & akhlak harian, jadwal piket pembina/UKS, buku catatan kunjungan kesehatan, kerja sama puskesmas terdekat.',
        pcbMetricAnalogy:
          'Power Conditioning & Watchdog — menjaga stabilitas ketahanan fisik dan karakter moral siswa agar siap menerima beban belajar.',
        concreteExample:
          'Contoh: Program shalat berjamaah, tadarus/apel adab pagi, dan etika pergaulan mencapai 88 poin, sedangkan kesiapan ruang UKS, obat dasar, dan skrining puskesmas mencapai 84 poin → rata-rata 86 poin.',
        rubric: {
          optimal:
            '≥ 80 poin — pembiasaan adab/ibadah berjalan tertib tanpa paksaan kasar dan layanan UKS sigap melayani',
          waspada:
            '60–79 poin — kegiatan karakter/ibadah kurang konsisten di luar pengawasan atau obat dasar UKS sering kosong',
          kritis:
            '< 60 poin — pelanggaran adab/kedisiplinan meningkat dan penanganan siswa sakit di UKS lambat/tidak layak',
        },
        value: 86,
        target: 85,
        unit: 'poin',
        actionAdvice:
          'Jadwalkan evaluasi bulanan pembiasaan adab/ibadah bersama wali kelas/musyrif dan lengkapi logistik UKS bekerja sama dengan puskesmas.',
      },
      {
        id: 'j1_perizinan_walisantri',
        code: 'J1-F',
        componentId: 'J1',
        name: 'Kontrol Perizinan Santri & Laporan Wali Santri Jarak Jauh',
        description:
          'Ketertiban sistem izin keluar/pulang santri (verifikasi penjemput resmi, batas waktu kembali, pencatatan gerbang) serta pengiriman laporan rutin hafalan, ibadah, dan kesehatan ke orang tua.',
        formula:
          '(Izin keluar/pulang tertib prosedur & kembali tepat waktu + laporan berkala wali santri ÷ 2)',
        evidence:
          'Buku/aplikasi izin pulang & pos keamanan gerbang, kartu penjemput resmi wali santri, rekap broadcast laporan mutabaah & kesehatan bulanan.',
        pcbMetricAnalogy:
          'Access Gateway & Telemetry Link — mengontrol keluar-masuk gerbang asrama secara aman sekaligus menjaga koneksi informasi ke wali santri di luar kota.',
        concreteExample:
          'Contoh: Dari 120 permohonan izin keluar/pulang bulan ini, 108 tercatat tertib verifikasi penjemput dan kembali tepat waktu (90%), serta 82% wali santri menerima laporan perkembangan bulanan → rata-rata 86%.',
        rubric: {
          optimal:
            '≥ 80% perizinan terverifikasi ketat, santri kembali tepat waktu, dan wali santri menerima kabar rutin bulanan',
          waspada:
            '60–79% izin berjalan baik tetapi keterlambatan kembali ke pondok atau jeda kabar ke orang tua masih sering terjadi',
          kritis:
            '< 60% santri mudah keluar area tanpa catatan keamanan atau wali santri mengeluh tidak tahu kondisi anak di pondok',
        },
        value: 86,
        target: 85,
        unit: '%',
        actionAdvice:
          'Wajibkan verifikasi penjemput resmi di pos keamanan serta kirim ringkasan perkembangan ibadah, tahfidz, dan kesehatan tiap akhir bulan.',
      },
      {
        id: 'j1_kelelahan_santri',
        code: 'J1-G',
        componentId: 'J1',
        name: 'Keseimbangan Jadwal, Jam Tidur & Pencegahan Kelelahan Santri',
        description:
          'Pemantauan kecukupan waktu tidur malam santri (minimal 6,5–7 jam), jeda pemulihan fisik antar aktivitas pagi–malam, angka kunjungan UKS akibat kelelahan/kurang tidur, dan gejala santri mengantuk berat di kelas.',
        formula:
          '(Skor keterjaminan jam tidur & jeda istirahat + skor rendahnya kasus kelelahan di UKS + skor kebugaran survei santri ÷ 3)',
        evidence:
          'Jadwal harian santri 24 jam (jam padam lampu malam & jeda siang/sore), buku register kunjungan UKS kategori kelelahan/pusing, rekap santri tertidur di kelas dari guru piket, dan survei kebugaran santri.',
        pcbMetricAnalogy:
          'Thermal Recovery & Duty Cycle — komponen manusia membutuhkan siklus pendinginan (tidur & jeda santai); jadwal padat tanpa jeda memicu overheat sehingga santri mengantuk, hafalan buyar, dan daya tahan tubuh turun.',
        concreteExample:
          'Contoh: Jam tidur malam berjalan tertib 22.00–04.00 plus jeda istirahat siang/sore (84 poin), kunjungan UKS akibat kelelahan hanya 3% per bulan (82 poin), dan survei kebugaran santri mencapai 77 poin → rata-rata = (84 + 82 + 77) ÷ 3 = 81 poin.',
        rubric: {
          optimal:
            '≥ 80 poin — santri cukup tidur, bugar di kelas/halaqah, dan kasus kelelahan di UKS rendah',
          waspada:
            '60–79 poin — mulai sering terlihat santri mengantuk di kelas/ngaji atau jadwal terlalu padat menjelang ujian/acara besar',
          kritis:
            '< 60 poin — kelelahan kronis: banyak santri tertidur saat KBM, kunjungan UKS/izin sakit akibat kelelahan melonjak, dan kejenuhan berat',
        },
        value: 81,
        target: 85,
        unit: 'poin',
        actionAdvice:
          'Kunci jam padam lampu tidur asrama maksimal pukul 22.00 WIB, jaga jeda istirahat siang/sore, dan evaluasi jadwal bila keluhan kelelahan di UKS meningkat.',
      },
    ],
  },
  {
    id: 'IC2',
    partName: 'Komparator & Sensor Umpan Balik',
    packageType: 'OP-AMP / ADC',
    schoolUnit: 'Evaluasi Mutu, Tahfidz & Akreditasi',
    ledLabel: 'LED-CAL',
    electricalRole: 'Pembacaan Error & Kalibrasi Sistem',
    analogySummary:
      'Membandingkan hasil output nyata (ketuntasan akademik, Rapor Pendidikan, capaian tahfidz/diniyah, supervisi, dan audit SPMI) terhadap standar target, lalu mengirim sinyal koreksi ke U1.',
    failureSymptom:
      'Sensor mati membuat lembaga berjalan tanpa cermin evaluasi: penurunan mutu belajar maupun target hafalan santri tidak terdeteksi hingga akhir tahun.',
    weight: 12,
    pinout: [
      { pin: 'IN+ · STD', functionLabel: 'Standar Nasional & Rapor Mutu' },
      { pin: 'IN- · HAS', functionLabel: 'Capaian Asesmen & Ketuntasan' },
      { pin: 'CMP · SUP', functionLabel: 'Hasil Supervisi Akademik' },
      { pin: 'OUT · FDB', functionLabel: 'Rekomendasi Perbaikan ke U1' },
      { pin: 'SYS · SPMI', functionLabel: 'Audit Mutu Internal & Kepuasan Layanan' },
      { pin: 'QA · THF', functionLabel: 'Munaqasyah Tahfidz, Diniyah & Kemandirian' },
    ],
    position: { x: 365, y: 405, w: 190, h: 115 },
    indicators: [
      {
        id: 'ic2_ketuntasan',
        code: 'IC2-A',
        componentId: 'IC2',
        name: 'Ketercapaian Ketuntasan Belajar Siswa',
        description: 'Persentase siswa yang mencapai Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) pada mata pelajaran utama.',
        formula: '(Siswa mencapai KKTP setelah asesmen/remedial ÷ Total siswa) × 100%',
        evidence: 'Analisis hasil ulangan/sumatif, daftar nilai e-Rapor, catatan program remedial & pengayaan.',
        pcbMetricAnalogy: 'Output Signal Accuracy — mengukur apakah proses belajar menghasilkan pemahaman sesuai target kurikulum.',
        concreteExample: 'Contoh: Pada asesmen akhir semester untuk mata pelajaran inti, 420 dari 500 siswa tuntas memenuhi KKTP (termasuk pasca-remedial terarah) → (420 ÷ 500) × 100% = 84%.',
        rubric: {
          optimal: '≥ 80% siswa tuntas dengan pendampingan remedial bagi siswa kesulitan',
          waspada: '60–79% banyak siswa tertinggal di materi prasyarat tanpa intervensi',
          kritis: '< 60% ketuntasan rendah secara massal dan tidak ada pemetaan kesulitan belajar',
        },
        value: 84,
        target: 80,
        unit: '%',
        actionAdvice: 'Adakan program remedial terarah bagi siswa yang belum tuntas pada kompetensi prasyarat.',
      },
      {
        id: 'ic2_rapor_mutu',
        code: 'IC2-B',
        componentId: 'IC2',
        name: 'Capaian Indikator Rapor Pendidikan',
        description: 'Skor rata-rata capaian literasi, numerasi, dan karakter sekolah dibandingkan target standar mutu.',
        formula: 'Rata-rata indeks literasi, numerasi, dan kualitas pembelajaran (skala 0–100)',
        evidence: 'Unduhan profil Rapor Pendidikan tahun berjalan, hasil ANBK, dan analisis butir asesmen.',
        pcbMetricAnalogy: 'Reference Voltage Comparison — membandingkan performa sekolah terhadap tolok ukur nasional.',
        concreteExample: 'Contoh: Capaian literasi 84, numerasi 77, dan karakter 82 dari Rapor Pendidikan menghasilkan rata-rata gabungan = (84 + 77 + 82) ÷ 3 = 81 poin.',
        rubric: {
          optimal: '≥ 80 poin — indikator prioritas hijau dan tren meningkat antar tahun',
          waspada: '60–79 poin — capaian sedang, perlu penguatan khusus pada numerasi/literasi',
          kritis: '< 60 poin — indikator prioritas merah dan belum masuk ke perencanaan RKAS',
        },
        value: 81,
        target: 80,
        unit: 'poin',
        actionAdvice: 'Fokuskan penguatan soal penalaran lintas mata pelajaran dalam latihan asesmen rutin.',
      },
      {
        id: 'ic2_supervisi',
        code: 'IC2-C',
        componentId: 'IC2',
        name: 'Tindak Lanjut Supervisi Akademik',
        description: 'Persentase hasil supervisi pembelajaran guru yang benar-benar ditindaklanjuti dengan pendampingan nyata.',
        formula: '(Temuan supervisi yang didampingi & dievaluasi ulang ÷ Total temuan supervisi) × 100%',
        evidence: 'Jadwal supervisi kepala sekolah/tim, lembar catatan umpan balik, bukti sesi coaching lanjutan.',
        pcbMetricAnalogy: 'Closed-Loop Feedback Gain — sensor tidak cukup hanya mencatat error, tetapi harus mengirim sinyal koreksi kembali ke sistem.',
        concreteExample: 'Contoh: Dari 16 catatan perbaikan hasil supervisi kelas (misal pengelolaan waktu dan asesmen formatif), 12 catatan telah didampingi tim dan dicek ulang → (12 ÷ 16) × 100% = 75%.',
        rubric: {
          optimal: '≥ 80% supervisi diikuti coaching dan perbaikan nyata di kelas',
          waspada: '60–79% supervisi berjalan administratif tanpa sesi pendampingan ulang',
          kritis: '< 60% supervisi tidak terlaksana atau arsip penilaian tidak pernah dibahas bersama guru',
        },
        value: 75,
        target: 85,
        unit: '%',
        actionAdvice: 'Tutup siklus supervisi dengan sesi coaching 1-on-1 dan cek ulang 3 minggu kemudian.',
      },
      {
        id: 'ic2_kelulusan',
        code: 'IC2-D',
        componentId: 'IC2',
        name: 'Kesiapan Lulusan / Kenaikan Tingkat',
        description: 'Persentase keberhasilan kenaikan kelas, kelulusan tepat waktu, serta keterserapan studi lanjut atau dunia kerja.',
        formula: '(Siswa lulus/naik sesuai standar & terpetakan lanjutannya ÷ Total siswa tingkat akhir) × 100%',
        evidence: 'SK kelulusan/kenaikan kelas, data tracer study alumni, portofolio bimbingan karier BK.',
        pcbMetricAnalogy: 'Final Output Verification — uji lolos mutu sebelum produk meninggalkan lini papan sirkuit.',
        concreteExample: 'Contoh: Dari 160 siswa kelas akhir, 158 lulus dan 149 siswa sudah memiliki pemetaan jelas ke perguruan tinggi, vokasi, atau kerja → (149 ÷ 160) × 100% ≈ 93%.',
        rubric: {
          optimal: '≥ 80% lulusan siap melangkah ke jenjang berikutnya dengan pemetaan karier jelas',
          waspada: '60–79% kelulusan tinggi namun minim pelacakan dan bimbingan lanjutan',
          kritis: '< 60% tingginya angka tinggal kelas, putus sekolah, atau lulusan tanpa arah',
        },
        value: 93,
        target: 90,
        unit: '%',
        actionAdvice: 'Perkuat bimbingan karier dan pemetaan minat studi lanjut sejak awal kelas akhir.',
      },
      {
        id: 'ic2_audit_mutu',
        code: 'IC2-E',
        componentId: 'IC2',
        name: 'Audit Mutu Internal (SPMI) & Survei Layanan',
        description:
          'Keterlaksanaan Evaluasi Diri Sekolah (EDS)/SPMI mengacu 8 Standar Nasional Pendidikan serta tindak lanjut survei kepuasan siswa dan orang tua tiap semester.',
        formula:
          '(Tahapan siklus SPMI & survei kepuasan yang ditindaklanjuti ÷ Total target siklus mutu tahunan) × 100%',
        evidence:
          'Dokumen laporan EDS/Audit Mutu Internal (AMI), hasil angket kepuasan layanan orang tua & siswa, matriks Rencana Tindak Lanjut (RTL).',
        pcbMetricAnalogy:
          'Auto-Calibration Self-Test — pengujian diagnostik menyeluruh sebelum hasil evaluasi dikirim kembali untuk menyempurnakan sistem.',
        concreteExample:
          'Contoh: Dari 8 standar mutu pada Audit Mutu Internal semester ini beserta 2 survei kepuasan layanan orang tua-siswa, sebanyak 78% poin temuan sudah selesai ditindaklanjuti → skor 78%.',
        rubric: {
          optimal:
            '≥ 80% audit mutu internal berjalan rutin tiap semester dan keluhan survei langsung menjadi bahan RKAS',
          waspada:
            '60–79% pengisian EDS/survei sudah dilakukan tetapi analisis tindak lanjutnya belum tuntas',
          kritis:
            '< 60% tidak ada audit mutu internal berkala sehingga kelemahan layanan berulang setiap tahun',
        },
        value: 78,
        target: 85,
        unit: '%',
        actionAdvice:
          'Aktifkan Tim Penjaminan Mutu Sekolah (TPMS) untuk menuntaskan audit 8 standar dan survei layanan setiap akhir semester.',
      },
      {
        id: 'ic2_mutu_tahfidz_adab',
        code: 'IC2-F',
        componentId: 'IC2',
        name: 'Evaluasi Capaian Tahfidz, Diniyah & Kemandirian Santri',
        description:
          'Persentase santri yang mencapai target hafalan Al-Qur’an (tahfidz), lulus ujian lisan/tulis Diniyah-Kitab, dan menunjukkan kemandirian hidup asrama serta kepemimpinan organisasi santri.',
        formula:
          '(Santri mencapai target semester tahfidz, diniyah & rapor kemandirian asrama ÷ Total santri) × 100%',
        evidence:
          'Berita acara munaqasyah/tasmi’ tahfidz, rekap nilai ujian syafahi & tahriri Diniyah, rapor pengasuhan & kemandirian santri.',
        pcbMetricAnalogy:
          'Pesantren Output Verification — menguji bahwa lulusan pondok tidak hanya tuntas akademik sekolah, tetapi juga matang hafalan, keilmuan diniyah, dan kemandirian karakter.',
        concreteExample:
          'Contoh: Dari 300 santri yang mengikuti munaqasyah semester ini, sebanyak 246 santri memenuhi target minimal hafalan/diniyah serta lulus penilaian kemandirian kamar → (246 ÷ 300) × 100% = 82%.',
        rubric: {
          optimal:
            '≥ 80% santri tuntas target tahfidz/diniyah berjenjang dan menunjukkan kemandirian serta akhlak asrama yang baik',
          waspada:
            '60–79% capaian hafalan dan diniyah timpang antarkelas atau masih banyak santri membutuhkan bimbingan intensif menjelang ujian',
          kritis:
            '< 60% mayoritas santri jauh tertinggal dari target tahfidz/diniyah tanpa pendampingan khusus dan organisasi santri pasif',
        },
        value: 82,
        target: 85,
        unit: '%',
        actionAdvice:
          'Adakan evaluasi capaian hafalan dan diniyah tiap pertengahan semester dengan program bimbingan murojaah khusus bagi santri tertinggal.',
      },
    ],
  },
];

export const PCB_TRACES: PcbTrace[] = [
  {
    id: 'tr_u1_vr1',
    from: 'U1',
    to: 'VR1',
    label: 'Perencanaan RKAS',
    signalType: 'Kontrol',
    path: 'M 345 225 L 295 225 L 295 125 L 260 125',
    labelPos: { x: 295, y: 175 },
  },
  {
    id: 'tr_u1_m1',
    from: 'U1',
    to: 'M1',
    label: 'Arah Kurikulum',
    signalType: 'Kontrol',
    path: 'M 575 225 L 625 225 L 625 125 L 660 125',
    labelPos: { x: 625, y: 175 },
  },
  {
    id: 'tr_vr1_q1',
    from: 'VR1',
    to: 'Q1',
    label: 'Suplai Sarpras & Dana',
    signalType: 'Daya',
    path: 'M 155 200 L 155 360',
    labelPos: { x: 155, y: 280 },
  },
  {
    id: 'tr_m1_q1',
    from: 'M1',
    to: 'Q1',
    label: 'Distribusi Modul Ajar',
    signalType: 'Data',
    path: 'M 660 165 L 605 165 L 605 385 L 260 385',
    labelPos: { x: 460, y: 374 },
  },
  {
    id: 'tr_q1_j1',
    from: 'Q1',
    to: 'J1',
    label: 'Layanan Belajar Siswa',
    signalType: 'Daya',
    path: 'M 260 445 L 325 445 L 325 365 L 615 365 L 615 445 L 660 445',
    labelPos: { x: 460, y: 356 },
  },
  {
    id: 'tr_j1_ic2',
    from: 'J1',
    to: 'IC2',
    label: 'Data Capaian & Respon',
    signalType: 'Data',
    path: 'M 660 475 L 555 475',
    labelPos: { x: 608, y: 492 },
  },
  {
    id: 'tr_ic2_u1',
    from: 'IC2',
    to: 'U1',
    label: 'Sinyal Kalibrasi Mutu',
    signalType: 'Umpan Balik',
    path: 'M 460 405 L 460 340',
    labelPos: { x: 460, y: 372 },
  },
];

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'baseline',
    name: 'Kondisi Seimbang',
    summary: 'Seluruh komponen bekerja stabil di atas ambang batas 80% dengan sedikit catatan di perpustakaan dan supervisi.',
    values: {
      u1_rkjm: 86, u1_transparansi: 88, u1_iklim_kerja: 82, u1_respons: 84, u1_kemitraan_yayasan: 85, u1_sinkron_pengasuh: 86,
      vr1_serapan: 89, vr1_kelas: 78, vr1_lab_ict: 74, vr1_cadangan: 80, vr1_inventaris_aset: 82, vr1_asrama_dapur: 83,
      m1_perangkat: 90, m1_proyek: 83, m1_literasi: 72, m1_dapodik: 94, m1_asesmen_formatif: 81, m1_diniyah_tahfidz: 83,
      q1_hadir: 92, q1_kompetensi: 76, q1_rasio: 81, q1_inovasi: 79, q1_apresiasi_tendik: 80, q1_musyrif_asrama: 83,
      j1_hadir_siswa: 91, j1_ortu: 74, j1_ekskul: 82, j1_iklim_aman: 87, j1_kesehatan_karakter: 86, j1_perizinan_walisantri: 86, j1_kelelahan_santri: 81,
      ic2_ketuntasan: 84, ic2_rapor_mutu: 81, ic2_supervisi: 75, ic2_kelulusan: 93, ic2_audit_mutu: 78, ic2_mutu_tahfidz_adab: 82,
    },
  },
  {
    id: 'budget_brownout',
    name: 'Drop Tegangan Sarpras',
    summary: 'Simulasi keterlambatan pencairan dana, kerusakan fasilitas lab, serta gangguan asrama/dapur yang menurunkan kinerja pembelajaran.',
    values: {
      u1_rkjm: 76, u1_transparansi: 80, u1_iklim_kerja: 70, u1_respons: 72, u1_kemitraan_yayasan: 74, u1_sinkron_pengasuh: 72,
      vr1_serapan: 52, vr1_kelas: 48, vr1_lab_ict: 42, vr1_cadangan: 45, vr1_inventaris_aset: 50, vr1_asrama_dapur: 54,
      m1_perangkat: 84, m1_proyek: 74, m1_literasi: 62, m1_dapodik: 90, m1_asesmen_formatif: 72, m1_diniyah_tahfidz: 75,
      q1_hadir: 86, q1_kompetensi: 68, q1_rasio: 74, q1_inovasi: 58, q1_apresiasi_tendik: 55, q1_musyrif_asrama: 64,
      j1_hadir_siswa: 84, j1_ortu: 69, j1_ekskul: 70, j1_iklim_aman: 82, j1_kesehatan_karakter: 76, j1_perizinan_walisantri: 78, j1_kelelahan_santri: 72,
      ic2_ketuntasan: 71, ic2_rapor_mutu: 70, ic2_supervisi: 66, ic2_kelulusan: 86, ic2_audit_mutu: 64, ic2_mutu_tahfidz_adab: 70,
    },
  },
  {
    id: 'teacher_overload',
    name: 'Overheat Guru & Musyrif',
    summary: 'Simulasi tingginya beban administrasi, kelelahan guru/musyrif asrama, kelelahan santri, jadwal diniyah bertabrakan, dan supervisi yang tidak ditindaklanjuti.',
    values: {
      u1_rkjm: 82, u1_transparansi: 78, u1_iklim_kerja: 61, u1_respons: 68, u1_kemitraan_yayasan: 75, u1_sinkron_pengasuh: 58,
      vr1_serapan: 85, vr1_kelas: 82, vr1_lab_ict: 79, vr1_cadangan: 80, vr1_inventaris_aset: 79, vr1_asrama_dapur: 74,
      m1_perangkat: 76, m1_proyek: 65, m1_literasi: 68, m1_dapodik: 88, m1_asesmen_formatif: 56, m1_diniyah_tahfidz: 59,
      q1_hadir: 66, q1_kompetensi: 50, q1_rasio: 54, q1_inovasi: 52, q1_apresiasi_tendik: 58, q1_musyrif_asrama: 52,
      j1_hadir_siswa: 80, j1_ortu: 70, j1_ekskul: 74, j1_iklim_aman: 78, j1_kesehatan_karakter: 74, j1_perizinan_walisantri: 66, j1_kelelahan_santri: 54,
      ic2_ketuntasan: 66, ic2_rapor_mutu: 68, ic2_supervisi: 48, ic2_kelulusan: 82, ic2_audit_mutu: 54, ic2_mutu_tahfidz_adab: 58,
    },
  },
  {
    id: 'optimal_pcb',
    name: 'Kalibrasi Penuh (Ideal)',
    summary: 'Kondisi papan sirkuit sekolah-pesantren berkinerja tinggi dengan seluruh jalur pembelajaran, asrama, dan pengasuhan optimal.',
    values: {
      u1_rkjm: 94, u1_transparansi: 95, u1_iklim_kerja: 91, u1_respons: 92, u1_kemitraan_yayasan: 93, u1_sinkron_pengasuh: 94,
      vr1_serapan: 95, vr1_kelas: 90, vr1_lab_ict: 89, vr1_cadangan: 92, vr1_inventaris_aset: 91, vr1_asrama_dapur: 92,
      m1_perangkat: 96, m1_proyek: 91, m1_literasi: 88, m1_dapodik: 98, m1_asesmen_formatif: 90, m1_diniyah_tahfidz: 92,
      q1_hadir: 96, q1_kompetensi: 90, q1_rasio: 89, q1_inovasi: 91, q1_apresiasi_tendik: 92, q1_musyrif_asrama: 91,
      j1_hadir_siswa: 95, j1_ortu: 88, j1_ekskul: 90, j1_iklim_aman: 94, j1_kesehatan_karakter: 94, j1_perizinan_walisantri: 93, j1_kelelahan_santri: 92,
      ic2_ketuntasan: 91, ic2_rapor_mutu: 90, ic2_supervisi: 89, ic2_kelulusan: 97, ic2_audit_mutu: 90, ic2_mutu_tahfidz_adab: 92,
    },
  },
];

export const ANALOGY_CONCEPTS: AnalogyConcept[] = [
  {
    id: 'voltage',
    pcbTerm: 'Tegangan Suplai (3.3V / 5.0V)',
    schoolTerm: 'Kestabilan Anggaran & Sarana Prasarana',
    unitMeasure: 'Volt (V) ↔ Serapan & Kelaikan (%)',
    explanation:
      'Setiap komponen elektronik membutuhkan tegangan stabil agar gerbang logikanya bekerja benar. Di sekolah, dana BOS, RKAS, ruang kelas, dan internet adalah tegangan dasar agar proses mengajar tidak mengalami brownout.',
    checkMethod: 'Pantau komponen VR1: jika di bawah 65%, fasilitas mulai menghambat pembelajaran kelas.',
  },
  {
    id: 'clock',
    pcbTerm: 'Sinyal Clock (MHz)',
    schoolTerm: 'Ritme Kepemimpinan & Kalender Akademik',
    unitMeasure: 'Frekuensi ↔ Keterlaksanaan Program (%)',
    explanation:
      'Mikrokontroler menyinkronkan ribuan operasi per detik memakai pulsa clock. Di sekolah, kalender akademik, rapat koordinasi, dan SOP yang jelas menjaga guru, TU, dan siswa bergerak dalam satu irama.',
    checkMethod: 'Pantau komponen U1: keterlambatan keputusan pimpinan akan memperlambat seluruh jalur kerja.',
  },
  {
    id: 'traces',
    pcbTerm: 'Jalur Tembaga (Copper Traces)',
    schoolTerm: 'Alur Komunikasi & Koordinasi Lintas Unit',
    unitMeasure: 'Kontinuitas Sinyal ↔ Kejelasan Alur Kerja',
    explanation:
      'Komponen terbaik tidak berguna jika jalur tembaga di papan PCB retak atau korosi. Di sekolah, dokumen kurikulum yang bagus tidak berdampak jika tidak terdistribusi jelas dari tim kurikulum (M1) ke guru (Q1).',
    checkMethod: 'Lihat warna dan kecepatan aliran pulsa pada garis penghubung antar blok di Papan PCB.',
  },
  {
    id: 'driver',
    pcbTerm: 'Transistor Driver & Heatsink',
    schoolTerm: 'Guru, Beban Kerja & Pendampingan',
    unitMeasure: 'Gain Arus ↔ Kehadiran & Inovasi (%)',
    explanation:
      'Transistor menguatkan sinyal kecil dari memori menjadi tenaga penggerak beban. Guru mengubah modul ajar tertulis menjadi pengalaman belajar nyata; tanpa pelatihan dan rasio beban yang sehat, guru mengalami overheat.',
    checkMethod: 'Pantau komponen Q1: perhatikan indikator kehadiran, pelatihan, dan keseimbangan beban jam.',
  },
  {
    id: 'io',
    pcbTerm: 'Port I/O & Konektor Jaringan',
    schoolTerm: 'Kesiswaan, Orang Tua & Masyarakat',
    unitMeasure: 'Integritas Link ↔ Kehadiran & Partisipasi (%)',
    explanation:
      'Port I/O menghubungkan PCB dengan dunia luar. Sekolah berinteraksi dengan siswa, wali murid, komite, dan mitra melalui layanan BK, ekstrakurikuler, dan pelaporan perkembangan siswa.',
    checkMethod: 'Pantau komponen J1: jaga agar partisipasi orang tua dan iklim aman tetap berada di zona optimal.',
  },
  {
    id: 'feedback',
    pcbTerm: 'Feedback Loop & Komparator',
    schoolTerm: 'Evaluasi Mutu, Asesmen & Supervisi',
    unitMeasure: 'Error Delta ↔ Tindak Lanjut Supervisi (%)',
    explanation:
      'Dalam teknik kendali, komparator membandingkan output aktual dengan target referensi agar sistem bisa mengkalibrasi diri. Evaluasi hasil belajar dan supervisi kelas adalah sensor koreksi bagi kepala sekolah.',
    checkMethod: 'Pantau komponen IC2: pastikan temuan supervisi benar-benar kembali ke U1 menjadi perbaikan nyata.',
  },
];
