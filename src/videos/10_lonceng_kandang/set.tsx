// Set & hero props for "Lonceng Kandang yang Bunyi Sendiri" (9 Des 2026)
// 1 dunia: peternakan (KampungWorld, papan "PETERNAKAN" di fasad warung +
// bengkel dinamai "RUMAH" cokelat).
// NEW props (story-local, bergaya kit — primitif + warna datar):
//   BellPostProp — tiang lonceng 2 tiang + balok + lonceng kuningan
//                  berayun (ringK) + tali (sway) di (-21,5, 3,4).
//   GoatProp     — kambing berwajah (mata 2 sisi + mulut + tanduk +
//                  telinga + jenggot + lonceng kecil di leher hero),
//                  menanduk lewat headbuttK (lompat + kepala menunduk),
//                  tersenyum di end (smile).
//   HerdGoats    — 4 kambing kawanan di padang, beda warna/ukuran/hadap
//                  (Poin 27: kerumunan berwajah beda, jangan clone).
//   ClockProp    — jam dinding 17:00 di fasad (reprise Poin 21).
//   TallyBoardProp — papan "LONCENG BERBUNYI", baris SENIN/SELASA/RABU
//                  17:00 terisi bertahap (Poin 28, tallyK 0..3).
//   SusuBoardProp — papan "SUSU SEGAR Rp 5.000 / LITER" di teras.
//   BenchProp + MilkBucketProp — bangku + ember susu di teras rumah.
//   ShedProp     — gudang jerami (-32,2, 4,2) + pintu + papan.
//   HayStack + HayBale — tumpukan jerami (kerucut) + gulungan jerami.
//   FenceKandang + PadangFence — pagar kayu 2 rel (pemecah bidang).
//   DarkCanopy + BackdropFence — kanopi gelap + pagar kayu gelap
//                     barat (Z4 GELAP + 1 lampu hangat, kontras).
//   TallTree     — pohon tinggi (pengisi langit di WS — pelajaran dari
//                  cacat Pesulap/Kapur: langit biru kosong + awan elips).
//   StrawDust    — debu jerami di sekitar tiang saat lonceng berayun.
// Reused: <KampungWorld>, kit <Warung> pointLight hangat.
// Zona: Z1 kandang, Z2 padang, Z3 teras rumah, Z4 gudang jerami.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {KampungWorld} from '../../engine/kits/spbu/spbu';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---- canvas sign (pola kit: teks dicat ke canvas -> CanvasTexture) ----
const signCache = new Map<string, THREE.Texture>();
const signTex = (text: string, bg = '#241726', fg = '#ffe24a', w = 512, h = 256) => {
  const k = [text, bg, fg].join('|');
  if (!signCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const L = text.split('\n');
    let fs = 92;
    g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`;
    while (Math.max(...L.map((s) => g.measureText(s).width)) > w * 0.86 && fs > 20) { fs -= 4; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`; }
    L.forEach((s, i) => g.fillText(s, w / 2, h / 2 + (i - (L.length - 1) / 2) * fs * 1.15));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    signCache.set(k, t);
  }
  return signCache.get(k)!;
};

// ---- jam dinding: muka jam 17:00 (clockK 1) atau 16:55 (clockK 0) ----
const clockCache = new Map<number, THREE.Texture>();
const clockTex = (k: number) => {
  if (!clockCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = '#f4f1e2'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
    g.strokeStyle = '#241726'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.strokeStyle = '#241726'; g.lineWidth = i % 3 === 0 ? 8 : 4;
      g.beginPath();
      g.moveTo(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100);
      g.lineTo(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112);
      g.stroke();
    }
    // jarum: 17:00 -> jam di 5, menit di 12; 16:55 -> jam dekat 5, menit di 11
    const hourA = k === 1 ? (5 / 12) * Math.PI * 2 : (4.92 / 12) * Math.PI * 2;
    const minA = k === 1 ? 0 : (11 / 12) * Math.PI * 2;
    g.strokeStyle = '#241726'; g.lineCap = 'round';
    g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128);
    g.lineTo(128 + Math.sin(hourA) * 62, 128 - Math.cos(hourA) * 62); g.stroke();
    g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128);
    g.lineTo(128 + Math.sin(minA) * 92, 128 - Math.cos(minA) * 92); g.stroke();
    g.fillStyle = '#c8372a'; g.beginPath(); g.arc(128, 128, 10, 0, 7); g.fill();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    clockCache.set(k, t);
  }
  return clockCache.get(k)!;
};

// ---- papan tally: baris terisi sesuai tallyK (0..3) ----
const tallyCache = new Map<number, THREE.Texture>();
const tallyTex = (k: number) => {
  if (!tallyCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 384;
    const g = c.getContext('2d')!;
    g.fillStyle = '#3a2a1a'; g.fillRect(0, 0, 512, 384);
    g.strokeStyle = '#e8c33a'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 368);
    g.fillStyle = '#e8c33a'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 52px "Archivo Black", Impact, sans-serif';
    g.fillText('LONCENG BERBUNYI', 256, 52);
    g.font = '900 56px "Archivo Black", Impact, sans-serif';
    g.textAlign = 'left';
    ['SENIN  17:00', 'SELASA  17:00', 'RABU  17:00'].forEach((row, i) => {
      g.globalAlpha = k > i ? 1 : 0.14;
      g.fillStyle = '#f4f1e2';
      g.fillText(row, 36, 140 + i * 72);
      g.fillStyle = '#4ade80';
      g.fillText('✓', 430, 140 + i * 72);
    });
    g.globalAlpha = 1;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    tallyCache.set(k, t);
  }
  return tallyCache.get(k)!;
};

// ---- jam dinding di fasad kandang ----
const ClockProp: React.FC<{k: number}> = ({k}) => (
  <group name="jam_dinding_1000">
    <mesh position={[-27.3, 1.95, 1.72]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.37, 0.37, 0.05, 24]} />
      <meshStandardMaterial color="#5f3f24" roughness={0.7} />
    </mesh>
    <mesh position={[-27.3, 1.95, 1.75]}>
      <circleGeometry args={[0.35, 24]} />
      <meshBasicMaterial map={clockTex(k)} />
    </mesh>
  </group>
);

// ---- papan tally di fasad kandang ----
const TallyBoardProp: React.FC<{k: number}> = ({k}) => (
  <group name="papan_tally_1000">
    <mesh position={[-20.5, 1.6, 1.72]} castShadow receiveShadow>
      <boxGeometry args={[1.4, 1.0, 0.05]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    <mesh position={[-20.5, 1.6, 1.75]}>
      <planeGeometry args={[1.35, 0.95]} />
      <meshBasicMaterial map={tallyTex(k)} />
    </mesh>
  </group>
);

// ---- tiang lonceng: 2 tiang + balok + lonceng berayun + tali ----
const BellPostProp: React.FC<{f: number; ringK: number}> = ({f, ringK}) => {
  const swing = 0.28 * ringK * Math.sin(f * 0.55);
  const sway = 0.15 * ringK * Math.sin(f * 0.55 + 0.5);
  return (
    <group name="tiang_lonceng_1000">
      {[[-22.2], [-20.8]].map(([x], i) => (
        <mesh key={i} position={[x, 1.25, 3.4]} castShadow>
          <boxGeometry args={[0.12, 2.5, 0.12]} />
          <meshStandardMaterial color="#5f3f24" roughness={0.7} />
        </mesh>
      ))}
      {/* balok atas */}
      <mesh position={[-21.5, 2.45, 3.4]} castShadow>
        <boxGeometry args={[1.8, 0.14, 0.14]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
      {/* lonceng kuningan: berayun di poros balok */}
      <group position={[-21.5, 2.45, 3.4]} rotation={[0, 0, swing]}>
        <mesh position={[0, -0.07, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.15, 8]} />
          <meshStandardMaterial color="#26222a" roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.28, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.2, 0.28, 16]} />
          <meshStandardMaterial color="#c89a2a" roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.04, 16]} />
          <meshStandardMaterial color="#a87e1e" roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[0, -0.46, 0]}>
          <sphereGeometry args={[0.045, 10, 8]} />
          <meshStandardMaterial color="#26222a" roughness={0.5} />
        </mesh>
      </group>
      {/* tali: bergoyang mengikuti lonceng */}
      <group position={[-21.5, 1.95, 3.4]} rotation={[0, 0, sway]}>
        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.9, 8]} />
          <meshStandardMaterial color="#a08a68" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.9, 0]}>
          <sphereGeometry args={[0.03, 8, 6]} />
          <meshStandardMaterial color="#8a5a32" roughness={0.9} />
        </mesh>
      </group>
      {/* lampu kecil di balok (cahaya hangat kandang) */}
      <mesh position={[-21.5, 2.62, 3.4]}>
        <sphereGeometry args={[0.07, 10, 8]} />
        <meshBasicMaterial color="#ffd97a" />
      </mesh>
      <pointLight position={[-21.5, 2.5, 3.4]} intensity={5} distance={6} decay={1.6} color="#ffb36a" />
    </group>
  );
};

// ---- kambing berwajah (model menghadap +x; ry memutar) ----
// Badan 0,85 m, kepala di ujung +x dengan mata di KEDUA sisi (terbaca
// dari profil maupun depan), tanduk, telinga, jenggot, mulut; hero
// memakai lonceng kecil di leher (motif Poin 20).
const GoatProp: React.FC<{
  p: [number, number, number]; ry?: number; s?: number; col?: string;
  hero?: boolean; smile?: number; headbuttK?: number;
}> = ({p, ry = 0, s = 1, col = '#f4ead6', hero = false, smile = 0, headbuttK = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={s} name="kambing_1000">
    {/* lompat ke depan (+x lokal) saat menanduk */}
    <group position={[0.22 * headbuttK, 0, 0]}>
      {/* badan */}
      <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.42, 0.32]} />
        <meshStandardMaterial color={col} roughness={0.9} />
      </mesh>
      {/* kaki */}
      {[[-0.3, -0.1], [0.3, -0.1], [-0.3, 0.1], [0.3, 0.1]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.035, 0.44, 8]} />
          <meshStandardMaterial color="#6b4a32" roughness={0.9} />
        </mesh>
      ))}
      {/* ekor */}
      <mesh position={[-0.46, 0.78, 0]} rotation={[0, 0, 0.5]} castShadow>
        <boxGeometry args={[0.12, 0.05, 0.05]} />
        <meshStandardMaterial color={col} roughness={0.9} />
      </mesh>
      {/* kepala: menunduk saat menanduk */}
      <group position={[0.5, 0.85, 0]} rotation={[0, 0, -0.5 * headbuttK]}>
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.26, 0.28, 0.22]} />
          <meshStandardMaterial color={col} roughness={0.9} />
        </mesh>
        {/* moncong */}
        <mesh position={[0.16, -0.05, 0]} castShadow>
          <boxGeometry args={[0.14, 0.12, 0.16]} />
          <meshStandardMaterial color={col} roughness={0.9} />
        </mesh>
        {/* tanduk */}
        {[0.09, -0.09].map((z, i) => (
          <mesh key={i} position={[0.02, 0.17, z]} rotation={[z > 0 ? -0.5 : 0.5, 0, -0.3]} castShadow>
            <coneGeometry args={[0.035, 0.16, 8]} />
            <meshStandardMaterial color="#8a5a32" roughness={0.8} />
          </mesh>
        ))}
        {/* telinga */}
        {[0.14, -0.14].map((z, i) => (
          <mesh key={i} position={[0, 0.02, z]}>
            <boxGeometry args={[0.08, 0.05, 0.05]} />
            <meshStandardMaterial color={col} roughness={0.9} />
          </mesh>
        ))}
        {/* mata di kedua sisi kepala */}
        {[0.115, -0.115].map((z, i) => (
          <mesh key={i} position={[0.08, 0.06, z]}>
            <sphereGeometry args={[0.025, 8, 6]} />
            <meshBasicMaterial color="#241726" />
          </mesh>
        ))}
        {/* mulut: garis netral, atau senyum (busur) di end */}
        {smile < 0.5 ? (
          <mesh position={[0.235, -0.09, 0]}>
            <boxGeometry args={[0.015, 0.015, 0.09]} />
            <meshBasicMaterial color="#241726" />
          </mesh>
        ) : (
          <mesh position={[0.235, -0.09, 0]} rotation={[0, Math.PI / 2, Math.PI]}>
            <torusGeometry args={[0.045, 0.01, 8, 8, Math.PI]} />
            <meshBasicMaterial color="#241726" />
          </mesh>
        )}
        {/* jenggot */}
        <mesh position={[0.1, -0.16, 0]} rotation={[0, 0, 0.2]} castShadow>
          <coneGeometry args={[0.03, 0.09, 8]} />
          <meshStandardMaterial color="#d8c8a8" roughness={0.9} />
        </mesh>
      </group>
      {/* lonceng kecil di leher (hero saja) */}
      {hero && (
        <group position={[0.38, 0.5, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.09, 0.015, 8, 12]} />
            <meshStandardMaterial color="#c8372a" roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.06, 0]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshStandardMaterial color="#c89a2a" roughness={0.35} metalness={0.6} />
          </mesh>
        </group>
      )}
    </group>
  </group>
);

// ---- kawanan di padang: 4 kambing, beda warna/ukuran/hadap ----
// REV Poin 34: dirapatkan ke x -2,5..2 (dekat Pak Darno + Sari) supaya
// masuk frame WS padang F1 (kamera hanya muat x -2,7..2,5) — sebelumnya
// di x -6..5, 3 dari 4 kambing di luar frame.
const HerdGoats: React.FC = () => (
  <group name="kawanan_1000">
    <GoatProp p={[-2.5, 0, 26]} ry={0.5} s={0.95} col="#e8dcc0" />
    <GoatProp p={[2, 0, 26.5]} ry={-2.2} s={1.05} col="#d8c8a8" />
    <GoatProp p={[-2.2, 0, 24.5]} ry={1.2} s={0.9} col="#c8b898" />
    <GoatProp p={[1.8, 0, 24.8]} ry={-0.8} s={1.0} col="#e0d0b0" />
  </group>
);

// ---- pagar kayu 2 rel sepanjang sumbu x ----
const FenceX: React.FC<{x0: number; x1: number; z: number}> = ({x0, x1, z}) => {
  const posts = [];
  for (let x = x0; x <= x1 + 0.01; x += 2.5) posts.push(x);
  return (
    <group name="pagar_1000">
      {posts.map((x, i) => (
        <mesh key={i} position={[x, 0.5, z]} castShadow>
          <boxGeometry args={[0.1, 1.0, 0.1]} />
          <meshStandardMaterial color="#5f3f24" roughness={0.9} />
        </mesh>
      ))}
      {[0.5, 0.95].map((y, i) => (
        <mesh key={i} position={[(x0 + x1) / 2, y, z]} castShadow>
          <boxGeometry args={[x1 - x0, 0.08, 0.06]} />
          <meshStandardMaterial color="#6b4a32" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
};

// ---- tumpukan jerami (kerucut) + gulungan jerami (silinder tidur) ----
const HayStack: React.FC<{p: [number, number, number]; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={s} name="tumpukan_jerami_1000">
    <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
      <coneGeometry args={[0.8, 1.3, 12]} />
      <meshStandardMaterial color="#e8c33a" roughness={0.95} />
    </mesh>
    <mesh position={[0, 0.1, 0]} castShadow>
      <cylinderGeometry args={[0.85, 0.9, 0.2, 12]} />
      <meshStandardMaterial color="#d8a838" roughness={0.95} />
    </mesh>
  </group>
);
const HayBale: React.FC<{p: [number, number, number]; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]} name="gulungan_jerami_1000">
    <mesh position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.55, 0.55, 0.9, 14]} />
      <meshStandardMaterial color="#d8a838" roughness={0.95} />
    </mesh>
    {[-0.25, 0.25].map((y, i) => (
      <mesh key={i} position={[0, 0.55, y]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.55, 0.02, 8, 16]} />
        <meshStandardMaterial color="#8a6a20" roughness={0.9} />
      </mesh>
    ))}
  </group>
);

// ---- bangku teras + ember susu + papan SUSU SEGAR ----
const BenchProp: React.FC = () => (
  <group name="bangku_teras_1000">
    <mesh position={[18.5, 0.45, 5.0]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.08, 0.45]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    {[[-0.7], [0.7]].map(([dx], i) => (
      <mesh key={i} position={[18.5 + dx, 0.22, 5.0]} castShadow>
        <boxGeometry args={[0.08, 0.44, 0.4]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    <mesh position={[18.5, 0.8, 5.18]} castShadow>
      <boxGeometry args={[1.6, 0.3, 0.06]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
  </group>
);
const MilkBucketProp: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p} name="ember_susu_1000">
    <mesh position={[0, 0.15, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.11, 0.3, 12]} />
      <meshStandardMaterial color="#c9ced6" roughness={0.4} metalness={0.5} />
    </mesh>
    <mesh position={[0, 0.29, 0]}>
      <cylinderGeometry args={[0.12, 0.12, 0.02, 12]} />
      <meshStandardMaterial color="#f4f1e2" roughness={0.4} />
    </mesh>
  </group>
);
const SusuBoardProp: React.FC = () => (
  <group name="papan_susu_1000">
    {[25.9, 27.1].map((x, i) => (
      <mesh key={i} position={[x, 1.1, 4.0]} castShadow>
        <cylinderGeometry args={[0.05, 0.06, 2.2, 8]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    <mesh position={[26.5, 1.6, 4.0]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.9, 0.06]} />
      <meshStandardMaterial color="#e8dcc0" roughness={0.7} />
    </mesh>
    <mesh position={[26.5, 1.6, 4.04]}>
      <planeGeometry args={[1.5, 0.8]} />
      <meshBasicMaterial map={signTex('SUSU SEGAR\nRp 5.000 / LITER', '#1f6f5a', '#ffe24a', 512, 320)} />
    </mesh>
  </group>
);

// ---- gudang jerami (shed) + pintu + papan ----
const ShedProp: React.FC = () => (
  <group name="gudang_jerami_1000">
    <mesh position={[-32.2, 1.2, 4.2]} castShadow receiveShadow>
      <boxGeometry args={[2.4, 2.4, 1.8]} />
      <meshStandardMaterial color="#3a2a1a" roughness={0.9} />
    </mesh>
    <mesh position={[-32.2, 2.5, 4.2]} castShadow>
      <boxGeometry args={[2.7, 0.12, 2.1]} />
      <meshStandardMaterial color="#5e606e" roughness={0.8} />
    </mesh>
    {/* pintu gelap di muka timur */}
    <mesh position={[-30.98, 0.9, 4.2]} rotation={[0, Math.PI / 2, 0]}>
      <planeGeometry args={[0.9, 1.8]} />
      <meshBasicMaterial color="#1a1410" />
    </mesh>
    {/* papan nama di atas pintu */}
    <mesh position={[-30.98, 2.05, 4.2]} rotation={[0, Math.PI / 2, 0]}>
      <planeGeometry args={[1.1, 0.35]} />
      <meshBasicMaterial map={signTex('GUDANG JERAMI', '#e8c33a', '#241726', 512, 160)} />
    </mesh>
    {/* lis papan vertikal di muka timur (REV Poin 35: dinding gudang
        2,4x2,4 cokelat datar — lis gelap memecah bidang, di samping
        pintu, tidak menutupi pintu/papan nama) */}
    {[3.45, 4.95].map((z, i) => (
      <mesh key={i} position={[-30.99, 1.2, z]} castShadow>
        <boxGeometry args={[0.02, 2.4, 0.12]} />
        <meshStandardMaterial color="#2a1e12" roughness={0.9} />
      </mesh>
    ))}
    <mesh position={[-30.99, 2.0, 4.2]} castShadow>
      <boxGeometry args={[0.02, 0.12, 1.8]} />
      <meshStandardMaterial color="#2a1e12" roughness={0.9} />
    </mesh>
  </group>
);

// ---- kanopi gelap di atas Z4 (cahaya kontras: zona belakang GELAP +
// ---- 1 lampu hangat, bukan semua zona terang sama). Bidang gelap
// ---- 5 x 6 m di y 3,2 (x -34..-29, z 3..9), castShadow.
const DarkCanopy: React.FC = () => (
  <mesh position={[-31.5, 3.2, 6]} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
    <planeGeometry args={[5, 6]} />
    <meshStandardMaterial color="#1a2233" roughness={0.95} side={THREE.DoubleSide} />
  </mesh>
);

// ---- pagar kayu gelap di barat (latar Z4/EWS) ----
// Pola Kapur: tinggi 1,8 m + 3 rel horizontal + 2 semak di depan pagar
// — di tinggi 2,5 m pagar adalah dinding hitam datar yang mengisi 60%
// frame EWS selidik. Sekarang langit + padang terlihat di atas pagar
// dan rel/semak memecah bidang datar. ATURAN PENEMPATAN (REV Kapur):
// semak TIDAK BOLEH dalam 1,5 m dari kamera over-shoulder F17
// (kamera di (-29,9, 6,4)) — selalu cek jarak semak/foreground ke
// SEMUA posisi kamera, bukan hanya ke subjek.
const BackdropFence: React.FC = () => (
  <group name="pagar_barat_1000">
    <mesh position={[-33.8, 0.9, 5]} castShadow receiveShadow>
      <boxGeometry args={[0.15, 1.8, 10]} />
      <meshStandardMaterial color="#3a2a1a" roughness={0.9} />
    </mesh>
    {([0, 2.5, 5, 7.5, 10] as number[]).map((z, i) => (
      <mesh key={i} position={[-33.7, 1.0, z]} castShadow>
        <boxGeometry args={[0.12, 2.0, 0.12]} />
        <meshStandardMaterial color="#2a1e12" roughness={0.9} />
      </mesh>
    ))}
    {[0.45, 0.95, 1.45].map((y, i) => (
      <mesh key={i} position={[-33.7, y, 5]} castShadow>
        <boxGeometry args={[0.08, 0.1, 10]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.85} />
      </mesh>
    ))}
    {[
      [-33.2, 8.8, 0.36],
      [-33.0, 9.2, 0.34],
    ].map(([x, z, r], i) => (
      <group key={i} position={[x, 0, z]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.07, 0.4, 6]} />
          <meshStandardMaterial color="#5f3f24" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.55, 0]} castShadow>
          <sphereGeometry args={[r, 10, 8]} />
          <meshStandardMaterial color="#3f7d3a" roughness={0.9} />
        </mesh>
      </group>
    ))}
  </group>
);

// ---- tiang lampu tunggal + lampu hangat gudang ----
const BarnLamp: React.FC = () => (
  <group name="lampu_gudang_1000">
    <mesh position={[-30.8, 1.1, 3.0]} castShadow>
      <cylinderGeometry args={[0.04, 0.05, 2.2, 8]} />
      <meshStandardMaterial color="#26222a" roughness={0.7} />
    </mesh>
    <mesh position={[-30.8, 2.22, 3.0]}>
      <sphereGeometry args={[0.09, 10, 8]} />
      <meshBasicMaterial color="#ffd97a" />
    </mesh>
    <pointLight position={[-30.8, 2.1, 3.0]} intensity={8} distance={5} decay={1.6} color="#ffb36a" />
  </group>
);

// ---- pohon tinggi (mengisi langit di WS): batang + 3 tajuk ----
const TallTree: React.FC<{p: [number, number, number]; s?: number}> = ({p, s = 2.2}) => (
  <group position={p} scale={s} name="pohon_tinggi_1000">
    <mesh position={[0, 0.9, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.18, 1.8, 8]} />
      <meshStandardMaterial color="#6b4a32" roughness={0.8} />
    </mesh>
    <mesh position={[0, 2.5, 0]} castShadow>
      <sphereGeometry args={[1.0, 12, 10]} />
      <meshStandardMaterial color="#4f9a45" roughness={0.8} />
    </mesh>
    <mesh position={[0.45, 2.1, 0.2]} castShadow>
      <sphereGeometry args={[0.7, 10, 8]} />
      <meshStandardMaterial color="#5fae52" roughness={0.8} />
    </mesh>
    <mesh position={[-0.4, 2.2, -0.1]} castShadow>
      <sphereGeometry args={[0.7, 10, 8]} />
      <meshStandardMaterial color="#5fae52" roughness={0.8} />
    </mesh>
  </group>
);

// ---- debu jerami di sekitar tiang saat lonceng berayun / ditanduk ----
const StrawDust: React.FC<{k: number}> = ({k}) => {
  if (k < 0.01) return null;
  return (
    <group name="debu_jerami_1000">
      {[[-21.8, 0.3], [-21.2, 0.5], [-21.9, 0.7], [-21.1, 0.35]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 3.6]}>
          <sphereGeometry args={[0.03 + i * 0.008, 8, 6]} />
          <meshBasicMaterial color="#e8c33a" transparent opacity={0.3 * k} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

// ---- lantai GELAP Z4 gudang (REV Poin 35/cacat 9: lantai Z4 di
// ---- still selidik F17 terang (ubin trotoar kit) padahal "malam" —
// ---- bidang gelap y 0,02 di atas trotoar/rumput, x -34..-25, z 2..10.
// ---- REV v4: diperluas ke timur sampai x -25 (rancher selidik di
// ---- (-26,5, 4,8) di luar bidang lama x -34..-27 — lantainya terang
// ---- di f0840 v2). Visual saja (TIDAK didaftarkan di solids.ts) —
// ---- tidak memblokir kamera/pejalan, hanya menggelapkan lantai +
// ---- menerima bayangan.
const DarkGround: React.FC = () => (
  <mesh position={[-29.5, 0.02, 6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <planeGeometry args={[9, 8]} />
    <meshStandardMaterial color="#2a1e14" roughness={1} />
  </mesh>
);

// ---- jalan tanah + jerami berserakan di padang (REV Poin 34/35:
// ---- sepertiga bawah WS padang F1 hanya rumput hijau datar kosong —
// ---- jalan tanah + jerami memecah bidang + mengisi foreground).
// ---- REV v5 (cacat 2, f0020): jalan cuma bidang cokelat datar 3 m
// ---- dengan 3 bola jerami kecil — dilebarkan 3 -> 4 m, alur roda
// ---- 2 -> 4 lajur + 1 lajur tengah terang (tekstur), bola jerami
// ---- diperbesar (r 0,06-0,09 -> 0,09-0,16) + ditambah jadi 16.
// ---- REV v5 iterasi 2: 2 gulungan pengapit (±1,8, 26,5) DIHAPUS —
// ---- di still v5 mereka raksasa + blur di sudut bawah dan menutupi
// ---- kambing kawanan; jalan beralur + jerami sudah cukup mengisi.
const DirtPath: React.FC = () => (
  <group name="jalan_tanah_1000">
    <mesh position={[0, 0.02, 28.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[4, 4.6]} />
      <meshStandardMaterial color="#b98d5a" roughness={1} />
    </mesh>
    {[-1.7, -0.7, 0.7, 1.7].map((x, i) => (
      <mesh key={i} position={[x, 0.03, 28.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.18, 4.6]} />
        <meshStandardMaterial color="#8a6a3e" roughness={1} />
      </mesh>
    ))}
    <mesh position={[0, 0.03, 28.2]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[0.5, 4.6]} />
      <meshStandardMaterial color="#c89f6b" roughness={1} />
    </mesh>
  </group>
);
const StrawScatter: React.FC = () => (
  <group name="jerami_berserakan_1000">
    {[
      [-2.2, 27.2, 0.14], [-0.8, 28.6, 0.12], [1.4, 27.5, 0.13], [2.6, 29.2, 0.14],
      [-1.5, 29.5, 0.11], [0.5, 26.8, 0.12], [-2.8, 28.8, 0.13], [2.2, 26.5, 0.11],
      [-0.3, 29.8, 0.15], [1.0, 28.9, 0.1],
      [-1.9, 26.6, 0.16], [0.2, 27.9, 0.14], [2.9, 27.8, 0.12], [-2.5, 29.9, 0.1],
      [1.8, 29.6, 0.15], [-0.9, 26.4, 0.09],
    ].map(([x, z, r], i) => (
      <mesh key={i} position={[x, 0.05, z]} rotation={[0, i * 0.7, 0]} castShadow>
        <sphereGeometry args={[r, 8, 6]} />
        <meshStandardMaterial color={i % 2 ? '#e8c33a' : '#d8a838'} roughness={1} />
      </mesh>
    ))}
  </group>
);

// ---- jerami berserakan di trotoar kandang + jalan depan kandang
// ---- (REV v5, cacat 1, f1350): sepertiga bawah FS end = jalan aspal
// ---- gelap datar. Bola jerami kecil di trotoar (z 9..12) + aspal
// ---- (z 13..17) memecah bidang — kecil (r 0,07-0,12) supaya tidak
// ---- jadi gumpalan di depan kamera CU/F13 (jarak aman dari sumbu
// ---- kamera bukti az 180, x -20: semua di x <= -22).
// ---- REV v5 iterasi 2: +4 bola di atas DirtCrossing (z 14..16).
const KandangStraw: React.FC = () => (
  <group name="jerami_kandang_1000">
    {[
      [-24.5, 10.5, 0.09], [-22.5, 11.2, 0.08], [-25.8, 11.8, 0.1], [-23.2, 9.8, 0.07],
      [-26.2, 9.6, 0.08], [-22.8, 12.0, 0.09], [-24.8, 13.8, 0.1], [-23.5, 15.2, 0.09],
      [-25.5, 16.0, 0.11], [-22.6, 14.2, 0.08], [-24.2, 16.8, 0.09], [-23.8, 11.5, 0.07],
      [-26.3, 14.5, 0.1], [-21.8, 15.5, 0.09], [-23.0, 16.2, 0.11], [-25.8, 14.9, 0.08],
    ].map(([x, z, r], i) => (
      <mesh key={i} position={[x, 0.05, z]} rotation={[0, i * 0.9, 0]} castShadow>
        <sphereGeometry args={[r, 8, 6]} />
        <meshStandardMaterial color={i % 2 ? '#e8c33a' : '#d8a838'} roughness={1} />
      </mesh>
    ))}
  </group>
);

// ---- jalur tanah melintang jalan aspal depan kandang (REV v5
// ---- iterasi 2, cacat 1, f1350): pengganti 3 gulungan raksasa —
// ---- pita cokelat 6 x 2 m di (-24, 15) dengan 2 alur gelap + lajur
// ---- tengah terang, memanjang selebar frame bawah FS end (jendela
// ---- terlihat di z 15: x -26,1..-21,6) tanpa menonjol ke kamera.
// ---- Datar (y 0,02) + bertekstur — bukan bidang datar kosong, bukan
// ---- gumpalan. Cek sudut lain: di belakang kamera CU F28 (z 6,8);
// ---- di tepi bawah jauh CU bukti F13 (13,5 m, di bawah kaki Kakek);
// ---- di luar frame EWS F16 / MS F19 / over-shoulder F17.
const DirtCrossing: React.FC = () => (
  <group name="jalur_tanah_kandang_1000">
    <mesh position={[-24, 0.02, 15]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[6, 2]} />
      <meshStandardMaterial color="#b98d5a" roughness={1} />
    </mesh>
    {[-0.6, 0.6].map((dz, i) => (
      <mesh key={i} position={[-24, 0.03, 15 + dz]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 0.18]} />
        <meshStandardMaterial color="#8a6a3e" roughness={1} />
      </mesh>
    ))}
    <mesh position={[-24, 0.03, 15]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[6, 0.5]} />
      <meshStandardMaterial color="#c89f6b" roughness={1} />
    </mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({f, st, cam}) => (
  <>
    <KampungWorld warung="PETERNAKAN" bengkel="RUMAH" bengkelBg="#8a5a32" />
    <BellPostProp f={f} ringK={st.ringK} />
    <ClockProp k={st.clockK} />
    <TallyBoardProp k={st.tallyK} />
    {/* kambing hero (posisi + hadap + senyum dari stage) */}
    <GoatProp p={st.goat.p} ry={st.goat.ry} hero smile={st.goat.smile} headbuttK={st.headbuttK} />
    <HerdGoats />
    {/* Z1 kandang: pagar + jerami di depan fasad (celah gerbang di
        ujung barat x -29..-27 untuk jalan pejalan selidik) */}
    <FenceX x0={-27} x1={-19} z={6.5} />
    <HayBale p={[-27, 0, 8.6]} ry={0.3} />
    {/* REV Poin 34: gulungan kedua di (-24,5, 8,6) tepat di depan kamera
        FS end F26 (x kamera -24,45) — jadi bola cokelat raksasa blur di
        kiri bawah frame. Pindah ke (-26,5, 9,2), tepi kiri frame. */}
    <HayBale p={[-26.5, 0, 9.2]} ry={-0.2} />
    {/* REV v5 iterasi 2 (cacat 1, f1350): 3 gulungan di atas DIHAPUS.
        Di still v5 mereka muncul RAKSASA + blur di sepertiga bawah
        (jarak 8-13 m dari kamera F26, DOF FS kuat) dan mendominasi
        frame — mengulang cacat v4 "bola cokelat raksasa". Sepertiga
        bawah kini diisi DirtCrossing (jalur tanah melintang jalan,
        di bawah) + KandangStraw. Dua gulungan lama (-27, 8,6) dan
        (-26,5, 9,2) dipertahankan: di luar frame F26 (NDC -1,06 /
        -1,3) sehingga tidak jadi gumpalan, tetap jadi isi set
        kandang dari sudut lain. */}
    <KandangStraw />
    <DirtCrossing />
    <StrawDust k={Math.max(st.ringK, st.headbuttK)} />
    {/* Z2 padang: pagar + jerami + pohon + jalan tanah + jerami
        berserakan (foreground WS padang) */}
    <FenceX x0={-10} x1={10} z={21.5} />
    <HayBale p={[-8, 0, 23]} ry={0.5} />
    <HayBale p={[8, 0, 27]} ry={-0.4} />
    <DirtPath />
    <StrawScatter />
    {/* REV v5 iterasi 2 (cacat 2, f0020): 2 gulungan di atas DIHAPUS.
        Di still v5 mereka muncul RAKSASA + blur di sudut bawah
        kiri/kanan (jarak 7 m dari kamera hook, DOF WS kuat) dan
        menutupi kambing kawanan di tepi — mengulang cacat v4 "bola
        cokelat raksasa". Foreground hook sudah cukup terisi oleh
        DirtPath beralur + StrawScatter yang diperbesar; jangan taruh
        objek besar di dekat kamera WS. */}
    {/* Z3 teras rumah */}
    <BenchProp />
    <MilkBucketProp p={[24.5, 0, 4.2]} />
    <MilkBucketProp p={[25.2, 0, 4.5]} />
    <SusuBoardProp />
    {/* Z4 gudang jerami */}
    <ShedProp />
    <DarkGround />
    <HayStack p={[-32.3, 0, 8.3]} />
    <HayBale p={[-28.2, 0, 8.8]} ry={0.2} />
    <BarnLamp />
    <DarkCanopy />
    <BackdropFence />
    {/* pohon tinggi: 2 di utara gedung (naik di atas atap di WS
        kandang) + 2 di padang (naik di atas pagar di WS padang) */}
    <TallTree p={[-4, 0, -3]} s={2.2} />
    <TallTree p={[10, 0, -3]} s={2.0} />
    <TallTree p={[-12, 0, 24]} s={2.2} />
    <TallTree p={[10, 0, 24]} s={2.0} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
