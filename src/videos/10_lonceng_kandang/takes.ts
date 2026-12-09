// Continuous camera takes for "Lonceng Kandang yang Bunyi Sendiri" (9 Des 2026)
// Aturan KOREKSI tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN §3.2/§3.3/§3.6):
//   - 1 DUNIA (peternakan) + 4 ZONA + perubahan waktu (sore golden 17:00
//     -> malam gudang golden + MOOD 0,85 -> kilas balik day siang ->
//     sore golden besok).
//   - GAYA B hard-cut: 1 beat = 2-4 framing; total 28 framing,
//     rata-rata ~1,74 dtk/framing; cut tepat pada kata narasi; whip saat
//     reveal lonceng berbunyi (F22). Engine TIDAK PUNYA dissolve — jangan
//     tulis dissolve di sini.
//   - Rotasi skala: 7 dari 7 ukuran dipakai (ECU, CU, MCU, MS, FS, WS, EWS).
//   - 2 framing berurutan harus beda minimal 1 dari skala/sudut/gerak;
//     boleh mirip bila subjek/detail berubah, maksimal 2 berturut-turut.
//   - Kosakata move engine: 'arc' | 'pullpush' | 'pan' | 'dolly' | 'whip';
//     push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
//   - Caption 1-2 kata (engine sudah benar); kuning BELUM ADA di engine 3D.
//   - Push-in (hold + push creep): 8/28 framing (29%). Move eksplisit:
//     arc x6, dolly x9, pullpush x1, whip x3 = 19; 9 kunci pertama tiap
//     take tanpa move (framing awal). 'crane' di F26 FS end adalah
//     PARAMETER (crane 2), bukan move.
//     REV Poin 36/gates: F15 bukti arc -> dolly (busur masuk fasad),
//     F17 selidik pullpush -> dolly (ayunan masuk tumpukan jerami),
//     F6 tokoh arc -> dolly (busur lewat tiang lonceng, tiang menutupi
//     frame di tengah transisi F5->F6, s0270). REV Poin 34: F8 ECU jam
//     dolly -> whip + F9 arc -> whip (insert jam lintas zona 30 m —
//     dolly/arc lambat melewati trotoar/rumput kosong, s0360; whip
//     cepat = hard cut insert, konsisten dengan whip F22).
//   - ATURAN smooth/track (ditemukan di Pesulap saat gates FAIL 354):
//     camAt merata-rata posisi kamera ±5 frame — di cut ke subjek JAUH
//     (zona lain) kamera hasil blend menunjuk ke ruang kosong dan subjek
//     ter-CROP. Jadi SETIAP key di ujung cut jauh memakai smooth: 0
//     (tanpa blend antar key), dan key SUMBER juga track: 2 (jendela
//     smoothing anchor ±2/30 dtk supaya tidak menyeberangi cut).
//     Berlaku untuk F2/F3, F7/F8, F9/F10, F13/F14, F16/F17, F19/F20,
//     F22/F23, F25/F26.
//   - EWS hanya untuk subjek TUNGGAL/rapat (pola Pesulap: EWS selidik =
//     1 orang, fov 22). Grup LEBAR di EWS fov 22 mendorong kamera
//     melewati far plane 80 m sehingga wajah ter-CROP (proyeksi z=1,00).
//     Establishing grup = WS fov 55, dan grup dirapatkan.
//   - Kambing adalah PROP (bukan karakter): rect per posisi —
//     kambingGudang (badan UTUH di pintu gudang, temu F19),
//     kambingHead (KEPALA di tiang, temu F20 — CU badan utuh 1,25 m
//     mendorong kamera ke selatan pagar; CU kepala = wajah + tandukan),
//     kambingEndHead (KEPALA di ujung jalan end, F27 — senyum + mata).
//     Posisi stage HARUS sama dengan rect itu pada key yang memakainya.
//     Mata kambing di SISI kepala — kamera head-on (az 90, ry 0) TIDAK
//     melihat mata; kambing harus menghadap 3/4 ke kamera (ry -0,6
//     untuk kamera timur, ry 0,45 untuk kamera tenggara) — REV Poin 36.
//   - Over-shoulder F17 (pola Kopi F9 + Pesulap F18 + Kapur F17): subjek
//     rancher, pengamat shopper2 1,49 m darinya (az -58), kamera az -65
//     fov 22 (TELE). EDGE warning di sini EXPECTED (kepala di tepi),
//     seperti di Keranjang v2/Kopi/Pesulap/Kapur — jangan "memperbaiki"
//     sampai efek over-shoulder-nya hilang. Verifikasi dengan still.
//   - Framing kunci (over-shoulder, ECU reveal) minimal ~1,2 dtk;
//     bila kata pemicunya hanya 1 kata, geser key berikutnya ke kata
//     ke-3 sesudahnya. ECU insert WAJIB hold >= 0,3 dtk, ideal >= 0,5 dtk
//     (pelajaran Kapur: ECU hold 0,09 dtk jadi flash, prop keluar frame).
//   - Setiap key set arc: 0 (pola Keranjang v2 — ARC_DRIFT ±5° berbahaya
//     di dekat fasad dan tiang lonceng).
//   - Tiang lonceng di (-21,5, 3,4), di TIMUR sumbu kamera tokoh —
//     jangan taruh subjek TEPAT di belakang tiang dari kamera manapun
//     (FGBLOCK/OCCL). Bukti memakai az 180 (pola Kapur F13) karena
//     Kakek di (-20,5, 4,0) cukup jauh dari fasad (z 1,7).
//
// DAFTAR FRAMING per beat (zona | skala | az/el | gerak):
//   hook       Z2->Z1   WS padang az 0 el 16 fov 55 hold (REV v5: el 12 -> 16,
//                        pita langit ~30% -> ~20%; jalan + jerami diperkaya)
//                        -> WS kandang az 15 el 6 dolly
//                        -> CU rancher az 20 el 4 arc
//   tokoh      Z1        MCU rancher az 25 el 4 hold
//                        -> CU taliLonceng az 30 el 10 dolly
//                        -> CU rancher az -20 el 4 arc
//   korban1    Z2->Z1   MCU youngwoman az 10 el 4 hold
//                        -> ECU jam az 0 el 5 dolly
//                        -> MCU youngwoman az -25 el 5 arc
//   korban2    Z3        WS teras az -15 el 6 hold
//                        -> CU youngman az 15 el 4 arc
//                        -> MCU youngman az -20 el 5 pullpush
//   bukti      Z1        CU oldman az 180 el 4 hold
//                        -> CU taliLonceng az 60 el 25 dolly
//                        -> MCU oldman az 180 el 6 arc
//   selidik    Z4        EWS shopper2 az 90 el 8 fov 22 hold
//                        -> MCU rancher az -65 el 4 fov 22 pullpush (OVER-SHOULDER)
//                        -> CU shopper2 az -20 el 5 arc
//   temu       Z4->Z1    MS kambingGudang az 90 el 4 dolly
//                        -> CU kambingHead az 45 el -4 arc (low angle)
//                        -> CU tiangAtas az 25 el 6 arc
//                        -> ECU lonceng az 30 el 10 whip
//   penjelasan Z1        MCU rancher az -55 el 12 hold
//                        -> CU lonceng az 120 el 25 dolly (dur 1,5)
//                        -> MCU rancher az -15 el 8 arc
//   end        Z1        FS grup az -15 el 5 fov 56 crane 2 (REV v5: fov 50 -> 56,
//                        push 1.04 -> 0.85 — mundurkan kamera supaya papan
//                        "PETERNAKAN" (x -25,6..-22,4) UTUH + kambing
//                        jalan end UTUH di frame; jalan kambing awal
//                        -15 -> -16,5 (titik akhir -19 tetap, kamera CU
//                        F27 + busur F26->F27 TIDAK berubah)
//                        -> CU kambingEndHead az 90 el 3 dolly
//                        -> CU rancher az -10 el 5 arc
// Zona: Z1 kandang, Z2 padang, Z3 teras rumah, Z4 gudang jerami.
// Pindah zona: Z2->Z1 (hook), Z1->Z2 (korban1), Z2->Z3 (korban2),
// Z3->Z1 (bukti), Z1->Z4 (selidik), Z4->Z1 (temu) = 6x.
// Waktu: sore golden (hook-bukti) -> malam golden (selidik) ->
// kilas balik day (temu) -> sore golden (penjelasan, end besok).
//
// Wajib ada (TONTON_ULANG §5): wide/establishing ✓ (WS hook/korban2,
// FS end, EWS selidik), low angle ✓ (temu F20 el -4), high
// angle/crane ✓ (crane 2 end, el 5-12 hook/selidik/penjelasan),
// over-shoulder ✓ (selidik F17 MCU fov 22), ECU insert prop ✓
// (korban1 F8 ECU jam, temu F22 ECU lonceng,
// ecu: true).
//
// ECU pada prop memakai rect GROUP — framing ketat yang benar; opsi
// ecu: true membebaskan checker head-box. Rect ECU HARUS mencakup prop
// UTUH + konteks (pola Kopi: rect tepat sebesar prop membuat kamera
// terlalu dekat dan prop jadi dinding blur).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // lonceng + tali UTUH (REV Poin 36): lonceng kuningan + tali 0,9 m +
  // bola kayu — SATU unit vertikal, dipakai F5/F14 sebagai CU (bukan
  // ECU tali tipis: tali 0,03 m saja jadi garis tipis di lautan dinding
  // datar, cacat Kapur t_008/t_016). Bell 0,44 m -> ~36% lebar frame CU.
  taliLonceng: [[-21.5, 1.75, 3.4], [0.6, 1.4, 0.4]],
  // lonceng kuningan di tiang (-21,5, 3,4), pusat y ~2,05 — UKURAN
  // ASLI: bibir lonceng r 0,22 (Ø 0,44), badan + gantungan 0,5 tinggi
  // (REV Poin 36: rect lama 0,3 membuat lonceng TERPOTONG tepi di ECU
  // F22, cacat Pesulap t_015).
  lonceng: [[-21.5, 2.05, 3.4], [0.44, 0.5, 0.3]],
  // tiang lonceng + balok atas (-21,5, 3,4), y 0..2,5, x -22,26..-20,74
  tiang: [[-21.5, 1.25, 3.4], [1.52, 2.5, 0.3]],
  // bagian ATAS tiang (balok + lonceng bergoyang), y 1,75..2,25 — rect
  // kecil supaya kamera CU F21 dekat (di selatan pagar, bukan di
  // baliknya): rect tiang penuh 1,2 m mendorong kamera ~3,3 m ke
  // utara pagar kandang (REV gates v1).
  tiangAtas: [[-21.5, 2.0, 3.4], [0.7, 0.5, 0.3]],
  // jam dinding di fasad kandang (-27,3, 1,95, 1,74) — UKURAN ASLI:
  // muka jam Ø 0,7 (REV Poin 36: rect lama 0,35 = jari-jari, bukan
  // diameter — kamera terlalu dekat, casing jam terpotong atas/bawah).
  jam: [[-27.3, 1.95, 1.74], [0.7, 0.7, 0.08]],
  // kambing hero di pintu gudang (-31, 5,5), temu F19 — UKURAN ASLI:
  // badan 1,25 panjang x 1,13 tinggi (REV Poin 36: rect lama 0,5x0,45
  // membuat kamera terlalu dekat, kambing meluap + kepala terpotong,
  // mata tidak terlihat karena head-on).
  kambingGudang: [[-31, 0.57, 5.5], [1.1, 1.13, 1.1]],
  // KEPALA kambing hero di tiang (-24, 4,6) — F20 CU low-angle: kepala
  // (+ tanduk + moncong + mata) + rentang lompat tandukan +0,2 ke
  // timur laut (REV Poin 36: CU badan utuh 1,25 m dari az 45 mendorong
  // kamera ke selatan pagar; CU kepala = wajah + tandukan terbaca).
  kambingHead: [[-23.45, 0.82, 4.38], [0.5, 0.4, 0.3]],
  // KEPALA kambing hero di ujung jalan end (-19, 5,8) setelah menoleh
  // ke tenggara (ry -0,6) — F27 CU senyum: moncong + senyum + 1 mata
  // terlihat dari kamera timur (REV Poin 36: head-on ry 0 = mata di
  // sisi kepala tidak terlihat, kambing jadi kulkas pink tanpa mata).
  kambingEndHead: [[-18.59, 0.85, 6.08], [0.5, 0.4, 0.35]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Z2 PADANG (sore, golden) -> Z1 KANDANG: WS padang sebagai establishing (kawanan + pagar + pohon + Pak Darno + Sari), WS kandang travelling masuk (tiang lonceng + papan PETERNAKAN + jam 17:00), CU Pak Darno saat "berbunyi" (lonceng berayun, kick kamera)',
    keys: [
      K(R.hook, ['rancher', 'youngwoman'], 'WS', 0, 16, 55, {push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'ini'), ['rancher', 'youngwoman'], 'WS', 15, 6, 55, {push: 1.04, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'berbunyi'), 'rancher', 'CU', 20, 4, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'tokoh',
    why: 'Z1 KANDANG (sore, golden): MCU Pak Darno memeriksa tali, CU lonceng+tali saat "tali" (REV Poin 36: ECU tali tipis jadi garis di lautan dinding — CU unit lonceng+tali utuh), CU Pak Darno bingung saat "talinya utuh"',
    keys: [
      K(R.tokoh, 'rancher', 'MCU', 25, 4, 40, {push: 1.05, arc: 0, smooth: 0}),
      K(T('tokoh', 'tali'), 'prop:taliLonceng', 'CU', 30, 10, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('tokoh', 'talinya'), 'rancher', 'CU', -20, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'korban1',
    why: 'Z2 PADANG (sore, golden) -> Z1: MCU Sari menghitung jarinya, ECU jam dinding saat "jam" (reprise Poin 21 — jam 17:00 membuktikan "jam lima tepat"; REV Poin 36: rect jam dikoreksi ke Ø 0,7 supaya casing utuh), MCU Sari bangga saat "tidak pernah meleset"',
    keys: [
      K(R.korban1, 'youngwoman', 'MCU', 10, 4, 40, {push: 1.05, arc: 0, smooth: 0}),
      K(T('korban1', 'jam'), 'prop:jam', 'ECU', 0, 5, 40, {ecu: true, move: 'whip', lead: 0.2, dur: 0.5, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('korban1', 'tidak'), 'youngwoman', 'MCU', -25, 5, 40, {move: 'whip', lead: 0.25, dur: 0.5, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'korban2',
    why: 'Z3 TERAS RUMAH (sore, golden): WS teras (tetangga + Sari + bangku + ember susu + papan SUSU SEGAR), CU tetangga tertawa, MCU tetangga menunjuk saat "talinya longgar"',
    keys: [
      K(R.korban2, ['youngman', 'youngwoman'], 'WS', -15, 6, 50, {push: 1.04, arc: 0, smooth: 0}),
      K(T('korban2', 'tertawa.'), 'youngman', 'CU', 15, 4, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.08, arc: 0, smooth: 0, track: 2}),
      K(T('korban2', 'talinya'), 'youngman', 'MCU', -20, 5, 40, {move: 'pullpush', lead: 0.2, dur: 0.8, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'bukti',
    why: 'Z1 KANDANG (sore, golden): CU Kakek memeriksa tali di tiang (kamera az 180 dari utara — pola Kapur F13, supaya busur dolly F13->F14 tidak menyeberangi kepalanya), CU lonceng+tali saat "Tali" kedua (tali kencang — ulang insert dengan detail baru, pola ref05/06; REV Poin 36: bukan ECU tali tipis), MCU Kakek bingung saat "angin sore tidak cukup kuat"',
    keys: [
      K(R.bukti, 'oldman', 'CU', 180, 4, 40, {push: 1.05, arc: 0, smooth: 0}),
      K(T('bukti', 'Tali', 2), 'prop:taliLonceng', 'CU', 60, 25, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('bukti', 'angin'), 'oldman', 'MCU', 180, 6, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'selidik',
    why: 'Z4 GUDANG JERAMI (malam, golden): EWS pembeli susu menyelinap dari selatan gudang (az 90: gudang + pagar + kanopi gelap jadi latar), MCU OVER-SHOULDER dari belakangnya ke arah Pak Darno saat "malam", CU pembeli susu curiga saat "menyentuh lonceng"',
    keys: [
      K(R.selidik, 'shopper2', 'EWS', 90, 8, 22, {push: 1.04, arc: 0, smooth: 0, track: 2}),
      K(T('selidik', 'malam.'), 'rancher', 'MCU', -65, 4, 22, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('selidik', 'menyentuh'), 'shopper2', 'CU', -20, 5, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'temu',
    why: 'KILAS BALIK day: MS kambing di pintu gudang (Z4, dolly) — kamera az 90 dari timur (di utara pagar, supaya busur ke F20 tidak menyeberangi pagar; REV gates v2), kambing menghadap tenggara (mata terlihat dari kamera timur; REV Poin 36); CU low-angle KEPALA kambing saat "menanduk" (el -4 — sudut ekstrem video ini, tandukan pertama; REV Poin 36: CU badan utuh mendorong kamera ke selatan pagar), CU tiang atas + lonceng bergoyang saat "Tandukannya", ECU lonceng WHIP saat "lonceng" (reveal: lonceng berbunyi karena ditanduk; REV Poin 36: rect lonceng dikoreksi ke Ø 0,44 supaya utuh)',
    keys: [
      K(R.temu, 'prop:kambingGudang', 'MS', 90, 4, 44, {move: 'dolly', lead: 0.3, dur: 2.0, push: 1.1, arc: 0, smooth: 0}),
      K(T('temu', 'menanduk'), 'prop:kambingHead', 'CU', 45, -4, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'Tandukannya'), 'prop:tiangAtas', 'CU', 25, 6, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'lonceng'), 'prop:lonceng', 'ECU', 30, 10, 40, {ecu: true, move: 'whip', lead: 0.2, dur: 0.75, push: 1.02, sx: 0.15, sy: -0.15, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'Z1 KANDANG (malam, golden): MCU Pak Darno menjelaskan "Lonceng itu bukan berbunyi sendiri" — az -55 dari barat laut (latar: fasad + jam dinding + papan tally; jalur dolly ke CU lonceng lewat utara tiang, bersih dari kotak tiang — REV gates v1), el 12 supaya kamera melompati pagar kandang (pelajaran Pesulap F23: el rendah + meja/tiang di depan = OCCL), CU lonceng saat "Kambing yang membunyikannya" (dolly lambat 1,5 dtk), MCU Pak Darno bangga saat "karena lonceng artinya waktu makan"',
    keys: [
      K(R.penjelasan, 'rancher', 'MCU', -55, 12, 40, {push: 1.05, arc: 0, smooth: 0}),
      K(T('penjelasan', 'Kambing'), 'prop:lonceng', 'CU', 120, 25, 40, {move: 'dolly', lead: 0.2, dur: 1.5, push: 1.07, arc: 0, smooth: 0}),
      K(T('penjelasan', 'karena'), 'rancher', 'MCU', -15, 8, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06, arc: 0, smooth: 0}),
    ],
  },
  {
    name: 'end',
    why: 'Z1 KANDANG (sore besok, golden): FS crane-up rombongan (Pak Darno menarik tali, kambing berjalan dari timur di depan rombongan, 4 orang menonton dari luar pagar — REV Poin 34: kambing kini terlihat, tidak tersembunyi di balik penonton; rel pagar tidak lagi membelah dada penonton), CU KEPALA kambing tersenyum saat "kambing" (REV Poin 36: menoleh tenggara supaya mata + senyum terlihat), CU Pak Darno bangga saat "datang padanya" (CU, bukan MCU — kamera MCU jatuh di balik pagar kandang, REV gates v1; move dolly — jalur lurus, busur arc menabrak pagar, REV gates v2)',
    keys: [
      K(R.end, ['rancher', 'youngwoman', 'youngman', 'oldman', 'shopper2'], 'FS', -15, 5, 56, {crane: 2, push: 0.85, arc: 0, smooth: 0}),
      K(T('end', 'kambing'), 'prop:kambingEndHead', 'CU', 90, 3, 40, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07, arc: 0, smooth: 0, track: 2}),
      K(T('end', 'padanya.'), 'rancher', 'CU', -10, 5, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06, arc: 0, smooth: 0}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('hook', 'berbunyi'), a: 0.012, z: 0.012}, // lonceng berayun pertama (hook)
  {t: T('temu', 'berbunyi.'), a: 0.012, z: 0.012}, // lonceng berbunyi karena ditanduk (temu)
  {t: T('end', 'menarik'), a: 0.01, z: 0.01}, // Pak Darno menarik tali sendiri (end)
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
