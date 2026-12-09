// Solids untuk "Lonceng Kandang yang Bunyi Sendiri" (9 Des 2026)
// Pola kit: SOLIDS = [...spbuSolids().filter(KEEP), ...MINE];
// LOGIC_SOLIDS = SOLIDS.filter(b => b[2] < 1.0).
// KEEP dari spbuSolids: 'bldg warung' (fasad PETERNAKAN), 'bldg bengkel'
// (rumah), 'counter' (bangku kerja di teras), 'tyres' (ban di teras).
// MINE (kolisi + shadow): tiang lonceng, pagar kandang, 2 tumpukan
// jerami, bangku teras, papan SUSU SEGAR, gudang jerami, 2 tumpukan
// jerami gudang, pagar padang.
// TIDAK didaftarkan: kambing (prop bergerak, bukan orang — checker
// hanya memeriksa orang/kereta/mobil; kambing tidak menembus orang
// karena posisinya diatur di stage), tali lonceng, jam dinding + papan
// tally (menempel fasad, sudah tertutup 'bldg warung'), ember susu,
// pohon (tajuk tinggi di atas kepala, batang tipis), debu jerami.
// Format: [xMin, xMax, yMin, yMax, zMin, zMax, label]
import {spbuSolids} from '../../engine/kits/spbu/spbuData';

const KEEP = ['bldg warung', 'bldg bengkel', 'counter', 'tyres'];
const MINE: [number, number, number, number, number, number, string][] = [
  // tiang lonceng: DUA kotak tiang saja (bukan satu kotak gemuk yang
  // menelan ruang di antaranya — REV gates v1: kotak gemuk membuat
  // tali lonceng "behind tiang" dan jalur kamera F23->F24 menabrak
  // kotak; tali + lonceng di antara tiang TIDAK didaftarkan).
  // tiang barat x -22,2 (r 0,06), tiang timur x -20,8, z 3,34..3,46
  [-22.26, -22.14, 0, 2.5, 3.34, 3.46, 'tiang lonceng barat'],
  [-20.86, -20.74, 0, 2.5, 3.34, 3.46, 'tiang lonceng timur'],
  // pagar kandang: x -27..-19 (celah gerbang x -29..-27 di ujung barat
  // — REV gates v1: pejalan selidik harus lewat celah ini, kalau pagar
  // penuh ia menembus pagar dan wajahnya tertutup pagar, OCCL + LOGIC).
  [-27, -19, 0, 1.0, 6.4, 6.6, 'pagar kandang'],
  // tumpukan jerami depan kandang: (-27, 8,6) dan (-26,5, 9,2),
  // tinggi 1,1 — REV gates v2: keduanya di z 8,6 (deret jerami di
  // tepi jalan), supaya keluar dari jalur busur kamera temu F19->F20
  // (kamera lewat (-26,8, 7,3) di y 0,6 — jerami di z 7,0/7,4 masih
  // di jalur, di z 8,6 sudah 1,2 m di selatan jalur); REV Poin 34:
  // gulungan 2 dari (-24,5, 8,6) ke (-26,5, 9,2) (tepat di depan
  // kamera FS end F26 — bola cokelat raksasa di frame).
  [-27.6, -26.4, 0, 1.1, 8.0, 9.2, 'tumpukan jerami 1'],
  [-27.1, -25.9, 0, 1.1, 8.7, 9.7, 'tumpukan jerami 2'],
  // bangku teras: x 18,0..19,0, z 4,75..5,25, tinggi 0,5
  [18.0, 19.0, 0, 0.5, 4.75, 5.25, 'bangku teras'],
  // papan SUSU SEGAR: x 25,7..27,3, z 3,9..4,1, tinggi 2,2
  [25.7, 27.3, 0, 2.2, 3.9, 4.1, 'papan SUSU SEGAR'],
  // gudang jerami: x -33,4..-31,0, z 3,3..5,1, tinggi 2,5 (pola Kapur:
  // digeser 1,4 m ke utara dari z 4,7..6,5 supaya sudut tenggara tidak
  // memotong garis pandang over-shoulder F17)
  [-33.4, -31.0, 0, 2.5, 3.3, 5.1, 'gudang jerami'],
  // tumpukan jerami gudang: (-32,3, 8,3) — di sudut barat gudang, jauh
  // dari ayunan kamera pullpush F17 (REV gates v1: di (-31,8, 7,8)
  // kamera F17 masuk kotaknya 1 frame)
  [-32.8, -31.8, 0, 1.3, 7.8, 8.8, 'tumpukan jerami gudang'],
  // tumpukan jerami selatan (tempat sembunyi selidik): (-28,2, 8,8) —
  // REV gates v1: di (-29,8, 8,5) ia menelan titik awal jalan pejalan
  // selidik (LOGIC) dan kamera MS temu F19 (CAMIN 22f)
  [-28.7, -27.7, 0, 0.9, 8.3, 9.3, 'tumpukan jerami selatan'],
  // REV v5 iterasi 2 (cacat 1/2, f1350/f0020): 5 gulungan v5 DIHAPUS
  // (3 kandang + 2 padang) — di still v5 mereka raksasa + blur dan
  // menutupi kambing; kotak tabrakannya ikut dihapus. Dua gulungan
  // lama (-27, 8,6) / (-26,5, 9,2) tetap terdaftar di atas.
  // pagar padang: x -10..10, z 21,4..21,6, tinggi 1,0
  [-10, 10, 0, 1.0, 21.4, 21.6, 'pagar padang'],
];

export const SOLIDS = [...spbuSolids().filter((b) => KEEP.includes(b[6])), ...MINE];
export const LOGIC_SOLIDS = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
