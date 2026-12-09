// Light story for "Lonceng Kandang yang Bunyi Sendiri" (9 Des 2026)
// 1 dunia (peternakan, KampungWorld, papan "PETERNAKAN" + "RUMAH")
// + PERUBAHAN WAKTU: sore golden 17:00 (hook-bukti) -> malam gudang
// golden + MOOD 0,85 (selidik, "sampai malam") -> kilas balik day
// siang terang (temu, "seharian") -> sore golden (penjelasan, end,
// "besok sorenya"). TOD berganti tepat pada cut (temu 30,23 dtk,
// penjelasan 37,05 dtk). 'golden' adalah tampilan senja/malam
// terhangat engine (cahaya #f2c6a8 + lampu hangat); SKY_V5 dipakai
// untuk SEMUA TOD, jadi langit tetap biru siang — "malam" di gudang
// dibaca dari kanopi gelap + 1 lampu hangat + narasi "sampai malam",
// bukan dari langit gelap (batas engine, sama seperti Pesulap/Kapur).
// Kilas balik tetap 'day' (siang terang, kontras jelas dengan golden).
// MOOD hanya dokumentasi (renderer tidak memakainya kecuali kit grocery).
import type {Tod} from '../../engine/look/look';
import {LAMPS as KIT_LAMPS} from '../../engine/kits/spbu/spbuData';
export const TOD: [number, Tod][] = [
  [0, 'golden'],
  [30.23, 'day'],
  [37.05, 'golden'],
];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
/** store mood 0..1 (0 = bright, 1 = deep tension) — dokumentasi */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 23.33) return 0.5; // sore golden 17:00 (hook-bukti)
  if (t < 30.23) return 0.85; // malam gudang gelap berlampu (selidik)
  if (t < 37.05) return 0.3; // kilas balik siang (temu)
  if (t < 42.85) return 0.6; // malam penjelasan
  return 0.5; // sore besoknya (end)
};
// Lampu: 3 bohlam warung (kit) + lampu gudang jerami hangat + lampu
// teras rumah + lampu tiang lonceng. Glow sprite dirender Video.tsx.
export const LAMPS = [...KIT_LAMPS.slice(3), [-30.8, 2.2, 3.0], [22, 2.8, 4.0], [-21.5, 2.6, 3.4]] as [number, number, number][];
export const SHAFTS: [number, number][] = [[-21.5, 3.4], [0, 25]];
