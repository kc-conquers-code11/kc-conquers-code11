import * as THREE from 'three';

export function makeWoodTexture(baseHex: string, grainHex: string, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 64) {
    ctx.fillStyle = grainHex;
    ctx.fillRect(0, y, 512, 2);
    for (let i = 0; i < 45; i++) {
      ctx.globalAlpha = 0.08 + Math.random() * 0.1;
      ctx.fillRect(0, y + Math.random() * 62, 512, 1 + Math.random() * 2);
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

export function makeTextCardTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void
) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  draw(c.getContext('2d')!);
  return new THREE.CanvasTexture(c);
}

export function drawNodeFaceplate(
  ctx: CanvasRenderingContext2D,
  spine: string,
  color: string,
  idx: number,
  pulseOn: boolean
) {
  ctx.fillStyle = '#090e14';
  ctx.fillRect(0, 0, 512, 104);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 100);
  ctx.fillStyle = color;
  ctx.fillRect(6, 6, 10, 92);

  ctx.beginPath();
  ctx.arc(38, 32, 7.5, 0, Math.PI * 2);
  ctx.fillStyle = pulseOn ? color : '#1e293b';
  ctx.fill();

  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 17px monospace';
  ctx.fillText(`NODE-0${idx + 1}  ·  ONLINE`, 56, 38);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 25px monospace';
  ctx.fillText(spine, 56, 77);

  for (let v = 0; v < 6; v++) {
    ctx.fillStyle = (v + idx) % 2 === 0 && pulseOn ? color : '#16202e';
    ctx.fillRect(394 + v * 16, 32, 10, 40);
  }
}

