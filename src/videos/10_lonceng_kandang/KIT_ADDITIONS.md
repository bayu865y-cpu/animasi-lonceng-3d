# KIT ADDITIONS — Lonceng Kandang yang Bunyi Sendiri (stok #6, 9 Des 2026)

Catatan: story ini MEMAKAI kit Engine v1 + KampungWorld apa adanya, dengan
prop & pola story-local di `set.tsx` / `stage.ts` / `takes.ts` di bawah.
Tidak ada perubahan pada kit bersama (engine), tidak ada aksi atau ekspresi
baru — semua aksi (`present`, `talk`, `think`, `point`, `shrug`, `cheer`,
`proud`, `eureka`, `lookSide`, `tiredWalk`, `pull`) dan ekspresi
(`neutral`, `confused`, `determined`, `surprised`, `happy`, `suspicious`,
`proud`) sudah ada di rig.

## §1 Tiang lonceng + lonceng berayun (prop hero)

- `BellPostProp` di `set.tsx`: dua tiang kayu (-22,2 / -20,8, z 3,4,
  tinggi 2,5 m) + balok atas y 2,45 + lonceng kuningan (badan silinder
  r 0,13/0,2 h 0,28 + rim + genta, metalness 0,6) + tali (silinder
  r 0,015 h 0,9 dari y 1,95 ke 1,05) + lampu kecil di balok.
- `ringK` (0..1) dari `stage.ts` menggerakkan ayunan:
  `rotation.z = 0,28 * ringK * sin(f * 0,55)` di poros balok; tali ikut
  bergoyang dengan fase +0,5. Lonceng berayun saat: hook kata
  "berbunyi", temu kata "lonceng", end kata "menarik".
- `StrawDust`: debu jerami di sekitar tiang, terlihat saat
  `max(ringK, headbuttK) > 0,01`.
- ATURAN PENEMPATAN: tiang di (-21,5, 3,4) — di TIMUR tempat Pak Darno
  biasa berdiri (-24, 2,6), supaya tiang tidak menembus garis pandang
  MCU tokoh (az 25). Jangan taruh subjek TEPAT di belakang tiang dari
  kamera manapun (FGBLOCK/OCCL). Pak Darno di end pindah ke
  (-21,5, 4,2) — di SELATAN tiang — supaya tiang tidak menembus badannya
  dari kamera selatan (F26 az -15).

## §2 Kambing berwajah (Poin 29 — hewan ikut berperan)

- `GoatProp` di `set.tsx`: model menghadap +x (ry memutar); badan box
  0,85 x 0,42 x 0,32 y 0,62; 4 kaki silinder; kepala box di (0,5, 0,85)
  dengan moncong, 2 tanduk kerucut, 2 telinga, MATA di KEDUA sisi kepala
  (sphere r 0,025, terlihat dari profil maupun depan), mulut garis,
  jenggot kerucut; ekor.
- `headbuttK` (0..1): badan melompat +0,22 ke arah hadap (offset lokal
  +x) + kepala menunduk `rotation.z = -0,5*headbuttK`. Dua dentuman di
  temu (pada "menanduk" dan 30 frame sesudahnya) — mekanisme ditunjukkan
  gambar bergerak: tanduk -> tiang goyang -> tali tertarik -> lonceng
  berbunyi (bukan klaim narasi saja).
- `smile` (0..1): mulut garis diganti busur torus senyum di end
  (setelah kata "kambing").
- Lonceng kecil emas + kalung merah di leher HANYA untuk kambing hero
  (motif visual berulang, Poin 20 — lonceng kecil di leher kambing,
  lonceng besar di tiang, lonceng di papan tally).
- Kawanan padang: 4 `GoatProp` statis di (-3,5, 26), (2, 26,5),
  (-6, 25), (5, 24) — beda warna (krem/cokelat muda), skala 0,9-1,05,
  hadap berbeda (Poin 27: kerumunan berwajah beda, jangan clone).
- Kambing adalah PROP (bukan karakter): 3 rect TETAP per posisi di
  `takes.ts` — `kambingGudang` (pintu gudang, temu F19), `kambing`
  (tiang lonceng, temu F20-22 + penjelasan), `kambingEnd` (end F27).
  Posisi stage HARUS sama dengan rect itu pada key yang memakainya.

## §3 Jam dinding + papan tally (Poin 21 reprise, Poin 28 papan bukti)

- `ClockProp`: jam dinding r 0,35 di fasad (-27,3, 1,95, 1,74),
  tekstur canvas — muka putih, 12 tick, jarum 17:00 (clockK 1) atau
  16:55 (clockK 0). Video ini selalu 17:00 — jam kembali 3x (hook F2,
  korban1 F8, end F26); yang berubah adalah SIAPA yang membunyikannya.
- `TallyBoardProp`: papan 1,4 x 1,0 di fasad (-20,5, 1,6, 1,74),
  tekstur canvas "LONCENG BERBUNYI" + baris SENIN/SELASA/RABU 17:00
  dengan centang hijau; baris i terlihat bila `tallyK > i` (0 hook,
  1 korban1/korban2, 2 bukti/selidik/temu, 3 penjelasan/end).

## §4 Zona peternakan dari KampungWorld

- Fasad warung = "PETERNAKAN" (kit `Warung`, fg teal), bengkel =
  "RUMAH" (bg cokelat #8a5a32). Tidak ada TOD malam penuh di engine —
  "malam" gudang dibaca dari kanopi gelap + 1 lampu hangat + narasi
  "sampai malam"; langit SKY_V5 tetap biru siang (batas engine, sama
  seperti Pesulap/Kapur).
- `FenceX`: pagar kayu 2 rel sepanjang sumbu x (pagar kandang z 6,5
  x -29..-19; pagar padang z 21,5 x -10..10).
- `HayStack` (kerucut r 0,8 h 1,3) + `HayBale` (silinder tidur r 0,55
  h 0,9 + 2 sabuk gelap) — 2 di depan kandang, 2 di padang, 1 di gudang.
- `BenchProp` (bangku teras (18,5, 5,0) + sandaran) + 2 `MilkBucketProp`
  (ember logam + susu putih) + `SusuBoardProp` (papan "SUSU SEGAR
  Rp 5.000 / LITER" hijau di atas 2 tiang).
- `ShedProp`: gudang jerami (-32,2, 4,2) + pintu timur + papan
  "GUDANG JERAMI". `DarkCanopy`: bidang gelap 5x6 m y 3,2 di atas Z4.
  `BackdropFence`: pagar barat 1,8 m + 3 rel + 2 semak (pola Kapur).
- `TallTree`: pohon tinggi (batang + 3 tajuk) di (-4, -3), (10, -3),
  (-12, 24), (10, 24) — mengisi langit di WS (pelajaran dari cacat
  Pesulap/Kapur: langit biru kosong + awan elips).
- `BarnLamp`: tiang lampu + bola hangat di (-30,8, 3,0) + pointLight
  (cahaya hangat Z4).
- Lampu di `look.ts`: 3 bohlam warung (kit) + lampu gudang + lampu
  teras + lampu tiang lonceng. SHAFTS: tiang lonceng + padang.

## §5 Aturan kamera / staging yang dipakai

- Gaya B hard-cut, 28 framing, 7/7 ukuran (ECU 2, CU 12, MCU 8, MS 1,
  FS 1, WS 3, EWS 1), push-in 8/28 = 29%, move eksplisit arc x6,
  dolly x9, pullpush x1, whip x3 (F8, F9, F22); 9 kunci pertama tiap
  take tanpa move (framing awal). 'crane' F26 FS end = parameter.
  REV Poin 36: ECU 3 -> 2 (F5/F14 ECU tali tipis -> CU taliLonceng),
  F8 CU jam -> ECU jam; F15 arc -> dolly, F17 pullpush -> dolly
  (busur/ayunan masuk fasad/jerami setelah rect F14 membesar),
  F6 arc -> dolly (busur lewat tiang lonceng, tiang menutupi frame
  di tengah transisi F5->F6, s0270); F8 dolly -> whip + F9 arc ->
  whip (insert jam lintas zona 30 m, s0360 — whip = hard cut insert).
  REV v4: F6 dipicu 'utuh.' -> 'talinya' (hold CU rancher cuma 14f
  karena 'utuh.' kata terakhir beat — 'talinya' memberi hold 40f;
  s0270 v4 kini CU rancher utuh, tiang tidak lagi menutupi frame).
- `smooth: 0` + `track: 2` pada SEMUA key di ujung cut jauh (pola
  Kapur/Pesulap); `arc: 0` di semua key. Kunci PERTAMA tiap take WAJIB
  `smooth: 0` juga (REV gates v2): camAt merata-rata kamera ±5 frame —
  tanpa smooth: 0 di kunci sumber, jendela itu masuk ke transisi
  teleport berikutnya dan kamera terseret (hook0 CROP: anchor bergeser
  2,5 m ke barat daya). Pola Kapur: 26/28 key memakai smooth: 0.
- Over-shoulder F17 (pola Kapur F17, REV gates v1+v2): pengamat shopper2
  1,49 m dari Pak Darno di az -50 (15° off-axis dari kamera az -65 —
  pola Kapur: Dodi 11° off-axis, kepala di tepi kanan). Pengamat
  DEWASA BERTOPO FEDORA harus LEBIH off-axis: kotak kepala shopper2
  selebar 0,72 m karena wHalf topi fedora (bukan 0,25 m seperti anak
  tanpa topi) — di az -53 kotaknya menelan anchor (FGBLOCK 50%).
  EDGE warning di sini EXPECTED.
- Pagar kandang x -27..-19 dengan CELAH GERBANG x -29..-27 di ujung
  barat (REV gates v1): pejalan selidik lewat celah ini; pagar penuh
  membuat pejalan menembus pagar (OCCL + LOGIC).
- Tiang lonceng didaftarkan sebagai DUA kotak tiang saja (REV gates v1):
  satu kotak gemuk menelan tali lonceng (OCCL) dan jalur kamera
  F23->F24 (CAMIN). Tali + lonceng di antara tiang TIDAK didaftarkan.
- Tumpukan jerami selatan di (-28,2, 8,8) dan jerami gudang di
  (-32,3, 8,3) — jauh dari jalan pejalan selidik, kamera MS temu F19,
  dan ayunan pullpush F17 (REV gates v1).
- ECU tiang memakai rect `tiangAtas` (balok + lonceng, y 1,75..2,25)
  supaya kamera CU dekat dan tetap di selatan pagar (REV gates v1:
  rect tiang penuh mendorong kamera ke utara pagar).
- F28 end memakai CU (bukan MCU): kamera MCU jatuh di balik pagar
  kandang (OCCL wajah + CAMIN). F23 penjelasan memakai az -55
  (barat laut): latar fasad + jam + papan tally, jalur dolly ke CU
  lonceng lewat utara tiang. F28 memakai move 'dolly' (bukan 'arc',
  REV gates v2): busur arc dari F27 membengkak ke selatan sampai
  z 6,37 (di muka pagar); jalur lurus dolly maks z 6,10.
- F19 temu memakai az 90 (kamera timur kambing, di utara pagar) —
  REV gates v2: kamera F19 di selatan pagar + kamera F20 di utara
  pagar = busur arc PASTI menyeberangi pagar (CAMIN 1f). Kedua kamera
  harus di sisi pagar yang sama.
- Kambing di tiang menghadap tiang (ry 0,45, timur laut) — bukan π/2
  (utara): tandukan harus menuju tiang dan wajah harus terlihat dari
  kamera tenggara F20. Di end, kambing MENOLEH ke kamera (ry π -> 0)
  tepat pada cut F27 — kalau tetap ry π, kamera timur F27 hanya
  melihat bokong kambing yang tersenyum (REV gates v2).
- Anggota rombongan end JANGAN berdiri di dekat bidang kamera CU
  (REV gates v2): oldman di (-24,5, 5,4) punya dz 0,28 dari kamera
  F28 — satu pipinya nyaris di bidang kamera sehingga proyeksinya
  meledak ke nx 4564 dan menelan anchor (FGBLOCK 100% di frame
  terakhir). Pindah ke (-24,5, 4,6) (dz ~1,0).
- Tumpukan jerami selatan (-29,8, 8,5) dan jerami gudang (-31,8, 7,8)
  JAUH dari kamera F17 (-29,9, 6,4) — pelajaran Kapur: semak 0,43 m
  dari kamera = gumpalan hijau 25% frame. Semak/foreground WAJIB dicek
  jaraknya ke SEMUA posisi kamera.
- ECU insert WAJIB hold >= 0,3 dtk, ideal >= 0,5 dtk (F5 dur 0,5;
  F14 dur 0,75; F22 dur 0,75) — pelajaran Kapur.
- RECT PROP HARUS = UKURAN ASLI PROP (REV Poin 36, 9 Des 2026): rect
  yang lebih kecil dari prop membuat kamera terlalu dekat dan prop
  TERPOTONG tepi frame. Yang dikoreksi: lonceng 0,3 -> Ø 0,44 x 0,5
  (bibir + badan + gantungan); jam 0,35 -> Ø 0,7 (diameter, bukan
  jari-jari); kambingGudang 0,5x0,45 -> 1,1x1,13 (badan utuh);
  kambing/kambingEnd (badan) -> kambingHead/kambingEndHead (KEPALA
  0,5x0,4 — CU badan utuh mendorong kamera ke selatan pagar);
  tali (0,1x0,45, garis tipis) -> taliLonceng (0,6x1,4, lonceng +
  tali utuh + bola). ECU/CU prop tipis (tali saja) DILARANG — prop
  harus memenuhi frame + utuh + berdetail.
- POIN 33 — LENGAN DI CU/MCU (REV 9 Des 2026, dari MP4 final Kapur +
  Pesulap): di CU/MCU HANYA 'idle' (lengan di sisi) atau 'talk' (MCU
  saja, 1 lengan dekat badan) atau 'proud' (tangan di pinggang).
  DILARANG di CU/MCU: point (lengan horizontal keluar frame),
  present/wave/cheer/eureka (lengan ke atas keluar frame), shrug
  (kedua lengan menyilang jadi coretan X di dada), think (tangan ke
  dagu + lengan menyilang dada — di MCU F17 terbukti jadi coretan
  gelap di dada). Gestur besar (present/point/wave/cheer/eureka)
  HANYA di MS/WS/FS. Ekspresi wajah yang membawa emosi di CU/MCU,
  bukan lengan.
- POIN 34 — TIDAK ADA FRAME KOSONG (REV 9 Des 2026): tiap detik harus
  ada subjek/prop di frame. Yang diperbaiki: kawanan dirapatkan ke
  x -2,5..2 supaya masuk WS padang F1 (sebelumnya 3/4 kambing di luar
  frame); kambing hero dari (-1, 24,5) ke (0, 24) (sebelumnya
  tersembunyi di balik Pak Darno); kambing end berjalan di DEPAN
  rombongan (z 5,8) bukan di balik penonton; gulungan jerami
  (-24,5, 8,6) pindah ke (-26,5, 9,2) (sebelumnya bola cokelat raksasa
  di depan kamera FS end); rombongan end menonton dari LUAR pagar
  (z 7,0..7,5) supaya rel pagar tidak membelah dada mereka. Cek
  sampling 1 frame/3 detik, bukan cuma still key frame. CATATAN v4:
  jalan kambing end (-18, 5,8) -> (-21, 5,8) DICOBA lalu DIBATALKAN —
  kamera CU F27 ikut ke barat dan menembus pagar (CAMIN) + shopper2
  menempel kamera (FGBLOCK); jalan akhir tetap (-15, 5,8) ->
  (-19, 5,8). REV v5: jalan awal digeser timur (-15, 5,8) ->
  (-14, 5,8) (akhir TETAP -19, 5,8) — kambing kini UTUH di f1350,
  bukan setengah terpotong (lihat §6).
- POIN 35 — PERMUKAAN BERTEKSTUR (REV 9 Des 2026): lantai Z4 gelap
  (DarkGround #2a1e14 di atas trotoar terang — zona "malam" harus
  GELAP, bukan lantai terang); jalan tanah + jerami berserakan di
  foreground padang (sepertiga bawah WS F1 tadinya rumput kosong);
  lis papan di muka timur gudang (dinding 2,4x2,4 datar). REV v4:
  DarkGround diperluas x -34..-27 -> x -34..-25 (rancher selidik di
  (-26,5, 4,8) di luar bidang lama — lantainya terang di f0840 v2).
- POIN 32 — KARAKTER BERBADAN (REV 9 Des 2026): siluet 5 karakter
  sudah beda maksimal di level story (rompi/dress/setelan, fedora/
  boater/cap, kacamata, kumis, skala 0,95-1,1, palet beda) + torso
  berisi (rompi berkancing + ikat pinggang, dress bermotif dots).
  Lengan stick tipis + badan lidi adalah batas RIG bersama — TIDAK
  diperbaiki di story ini (PERBANDINGAN.md: studi rig terpisah);
  bank 'rancher' dipakai Pesulap + Kapur juga, jadi TIDAK diedit.
- POIN 37 — CAPTION MAKS 2 KATA: CAPS di timeline.ts sudah semua
  pasangan 2 kata ([0,1],[2,3],...,[110,110]) — tidak ada caption
  3 kata, tidak membungkus. Terverifikasi di still (semua caption
  1-2 kata).
- LANGIT (REV 9 Des 2026): F1 WS padang el 8 -> 12 (langit + awan
  elips tadinya ~25% frame atas); 4 pohon tinggi tetap mengisi
  langit. Langit biru + awan elips adalah batas SKY_V5 (sama di
  semua TOD) — dikurangi lewat el + pohon, bukan dihilangkan.
- TEKS DUNIA UTUH (REV 9 Des 2026): jam 17:00 utuh di ECU F8
  (rect dikoreksi); "PETERNAKAN" utuh di WS kandang F3 (cek sampling);
  REV v5: di FS end F26 papan "PETERNAKAN" kini UTUH (fov 50 -> 56,
  push 1,04 -> 0,85, kamera mundur ke (-25,9, 22,5) — lihat §6).
- Bukti memakai az 180 (pola Kapur F13): Kakek di (-20, 4,0) cukup
  jauh dari fasad (z 1,7) supaya kamera CU az 180 tidak masuk fasad,
  dan garis pandang bersih dari tiang timur (REV gates v1: di
  (-20,5, 4,0) tepi barat kotak kepala Kakek menyentuh kotak tiang).
- Penjelasan F23 el 12: kamera melompati pagar kandang (pelajaran
  Pesulap F23: el rendah + tiang di depan = OCCL).
- KICKS di T('hook','berbunyi'), T('temu','berbunyi.'),
  T('end','menarik'). WHIPS: [], FLASHES: [].
- TOD: golden (0) -> day kilas balik (30,23) -> golden (37,05).
  MOOD: 0,5 sore -> 0,85 malam gudang -> 0,3 kilas balik siang ->
  0,6 penjelasan -> 0,5 end sore besok.

## §6 REV v5 — perbaikan 3 cacat shot lebar (9 Des 2026, 21:16-22:00 WIB)

Naskah/durasi TIDAK berubah (111 kata, 9 shot, 48,85 dtk, 1466 frame).
Engine bersama TIDAK disentuh — hanya `takes.ts`, `stage.ts`,
`set.tsx`, `solids.ts` story. Verifikasi: tsc bersih, gates PASS
hard=0 waived=0 warnings=63 (identik v4 — 4 kunci EDGE yang sama:
bukti1 x1, selidik0 x12, selidik1 x17, tokoh1 x33; tanpa CAMIN /
FGBLOCK / OCCL / CROP baru). 3 still baru 1080x1920 di
`code/out/stills-lonceng-v5/` (f0020, f1095, f1350) — dibaca sendiri,
ketiga cacat BERES (lihat tabel di bawah).

### F26 FS end (f1350) — papan + kambing + sepertiga bawah
- `takes.ts`: fov 50 -> 56, push 1,04 -> 0,85 (kamera mundur ke
  (-25,9, 22,5)). Papan "PETERNAKAN" kini UTUH lengkap dengan bingkai.
- `stage.ts`: jalan kambing awal (-15, 5,8) -> (-14, 5,8); akhir
  TETAP (-19, 5,8) — kamera CU F27 + busur dolly F26->F27 tidak
  berubah. Alasan (terbukti skrip debug `debug-cam-lonceng.ts`,
  proyeksi NDC engine): di f1350 kambing di x -17,8 jatuh TEPAT di
  belakang shopper2 (bearing sama, beda 1,1° saja) sehingga tertutup
  badannya — hanya ekornya mengintip di tepi kanan. Dari x -14
  kambing berjalan MASUK dari tepi kanan selama F26 (walk-in); di
  f1350 NDC badan 0,75-0,90 — UTUH di kanan frame, jelas dari
  shopper2 (NDC 0,57-0,70). Ia baru lewat di belakang rombongan
  menjelang cut F27 (f1400 NDC 0,38 — lalu CU F27 menampilkannya).
- `set.tsx` + `solids.ts`: 3 gulungan v5 DIHAPUS (-25, 10), (-23, 9,5),
  (-25,5, 14) beserta kotak tabrakannya — di still v5 iterasi 1
  mereka muncul RAKSASA + blur di sepertiga bawah (jarak 8-13 m,
  DOF FS kuat) dan mendominasi frame. Pengganti: `DirtCrossing`
  (pita tanah 6x2 m di (-24, 15) + 2 alur gelap + lajur tengah
  terang, selebar frame bawah) + `KandangStraw` 12 -> 16 bola.
  Dua gulungan lama (-27, 8,6) / (-26,5, 9,2) dipertahankan: di luar
  frame F26 (NDC -1,06 / -1,3), tetap jadi isi set dari sudut lain.
- ATURAN BARU (pelajaran v5): jangan taruh objek besar (gulungan
  jerami Ø 1,1 m) dalam 8-13 m di depan kamera shot lebar — pada
  jarak itu + DOF shot lebar, ia jadi gumpalan blur 15-25% lebar
  frame. Foreground shot lebar diisi BIDANG bertekstur (jalan
  beralur / jalur tanah melintang / jerami kecil r <= 0,16), bukan
  objek besar. Objek besar hanya di tepi frame atau jauh dari kamera.
- Sisa minor f1350: tiang listrik kit di tepi kanan (terpotong
  setengah, tidak menutupi subjek); papan tally sebagian tertutup
  tiang lonceng (sudah begitu sejak v4); sepotong kecil gulungan lama
  mengintip di tepi kiri bawah; langit biru + awan elips ~30% atas
  (batas SKY_V5, sama di semua video).

### F1 hook WS (f0020) — foreground + langit
- `takes.ts`: el 12 -> 16 (pita langit ~30% -> ~15%, pohon mengisi
  sisi). `set.tsx`: DirtPath dilebarkan 3 -> 4 m, alur roda 2 -> 4
  lajur + 1 lajur tengah terang; StrawScatter diperbesar (r 0,06-0,09
  -> 0,09-0,16) + ditambah jadi 16 bola.
- `set.tsx` + `solids.ts`: 2 gulungan v5 (±1,8, 26,5) DIHAPUS beserta
  kotak tabrakannya — di still v5 iterasi 1 mereka muncul RAKSASA +
  blur di sudut bawah kiri/kanan (jarak 7 m dari kamera hook) dan
  menutupi kambing kawanan di tepi. Foreground kini: jalan beralur +
  6-7 bola jerami yang jelas terlihat; kambing kawanan utuh (kecuali
  2 ekor di tepi frame yang terpotong sebagian — bukan subjek utama).
- Sisa minor f0020: awan elips masih ada di atas (dipotong pohon);
  caption "lonceng kandang" 2 kata, 1 baris, tidak menutupi subjek.

### F22 ECU lonceng (f1095) — objek terpotong di tepi atas
- `takes.ts`: push 1,07 -> 1,02 + sx 0,15, sy -0,15 (geser framing
  sedikit ke barat-bawah). Bola emas lampu kini UTUH penuh di tengah
  atas; 2 bohlam putih fasad utuh di sudut atas; huruf "KAN" dari
  papan lain HILANG dari tepi kiri (hanya serpihan teal tipis tepi
  papan di y ~500 — bukan huruf terpotong). Lonceng tetap besar
  (~55% lebar frame, >= 40% syarat Poin 36), utuh, metalik, tajam;
  tali menggantung sampai bawah frame (terpotong di bawah — natural,
  tali berlanjut keluar frame).
- ATURAN BARU: `sx`/`sy` (opsi Setup, dibaca `rectFor`) adalah alat
  geser framing ECU tanpa mengubah fov/push — sx positif menggeser
  isi frame ke kanan, sy negatif ke bawah. Berguna saat objek asing
  masuk tepi frame ECU.

### Tabel perbandingan still v5 (iterasi 2) vs v2

| Shot | v2 (cacat) | v5 iterasi 2 (hasil baca sendiri) |
|---|---|---|
| F26 f1350 papan | "ETERNAKAN" terpotong | "PETERNAKAN" UTUH + bingkai |
| F26 f1350 kambing | terpotong setengah di tepi kanan | UTUH di kanan frame (NDC 0,75-0,90), kepala + tanduk + 4 kaki terlihat |
| F26 f1350 bawah | ~30% tanah gelap datar kosong | DirtCrossing + jerami + garis aspal; tanpa gulungan raksasa |
| F1 f0020 bawah | bidang cokelat datar + 3 bola kecil | jalan 4 lajur beralur + 6-7 bola jerami jelas |
| F1 f0020 langit | biru + awan elips ~30% | ~15%, pohon mengisi sisi |
| F22 f1095 tepi atas | bola emas + lingkaran putih + "KAN" terpotong | bola emas + 2 bohlam UTUH penuh; "KAN" hilang |
| F22 f1095 lonceng | ~75% utuh metalik | ~55% utuh metalik tajam (>= 40% Poin 36) |

### Masalah yang belum selesai (jujur)
- Langit biru + awan elips masih ada di FS end (~30% atas) — batas
  engine SKY_V5, sama di Pesulap/Kapur; dikurangi lewat el + pohon,
  bukan dihilangkan.
- Tiang listrik kit di tepi kanan FS end (terpotong setengah) dan
  sepotong gulungan lama di tepi kiri bawah — minor, di tepi frame.
- Papan tally sebagian tertutup tiang lonceng di FS end (sejak v4).
- Video BELUM di-render ke GitHub — masih menunggu gerbang tahap 3
  workflow (MP4 final wajib diunduh + dicek 1 frame/3 detik) setelah
  upload repo. Suara/narasi masih ditunda (perintah L).
