// stage.ts — Lonceng Kandang yang Bunyi Sendiri (9 Des 2026)
// 3D Engine v1 · 1 DUNIA (peternakan, KampungWorld, papan "PETERNAKAN" +
// "RUMAH") + 4 ZONA + perubahan waktu (sore golden 17:00 -> malam gudang
// golden + MOOD 0,85 -> kilas balik day siang -> sore golden besok).
// Zona: Z1 kandang (fasad PETERNAKAN x -24 + tiang lonceng + pagar +
// jerami), Z2 padang rumput (z 22..30, pagar + kawanan kambing + pohon),
// Z3 teras rumah (bengkel "RUMAH" x 22 + bangku + ember susu + papan
// "SUSU SEGAR"), Z4 gudang jerami (gudang x -32,2 + tumpukan jerami +
// kanopi gelap + 1 lampu hangat).
//
// Peta dunia (KampungWorld): fasad warung x -29..-19 (z 1,2..1,7, papan
// di z 1,73), trotoar z 0..12, jalan z 12..21,2, bengkel x 15..29
// (dinamai "RUMAH"). Tiang lonceng di (-21,5, 3,4) — di TIMUR tempat
// Pak Darno biasa berdiri (-24, 2,6), supaya tiang tidak menembus
// garis pandang MCU tokoh (pelajaran: tiang di tengah sumbu kamera =
// FGBLOCK). Karakter engine selalu menghadap kamera (billboard) — arah
// hadap diatur lewat gaze.
//
// Kambing hero (prop berwajah, Poin 29): posisi per shot — padang
// (hook/korban1, di antara kawanan), kandang (-27, 2,2, selidik),
// pintu gudang (temu F19), tiang lonceng (temu F20-22 + penjelasan),
// berjalan dari timur (end F26-28). PROPS di takes.ts memakai rect
// TETAP per posisi (kambingGudang / kambing / kambingEnd) — posisi
// stage HARUS sama dengan rect itu pada key yang memakainya.
// Lonceng kecil di leher kambing hero = motif visual berulang (Poin 20).
//
// Papan tally (Poin 28): "LONCENG BERBUNYI" di fasad, baris SENIN /
// SELASA / RABU 17:00 terisi bertahap (tallyK 0 -> 3). Jam dinding
// (reprise Poin 21): selalu 17:00, kembali 3x (hook F2, korban1 F8,
// end F26) — yang berubah adalah SIAPA yang membunyikannya.
// Aksi: 'pull' (menarik tali) sudah ada di rig; menanduk ditunjukkan
// lewat headbuttK (kambing melompat + kepala menunduk) + tiang
// bergoyang + tali tertarik + lonceng berayun (ringK).
import {TOTAL, shotAt, W, cl, sm01} from '../../engine/core/clock';
import {autoGaze, type Key} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** lonceng berayun 0..1 */
  ringK: number;
  /** kambing menanduk 0..1 (lompat + kepala menunduk) */
  headbuttK: number;
  /** jam dinding: 0 = 16:55, 1 = 17:00 (video ini selalu 1) */
  clockK: number;
  /** baris tally "LONCENG BERBUNYI" yang terisi 0..3 */
  tallyK: number;
  /** kambing hero: posisi, hadap (rad), senyum 0..1 */
  goat: {p: [number, number, number]; ry: number; smile: number};
};

type V3 = [number, number, number];

// Pergerakan menyelinap / berjalan: lerp garis lurus selama [a, b] (lf lokal).
function walkP(x0: number, z0: number, x1: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u];
}

// Satu dentuman tandukan: naik 8 frame, turun 8 frame setelah 14 frame.
const bump = (lf: number, w: number) =>
  sm01(cl((lf - w) / 8, 0, 1)) * (1 - sm01(cl((lf - w - 14) / 8, 0, 1)));

export function stage(f: number): Stage {
  const s = shotAt(f);
  const shot = s.name;
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  let clock = 17;
  let ringK = 0;
  let headbuttK = 0;
  let clockK = 1;
  let tallyK = 0;
  let goat: {p: V3; ry: number; smile: number} = {p: [0, 0, 24], ry: -Math.PI / 2, smile: 0}; // di antara Pak Darno (-1, 25) dan Sari (0,8, 25,5), menghadap kamera selatan — REV Poin 34: di (-1, 24,5) kambing tersembunyi tepat di balik Pak Darno di WS padang F1

  if (shot === 'hook') {
    // Z2 PADANG (sore, golden) -> Z1 KANDANG: WS padang (kawanan +
    // pagar + pohon + Pak Darno + Sari), WS kandang (tiang lonceng +
    // papan PETERNAKAN + jam 17:00), CU Pak Darno saat "berbunyi".
    // Teleport padang -> kandang tepat pada cut F1->F2 (kata "ini").
    clock = 17;
    tallyK = 0;
    ringK = lf < W('hook', 'berbunyi') ? 0 : sm01(cl((lf - W('hook', 'berbunyi')) / 10, 0, 1));
    const inKandang = lf >= W('hook', 'ini');
    P.push(
      {
        who: 'rancher',
        p: inKandang ? [-24, 0, 2.6] : [-1, 0, 25],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [W('hook', 'sendiri,'), 'talk', 'neutral'],
          [W('hook', 'berbunyi'), 'idle', 'surprised'],
        ]),
        gaze: 'cam',
      },
      {
        who: 'youngwoman',
        p: inKandang ? [-22, 0, 4.5] : [0.8, 0, 25.5],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: inKandang ? [-24, 1.0, 2.6] : [-1, 1.0, 25],
      },
    );
  } else if (shot === 'tokoh') {
    // Z1 KANDANG (sore, golden): Pak Darno memeriksa tali lonceng —
    // tidak ada yang menarik, talinya utuh.
    clock = 17;
    tallyK = 0;
    P.push({
      who: 'rancher',
      p: [-24, 0, 2.6],
      ...seq(lf, [
        [0, 'idle', 'neutral'],
        [W('tokoh', 'memeriksa'), 'talk', 'suspicious'],
        [W('tokoh', 'utuh.'), 'idle', 'confused'],
      ]),
      gaze: [-21.5, 1.5, 3.4],
    });
  } else if (shot === 'korban1') {
    // Z2 PADANG (sore, golden): Sari menghitung jarinya — tiga minggu,
    // jam lima tepat, tidak pernah meleset. Kambing hero di sampingnya.
    clock = 17;
    tallyK = 1;
    P.push({
      who: 'youngwoman',
      p: [0, 0, 25.5],
      ...seq(lf, [
        [0, 'think', 'neutral'],
        [W('korban1', 'Tiga'), 'point', 'proud'],
        [W('korban1', 'tidak'), 'talk', 'surprised'],
      ]),
      gaze: 'cam',
    });
  } else if (shot === 'korban2') {
    // Z3 TERAS RUMAH (sore, golden): tetangga tertawa — pasti angin,
    // atau talinya longgar. Sari mendengarkan di sampingnya.
    clock = 17;
    tallyK = 1;
    P.push(
      {
        who: 'youngman',
        p: [20, 0, 4.2],
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [W('korban2', 'tertawa.'), 'idle', 'happy'],
          [W('korban2', 'talinya'), 'talk', 'proud'],
        ]),
        gaze: 'cam',
      },
      {
        who: 'youngwoman',
        p: [22, 0, 4.8],
        ...seq(lf, [[0, 'idle', 'neutral']]),
        gaze: [20, 1.0, 4.2],
      },
    );
  } else if (shot === 'bukti') {
    // Z1 KANDANG (sore, golden): Kakek memeriksa tali di tiang lonceng
    // — tali kencang, angin sore tidak cukup kuat.
    // Kakek di (-20, 4,0): 1,5 m di TIMUR tiang, cukup jauh dari fasad
    // (z 1,7) supaya kamera CU az 180 tidak masuk fasad, dan garis
    // pandang kamera (x -20) bersih dari tiang timur (x -20,86..-20,74)
    // — REV gates v1: di (-20,5, 4,0) tepi barat kotak kepala Kakek
    // menyentuh kotak tiang (OCCL 22f + 17f).
    clock = 17;
    tallyK = 2;
    P.push({
      who: 'oldman',
      p: [-20, 0, 4.0],
      ...seq(lf, [
        [0, 'idle', 'suspicious'],
        [W('bukti', 'kencang,'), 'idle', 'suspicious'],
        [W('bukti', 'kuat.'), 'talk', 'confused'],
      ]),
      gaze: [-21.5, 1.5, 3.4],
    });
  } else if (shot === 'selidik') {
    // Z4 GUDANG JERAMI (malam, golden + MOOD 0,85): pembeli susu
    // menyelinap dari selatan gudang ke posisi mengintai (-27,64, 5,76)
    // selama F16 EWS; F17 over-shoulder dari belakangnya ke arah
    // Pak Darno yang memeriksa pagar. Kambing hero di dalam kandang
    // (-27, 2,2), berdiri diam.
    // Geometri over-shoulder (pola Kapur F17, REV gates v1+v2): Pak Darno
    // (-26,5, 4,8), pengamat 1,49 m darinya di az -50 (15° off-axis
    // dari kamera az -65 — pola Kapur: Dodi 11° off-axis, kepala di
    // tepi kanan; di az -53 pengamat dewasa BERTOPO FEDORA menutupi
    // anchor, FGBLOCK 50%: kotak kepala shopper2 selebar 0,72 m karena
    // wHalf topi fedora, bukan 0,25 m seperti anak tanpa topi — pengamat
    // bertopi harus LEBIH off-axis supaya kotak topinya tidak menelan
    // anchor), kamera az -65 fov 22 -> kamera (-30,9, 6,8), pengamat
    // ~3,4 m dari kamera, kepala di tepi kanan frame.
    clock = 19;
    tallyK = 2;
    goat = {p: [-27, 0, 2.2], ry: 0, smile: 0};
    const p = walkP(-30, 9, -27.64, 5.76, 0, W('selidik', 'malam.'), lf);
    P.push(
      {
        who: 'shopper2',
        p,
        ...seq(lf, [
          [0, 'tiredWalk', 'suspicious'],
          [W('selidik', 'menyentuh'), 'idle', 'determined'],
        ]),
        gaze: [-26.5, 1.0, 4.8],
      },
      {
        who: 'rancher',
        p: [-26.5, 0, 4.8],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('selidik', 'tidak'), 'lookSide', 'suspicious'],
        ]),
        gaze: [-28, 1.0, 5.2],
      },
    );
  } else if (shot === 'temu') {
    // KILAS BALIK day: F19 kambing di pintu gudang (Z4), F20-22 kambing
    // menanduk tiang lonceng (Z1). Pindah posisi tepat pada cut F19->F20
    // (kata "menanduk") — lompat kilas balik, tidak terlihat.
    // Dua dentuman tandukan (pada "menanduk" dan 30 frame sesudahnya);
    // lonceng berayun mengikuti dentuman, lalu terus berayun setelah
    // kata "lonceng".
    clock = 12;
    tallyK = 2;
    const w = W('temu', 'menanduk');
    const atPost = lf >= w;
    headbuttK = Math.max(bump(lf, w), bump(lf, w + 30));
    ringK = Math.max(headbuttK, lf < W('temu', 'lonceng') ? 0 : 0.8);
    goat = atPost
      ? {p: [-24, 0, 4.6], ry: 0.45, smile: 0} // menghadap tiang (timur laut) — ry π/2 menghadap utara, salah arah (REV gates v2)
      : {p: [-31, 0, 5.5], ry: -0.6, smile: 0}; // menghadap tenggara (ke halaman/kamera timur) — ry 0 head-on, mata di sisi kepala tidak terlihat (REV Poin 36)
  } else if (shot === 'penjelasan') {
    // Z1 KANDANG (malam, golden): Pak Darno menjelaskan — lonceng bukan
    // berbunyi sendiri; kambing di belakang tiang sebagai bukti hidup.
    clock = 17;
    tallyK = 3;
    goat = {p: [-24, 0, 4.6], ry: 0.45, smile: 0}; // menghadap tiang
    P.push({
      who: 'rancher',
      p: [-24, 0, 2.6],
      talk: true,
      ...seq(lf, [
        [0, 'talk', 'neutral'],
        [W('penjelasan', 'Kambing'), 'talk', 'proud'],
        [W('penjelasan', 'karena'), 'proud', 'proud'],
      ]),
      gaze: 'cam',
    });
  } else if (shot === 'end') {
    // Z1 KANDANG (sore besok, golden): Pak Darno menarik sendiri tali
    // lonceng; kambing berjalan dari timur (-15, 5,8) ke (-19, 5,8)
    // selama F26, lalu tersenyum di CU F27. Rombongan menonton DARI
    // LUAR PAGAR (z 7,0..7,5, trotoar) — REV Poin 34: kambing berjalan
    // di DEPAN rombongan (z 5,8, di antara rombongan dan pagar), bukan
    // tersembunyi di balik penonton; rel pagar tidak lagi membelah dada
    // penonton (hanya Pak Darno di balik pagar, wajar — dia di tiang).
    // CATATAN v4: jalan (-18, 5,8) -> (-21, 5,8) DICOBA lalu DIBATALKAN
    // — kamera CU F27 ikut ke barat (x -19,09) dan (a) busur dolly
    // F26->F27 menembus pagar kandang (CAMIN f1420), (b) shopper2 di
    // (-19, 7,5) menempel kamera dan menutupi frame (FGBLOCK f1424-36).
    // REV v5: jalan AWAL digeser barat (-15, 5,8) -> (-14, 5,8),
    // titik AKHIR tetap (-19, 5,8) — kamera CU F27 dan busur dolly
    // F26->F27 TIDAK berubah. Alasan: dari kamera FS end F26 yang
    // sudah dimundurkan, kambing di x -17,8 (f1350) jatuh TEPAT di
    // belakang shopper2 (bearing sama, 1,1° saja bedanya) sehingga
    // tertutup badannya — hanya ekornya yang mengintip di tepi kanan.
    // Dari x -14 kambing berjalan MASUK dari tepi kanan selama F26
    // (walk-in) dan di f1350 masih di timur rombongan, UTUH terlihat;
    // ia baru lewat di belakang rombongan menjelang cut F27.
    // Pak Darno di (-21,5, 4,2) — di SELATAN tiang (z 3,4), supaya
    // tiang tidak menembus badannya dari kamera selatan (F26 az -15).
    clock = 17;
    tallyK = 3;
    ringK = lf < W('end', 'menarik') ? 0 : sm01(cl((lf - W('end', 'menarik')) / 10, 0, 1));
    const gp = walkP(-14, 5.8, -19, 5.8, 0, W('end', 'kambing'), lf);
    // Berjalan menghadap barat (ry π, arah jalan), lalu MENOLEH ke
    // tenggara (ry -0,6) tepat pada cut F27 — kambing tersenyum ke
    // kamera timur dengan 1 mata terlihat (REV Poin 36: ry 0 head-on =
    // mata di sisi kepala tidak terlihat; REV gates v2: dengan ry π
    // kamera timur F27 hanya melihat bokong kambing).
    goat = {p: gp, ry: lf < W('end', 'kambing') ? Math.PI : -0.6, smile: lf < W('end', 'kambing') ? 0 : 1};
    P.push(
      {
        who: 'rancher',
        p: [-21.5, 0, 4.2],
        ...seq(lf, [[0, 'pull', 'proud']]),
        gaze: [-21.5, 1.5, 3.4],
      },
      {
        who: 'youngwoman',
        p: [-23.5, 0, 7.2],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-21.5, 1.0, 4.2],
      },
      {
        who: 'youngman',
        p: [-19.5, 0, 7.2],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-21.5, 1.0, 4.2],
      },
      {
        who: 'oldman',
        p: [-24.5, 0, 7.0],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-21.5, 1.0, 4.2],
      },
      {
        who: 'shopper2',
        p: [-19, 0, 7.5],
        ...seq(lf, [[0, 'idle', 'happy']]),
        gaze: [-21.5, 1.0, 4.2],
      },
    );
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock,
    nStoryCars: K.length,
    ringK,
    headbuttK,
    clockK,
    tallyK,
    goat,
  };
}
