// Portadas (pieza 1 del carrusel): gancho visual para que la persona deslice y vea las convocatorias.
// Cada línea gráfica tiene una composición distinta:
//   1 · Hoja de cálculo  -> la portada es una hoja: celdas, rango seleccionado para la mascota y pestañas de hoja.
//   2 · Azul institucional -> póster centrado: mascota protagonista sobre un gran círculo amarillo.
//   3 · Corporativo limpio -> editorial en blanco: titular a la izquierda, sello "7", panel azul con mascota y perfiles.
// Si existen assets/mascota.(png|webp|svg) o assets/qr.(png|svg|webp) se insertan; si no, queda el espacio reservado.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { meta, convocatorias } from './data.mjs';

const perfiles = ['Ciencias Económicas', 'Ciencias', 'Ingeniería de Sistemas y Computación', 'Artes · preferiblemente diseño', 'Contaduría Pública'];

function asset(root, name, exts) {
  for (const e of exts) if (existsSync(join(root, 'assets', `${name}.${e}`))) return `../assets/${name}.${e}`;
  return null;
}

export function portada(root, n, f) {
  const S = f === 'historia';
  const mascota = asset(root, 'mascota', ['png', 'webp', 'svg']);
  const qr = asset(root, 'qr', ['png', 'svg', 'webp']);
  const icono = (px) => `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>`;
  const slotMascota = mascota
    ? `<img class="masc-img" src="${mascota}" alt="Mascota de la unidad">`
    : `<div class="ph">${icono(S ? 76 : 60)}<b>Espacio para la mascota</b><small>Reemplazar por assets/mascota.png</small></div>`;
  const slotQr = qr ? `<img src="${qr}" alt="Código QR" style="width:100%;height:100%;object-fit:contain">` : `<div class="ph qrph"><b>QR</b><small>assets/qr.png</small></div>`;
  const accion = S ? 'Toca' : 'Desliza';
  const total = convocatorias.length;
  const banner = `<div class="base"><img class="banner" src="../assets/banner-institucional.png" alt="Banner institucional"></div>`;
  const comun = `
.wrap{position:relative;flex:1;display:flex;flex-direction:column;min-height:0}
.ph{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;border:3px dashed;padding:16px}
.ph b{font-size:${S ? 24 : 20}px}
.ph small{font-size:${S ? 15 : 13}px;opacity:.8}
.qrph b{font-size:${S ? 40 : 32}px}
.masc-img{width:100%;height:100%;object-fit:contain;object-position:bottom}
.base{position:relative;background:#fff;padding:${S ? 22 : 14}px 0}
`;

  /* ── 1 · Hoja de cálculo ─────────────────────────────────────────── */
  if (n === 1) {
    const qs = S ? 200 : 150;
    return {
      fonts: 'family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500',
      css: comun + `
#pieza{background-color:#081B45;background-image:linear-gradient(rgba(124,196,255,.11) 1px,transparent 1px),linear-gradient(90deg,rgba(124,196,255,.11) 1px,transparent 1px);background-size:120px 60px;background-position:56px 0;font-family:'Inter',system-ui,sans-serif;color:#fff}
.mono{font-family:'JetBrains Mono',monospace}
.wrap{padding:${S ? '60px 56px 0' : '40px 56px 0'};gap:${S ? 26 : 16}px}
.top{display:flex;justify-content:space-between;align-items:center}
.top img{width:${S ? 270 : 240}px;height:auto;display:block}
.top span{font-size:14px;letter-spacing:1.5px;text-transform:uppercase;color:#9ED2FF}
.fx{display:flex;height:${S ? 56 : 48}px;border:1px solid rgba(158,210,255,.45);background:rgba(8,27,69,.94)}
.fx b{width:64px;display:flex;align-items:center;justify-content:center;font-style:italic;font-weight:500;color:#9ED2FF;border-right:1px solid rgba(158,210,255,.45);font-size:20px}
.fx span{display:flex;align-items:center;padding-left:18px;font-size:${S ? 20 : 18}px;white-space:nowrap}
.fx span i{font-style:normal;color:#7CC4FF}
.titulo{display:flex;align-items:flex-end;justify-content:space-between;gap:20px}
h1{margin:0;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 118 : 92}px;line-height:.95;letter-spacing:-4px}
h1 em{font-style:normal;color:#7CC4FF}
.abierta{flex-shrink:0;background:#1F8A4C;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 34 : 28}px;padding:${S ? '12px 24px' : '8px 20px'};display:flex;align-items:center;gap:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px}
.abierta:before{content:"";width:13px;height:13px;border-radius:50%;background:#B8F5CF;box-shadow:0 0 0 5px rgba(184,245,207,.3)}
.grid{flex:1;min-height:0;display:grid;grid-template-columns:44px minmax(0,1fr) minmax(0,1fr);grid-template-rows:34px minmax(0,1fr);border:1px solid rgba(158,210,255,.5);background:rgba(8,27,69,.9)}
.h{display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono',monospace;font-size:13px;color:#9ED2FF;background:rgba(158,210,255,.16);border-right:1px solid rgba(158,210,255,.3);border-bottom:1px solid rgba(158,210,255,.3)}
.rows{display:flex;flex-direction:column;background:rgba(158,210,255,.08);border-right:1px solid rgba(158,210,255,.3)}
.rows div{flex:1;display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono',monospace;font-size:13px;color:rgba(158,210,255,.7);border-bottom:1px solid rgba(158,210,255,.15)}
.masc{position:relative;display:flex;margin:${S ? 18 : 14}px;outline:3px solid #1F8A4C;outline-offset:6px;background:rgba(31,138,76,.08)}
.masc:after{content:"";position:absolute;right:-15px;bottom:-15px;width:16px;height:16px;background:#1F8A4C;border:2px solid #081B45}
.masc .ph{border-color:rgba(158,210,255,.5);color:#9ED2FF;border-radius:0}
.col{display:flex;flex-direction:column;border-left:1px solid rgba(158,210,255,.3)}
.cel{border-bottom:1px solid rgba(158,210,255,.3);padding:${S ? '18px 22px' : '12px 18px'}}
.cel>small{display:block;font-family:'JetBrains Mono',monospace;font-size:${S ? 14 : 12}px;letter-spacing:2px;text-transform:uppercase;color:#9ED2FF;margin-bottom:${S ? 10 : 6}px}
.num{display:flex;align-items:center;gap:16px;background:#fff;color:#081B45}
.num small{display:none}
.num b{font-family:'Space Grotesk',sans-serif;font-size:${S ? 118 : 88}px;line-height:.85}
.num span{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 30 : 24}px;line-height:1.1}
.perf{flex:1;display:flex;flex-direction:column}
.perf ol{margin:0;padding:0;list-style:none;flex:1;display:flex;flex-direction:column;justify-content:space-around}
.perf li{display:flex;gap:12px;align-items:baseline;font-family:'Space Grotesk',sans-serif;font-weight:500;font-size:${S ? 23 : 18}px;line-height:1.2}
.perf li:before{content:"✓";font-family:'JetBrains Mono',monospace;color:#7CC4FF;font-size:.85em}
.qr{display:flex;align-items:center;gap:16px;border-bottom:none}
.qr .box{width:${qs}px;height:${qs}px;display:flex;flex-shrink:0;background:#fff;padding:7px}
.qr .box .ph{border-color:#9ED2FF;color:#081B45;border-radius:0;padding:4px}
.qr p{margin:0;font-family:'JetBrains Mono',monospace;font-size:${S ? 16 : 13}px;text-transform:uppercase;letter-spacing:1px;color:#9ED2FF;line-height:1.4}
.cierre{display:grid;grid-template-columns:auto 1fr;align-items:center;background:#7CC4FF;color:#081B45}
.cierre>div{padding:${S ? '20px 24px' : '12px 20px'};display:flex;flex-direction:column;gap:4px}
.cierre small{font-family:'JetBrains Mono',monospace;font-size:${S ? 14 : 12}px;letter-spacing:2.5px;text-transform:uppercase}
.cierre strong{font-family:'Space Grotesk',sans-serif;font-size:${S ? 46 : 36}px;line-height:1;letter-spacing:-1px;white-space:nowrap}
.cierre strong span{font-weight:500;font-size:.7em;letter-spacing:0}
.cierre .mail{border-left:2px solid rgba(8,27,69,.25);font-family:'JetBrains Mono',monospace;font-size:${S ? 24 : 20}px}
.tabs{display:flex;align-items:flex-end;gap:4px;margin:0 -56px;padding:${S ? '18px 56px 0' : '10px 56px 0'};border-top:1px solid rgba(158,210,255,.35);background:#06163A}
.tab{font-family:'JetBrains Mono',monospace;font-size:${S ? 19 : 16}px;padding:${S ? '14px 22px' : '10px 18px'};color:#9ED2FF;border:1px solid rgba(158,210,255,.35);border-bottom:none}
.tab.on{background:#081B45;color:#fff;border-top:3px solid #7CC4FF}
.tab.go{background:#1F8A4C;color:#fff;border-color:#1F8A4C;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 24 : 20}px}
`,
      body: `<div class="wrap">
<div class="top"><img src="../assets/logo-uifce-blanco.webp" alt="UiFCE Coordinación"><span class="mono">${meta.universidad}</span></div>
<div class="fx mono"><b>fx</b><span>=SI(eres_<i>${meta.tipo.toLowerCase()}</i>;&nbsp;<i>"postúlate"</i>;&nbsp;<i>"${meta.facultad}"</i>)</span></div>
<div class="titulo"><h1>Únete a nuestro <em>equipo</em></h1><div class="abierta">${meta.estado}</div></div>
<div class="grid">
  <div class="h"></div><div class="h">A · Mascota</div><div class="h" style="border-right:none">B · Convocatoria ${meta.tipo.toLowerCase()}</div>
  <div class="rows">${Array.from({ length: S ? 14 : 10 }, (_, i) => `<div>${i + 1}</div>`).join('')}</div>
  <div class="masc">${slotMascota}</div>
  <div class="col">
    <div class="cel num"><b>${total}</b><span>convocatorias<br>abiertas</span></div>
    <div class="cel perf"><small>Perfiles que buscamos</small><ol>${perfiles.map((p) => `<li>${p}</li>`).join('')}</ol></div>
    <div class="cel qr"><div class="box">${slotQr}</div><p>Escanea para postularte</p></div>
  </div>
</div>
<div class="cierre"><div><small>Cierre</small><strong>${meta.cierreFecha} <span>${meta.cierreHora}</span></strong></div><div class="mail"><small>Correo</small>${meta.correo}</div></div>
<div class="tabs"><span class="tab on">Portada</span><span class="tab go">${accion} → Convocatorias</span></div>
</div>
${banner}`,
    };
  }

  /* ── 2 · Azul institucional: póster centrado ─────────────────────── */
  if (n === 2) {
    const qs = S ? 190 : 140;
    const saludo = asset(root, 'mascota-saludo', ['png', 'webp', 'svg']);
    const masc2 = saludo ? `<img class="masc-img" src="${saludo}" alt="UiFCito, mascota de la unidad, saludando">` : slotMascota;
    return {
      fonts: 'family=Ancizar+Sans:ital,wght@0,400;0,500;0,700;0,800;1,700',
      css: comun + `
#pieza{background:linear-gradient(170deg,#0B45C9 0%,#0A2E9C 55%,#06196B 100%);font-family:'Ancizar Sans',Arial,Helvetica,sans-serif;color:#fff}
.lines{position:absolute;inset:0;width:100%;height:100%}
.wrap{padding:${S ? '60px 60px 44px' : '40px 56px 28px'};gap:${S ? 26 : 14}px;align-items:center;text-align:center}
.top{align-self:stretch;display:flex;justify-content:space-between;align-items:center}
.top img{width:${S ? 280 : 240}px;height:auto;display:block}
.pill{background:#F7C531;color:#000066;font-weight:800;font-size:${S ? 28 : 23}px;padding:${S ? '10px 26px' : '8px 22px'};border-radius:999px;display:flex;align-items:center;gap:10px}
.pill:before{content:"";width:12px;height:12px;border-radius:50%;background:#1F8A4C;box-shadow:0 0 0 4px rgba(31,138,76,.25)}
.kicker{font-weight:700;font-size:${S ? 26 : 22}px;color:#3ED3FF}
h1{margin:0;font-weight:800;font-size:${S ? 124 : 100}px;line-height:.9;letter-spacing:-3px;text-transform:uppercase}
.sub{font-weight:700;font-style:italic;font-size:${S ? 48 : 38}px;color:#F7C531;line-height:1}
.stage{position:relative;flex:1;min-height:0;align-self:stretch;display:flex;justify-content:center}
.sol{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:${S ? 760 : 560}px;height:${S ? 760 : 560}px;max-height:100%;aspect-ratio:1;border-radius:50%;background:#F7C531;box-shadow:0 0 0 ${S ? 26 : 20}px rgba(247,197,49,.18)}
.masc{position:absolute;inset:${S ? '30px 0 0' : '16px 0 0'};display:flex}
.masc .masc-img{object-position:center bottom;filter:drop-shadow(0 14px 24px rgba(0,0,60,.35))}
.masc .ph{border-color:#000066;color:#000066;background:rgba(255,255,255,.35);border-radius:40px 40px 0 0;border-bottom:none}
.badge{position:absolute;left:${S ? 10 : 0}px;top:${S ? 30 : 14}px;width:${S ? 230 : 180}px;height:${S ? 230 : 180}px;border-radius:50%;background:#3ED3FF;color:#000066;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-8deg);box-shadow:0 10px 30px rgba(0,0,60,.3)}
.badge b{font-weight:800;font-size:${S ? 120 : 92}px;line-height:.8}
.badge span{font-weight:800;font-size:${S ? 24 : 19}px;line-height:1.05}
.perfiles{align-self:stretch;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:${S ? 10 : 8}px}
.perfiles small{flex-basis:100%;font-weight:800;font-size:${S ? 20 : 16}px;color:#3ED3FF}
.perfiles span{background:#fff;color:#000066;font-weight:800;font-size:${S ? 21 : 17}px;padding:${S ? '7px 16px' : '5px 14px'};border-radius:999px;line-height:1.15;white-space:nowrap}
.card{align-self:stretch;background:#fff;color:#000066;border-radius:32px;display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:${S ? 24 : 18}px;padding:${S ? '22px 26px 22px 34px' : '14px 18px 14px 28px'};text-align:left}
.card small{font-weight:700;font-size:${S ? 20 : 17}px;color:#1D1DA5}
.card strong{display:block;font-weight:800;font-size:${S ? 52 : 42}px;line-height:1}
.card strong span{font-size:.62em;font-weight:700}
.card em{display:block;font-style:normal;font-weight:700;font-size:${S ? 22 : 18}px;color:#1D1DA5;margin-top:4px}
.card p{margin:0;width:${S ? 130 : 110}px;font-weight:800;font-size:${S ? 20 : 16}px;line-height:1.15;text-align:right}
.qrb{width:${qs}px;height:${qs}px;display:flex}
.qrb .ph{border-color:#3ED3FF;color:#000066;background:#EEF6FF;border-radius:14px;padding:4px}
.cta{background:#3ED3FF;color:#000066;font-weight:800;font-size:${S ? 32 : 26}px;padding:${S ? '18px 44px' : '12px 36px'};border-radius:999px;display:flex;gap:14px;align-items:center}
.cta i{font-style:normal;color:#0B45C9;letter-spacing:-4px;font-size:1.2em}
`,
      body: `<svg class="lines" aria-hidden="true" viewBox="0 0 1080 1920" preserveAspectRatio="none" fill="none" stroke="rgba(255,255,255,0.13)" stroke-width="2">
${[120, 420, 720, 1020, 1320, 1620].map((y) => `<path vector-effect="non-scaling-stroke" d="M-20 ${y} Q 270 ${y - 60} 540 ${y + 10} T 1100 ${y - 10}"/>`).join('')}
${[140, 400, 660, 920].map((x) => `<path vector-effect="non-scaling-stroke" d="M${x} -20 Q ${x - 40} 480 ${x + 20} 960 T ${x} 1940"/>`).join('')}
</svg>
<div class="wrap">
<div class="top"><img src="../assets/logo-uifce-blanco.webp" alt="UiFCE Coordinación"><span class="pill">Convocatoria ${meta.estado.toLowerCase()}</span></div>
<div class="kicker">Convocatoria ${meta.tipo.toLowerCase()} · ${meta.facultad}</div>
<h1>Únete a nuestro<br>equipo</h1>
<div class="sub">como estudiante auxiliar</div>
<div class="stage">
  <div class="sol"></div>
  <div class="masc">${masc2}</div>
  <div class="badge"><b>${total}</b><span>convocatorias<br>abiertas</span></div>
</div>
<div class="perfiles"><small>Perfiles que buscamos</small>${perfiles.map((p) => `<span>${p}</span>`).join('')}</div>
<div class="card"><div><small>Cierre de la convocatoria</small><strong>${meta.cierreFecha} <span>${meta.cierreHora}</span></strong><em>${meta.correo}</em></div><p>Escanea para postularte</p><div class="qrb">${slotQr}</div></div>
<div class="cta">${accion} para ver las convocatorias <i>›››</i></div>
</div>
${banner}`,
    };
  }

  /* ── 3 · Corporativo limpio: editorial en blanco ─────────────────── */
  const qs = S ? 170 : 128;
  return {
    fonts: 'family=Montserrat:wght@500;600;700;800',
    css: comun + `
#pieza{background:#fff;font-family:'Montserrat',Arial,Helvetica,sans-serif;color:#00205F}
.wrap{padding:${S ? '60px 64px 40px' : '40px 56px 26px'};gap:${S ? 34 : 20}px}
.top{display:flex;justify-content:space-between;align-items:center}
.top img{width:${S ? 280 : 240}px;height:auto;display:block}
.pill{background:#003DA5;color:#fff;font-weight:700;font-size:${S ? 22 : 18}px;padding:${S ? '11px 24px' : '9px 20px'};border-radius:999px;display:flex;align-items:center;gap:10px}
.pill:before{content:"";width:11px;height:11px;border-radius:50%;background:#3DDC84;box-shadow:0 0 0 4px rgba(61,220,132,.25)}
.head{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:24px}
.kicker{font-weight:800;font-size:${S ? 17 : 14}px;letter-spacing:3px;text-transform:uppercase;color:#5C80C8}
h1{margin:${S ? '14px 0 16px' : '8px 0 10px'};font-weight:700;font-size:${S ? 104 : 80}px;line-height:1;letter-spacing:-3.5px;color:#00205F}
h1 em{font-style:normal;color:#FFB400}
.sub{font-weight:500;font-size:${S ? 25 : 20}px;line-height:1.45;color:#1B4DB0;max-width:600px}
.sello{width:${S ? 270 : 220}px;height:${S ? 270 : 220}px;border-radius:50%;background:linear-gradient(140deg,#00205F,#003DA5);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative}
.sello:after{content:"";position:absolute;inset:-12px;border-radius:50%;border:2px solid #D3DEF2}
.sello b{font-weight:800;font-size:${S ? 130 : 104}px;line-height:.85;letter-spacing:-4px}
.sello span{font-weight:700;font-size:${S ? 21 : 17}px;line-height:1.15;margin-top:6px}
.sello span i{font-style:normal;color:#FFB400}
.panel{flex:1;min-height:0;position:relative;overflow:hidden;background:linear-gradient(120deg,#00205F 0%,#003DA5 100%);border-radius:${S ? 44 : 36}px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);color:#fff}
.panel .c1{position:absolute;right:-120px;top:-140px;width:380px;height:380px;border-radius:50%;background:rgba(255,255,255,.06)}
.masc{position:relative;display:flex;padding:${S ? '30px 0 0 30px' : '22px 0 0 22px'}}
.masc .ph{border-color:rgba(255,255,255,.5);color:#fff;border-radius:28px 28px 0 0;border-bottom:none;background:rgba(255,255,255,.05)}
.perf{position:relative;padding:${S ? '40px 36px' : '26px 28px'};display:flex;flex-direction:column;justify-content:center;gap:${S ? 18 : 12}px}
.perf small{font-weight:800;font-size:${S ? 16 : 13}px;letter-spacing:3px;text-transform:uppercase;color:#8FB6F2}
.perf ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:${S ? 16 : 10}px}
.perf li{display:flex;gap:12px;align-items:flex-start;font-weight:600;font-size:${S ? 25 : 20}px;line-height:1.2}
.perf li:before{content:"";flex-shrink:0;width:${S ? 12 : 10}px;height:${S ? 12 : 10}px;border-radius:50%;background:#FFB400;margin-top:.4em}
.fila{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:${S ? 16 : 12}px}
.cierre{background:#EEF3FB;border-radius:28px;padding:${S ? '22px 30px' : '14px 24px'};display:flex;flex-direction:column;gap:6px;justify-content:center}
.cierre>small{font-weight:800;font-size:${S ? 15 : 13}px;letter-spacing:2.5px;text-transform:uppercase;color:#5C80C8}
.cierre strong{font-weight:700;font-size:${S ? 50 : 38}px;line-height:1;letter-spacing:-1px}
.cierre strong span{font-weight:600;font-size:.6em;letter-spacing:0}
.cierre em{font-style:normal;font-weight:600;font-size:${S ? 21 : 17}px;color:#1B4DB0}
.qr{border:2px solid #D3DEF2;border-radius:28px;padding:${S ? 16 : 12}px;display:flex;align-items:center;gap:14px}
.qr p{margin:0;width:${S ? 130 : 108}px;font-weight:700;font-size:${S ? 18 : 15}px;line-height:1.25}
.qrb{width:${qs}px;height:${qs}px;display:flex}
.qrb .ph{border-color:#8FB6F2;color:#003DA5;border-radius:12px;padding:4px}
.cta{display:flex;justify-content:space-between;align-items:center;border-top:2px solid #00205F;padding-top:${S ? 18 : 12}px;font-weight:800;font-size:${S ? 30 : 24}px}
.cta i{font-style:normal;width:${S ? 64 : 52}px;height:${S ? 64 : 52}px;border-radius:50%;background:#FFB400;display:flex;align-items:center;justify-content:center}
.base{border-top:1px solid #D3DEF2}
`,
    body: `<div class="wrap">
<div class="top"><img src="../assets/logo-uifce-azul.webp" alt="UiFCE Coordinación"><span class="pill">Convocatoria ${meta.estado.toLowerCase()}</span></div>
<div class="head">
  <div><div class="kicker">${meta.tipo} · ${meta.facultad}</div><h1>Únete a nuestro equipo<em>.</em></h1><div class="sub">Buscamos estudiantes auxiliares de pregrado de la ${meta.universidad}.</div></div>
  <div class="sello"><b>${total}</b><span>convocatorias<br>abiertas<i>.</i></span></div>
</div>
<div class="panel"><div class="c1"></div>
  <div class="masc">${slotMascota}</div>
  <div class="perf"><small>Perfiles que buscamos</small><ul>${perfiles.map((p) => `<li>${p}</li>`).join('')}</ul></div>
</div>
<div class="fila">
  <div class="cierre"><small>Cierre de la convocatoria</small><strong>${meta.cierreFecha} <span>${meta.cierreHora}</span></strong><em>${meta.correo}</em></div>
  <div class="qr"><div class="qrb">${slotQr}</div><p>Escanea para postularte</p></div>
</div>
<div class="cta"><span>${accion} para ver las convocatorias</span><i>→</i></div>
</div>
${banner}`,
  };
}
