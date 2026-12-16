// Portadas (pieza 1 del carrusel): gancho visual para que la persona deslice y vea las convocatorias.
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
  const slotMascota = mascota
    ? `<img src="${mascota}" alt="Mascota de la unidad" style="width:100%;height:100%;object-fit:contain;object-position:bottom">`
    : `<div class="ph"><svg viewBox="0 0 24 24" width="${S ? 76 : 60}" height="${S ? 76 : 60}" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg><b>Espacio para la mascota</b><small>Reemplazar por assets/mascota.png</small></div>`;
  const slotQr = qr
    ? `<img src="${qr}" alt="Código QR" style="width:100%;height:100%;object-fit:contain">`
    : `<div class="ph"><b>QR</b><small>assets/qr.png</small></div>`;
  const cta = S ? 'Toca para ver las convocatorias' : 'Desliza para ver las convocatorias';
  const total = convocatorias.length;
  const qs = S ? 210 : 168;

  // Estructura común a las tres líneas
  const base = `
.wrap{position:relative;flex:1;display:flex;flex-direction:column;padding:${S ? '64px 60px 44px' : '44px 56px 30px'};gap:${S ? 34 : 20}px;min-height:0}
.top{display:flex;justify-content:space-between;align-items:center}
.top img{width:${S ? 280 : 250}px;height:auto;display:block}
.hero{flex:1;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:${S ? 28 : 24}px;min-height:0}
.txt{display:flex;flex-direction:column;justify-content:center;gap:${S ? 26 : 16}px}
.num{display:flex;align-items:center;gap:${S ? 22 : 18}px}
.num b{line-height:.8}
.num span{line-height:1.08}
.mascota{position:relative;min-height:0;display:flex}
.ph{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;border:3px dashed;border-radius:28px;padding:16px}
.ph b{font-size:${S ? 24 : 20}px}
.ph small{font-size:${S ? 15 : 13}px;opacity:.8}
.perfiles{display:flex;flex-direction:column;gap:${S ? 14 : 10}px}
.perfiles>small{font-size:${S ? 17 : 14}px;letter-spacing:2.5px;text-transform:uppercase}
.chips{display:flex;flex-wrap:wrap;gap:${S ? 12 : 10}px}
.chips span{font-size:${S ? 23 : 19}px;padding:${S ? '9px 20px' : '7px 16px'};line-height:1.15}
.pie{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:${S ? 16 : 14}px}
.cierre{display:flex;flex-direction:column;justify-content:center;gap:6px;padding:${S ? '24px 30px' : '16px 26px'}}
.cierre small{font-size:${S ? 16 : 14}px;letter-spacing:2.5px;text-transform:uppercase}
.cierre strong{font-size:${S ? 56 : 44}px;line-height:1;letter-spacing:-1px}
.cierre strong span{font-size:.55em;letter-spacing:0;white-space:nowrap}
.cierre em{font-style:normal;font-size:${S ? 21 : 18}px}
.qr{display:flex;align-items:center;gap:${S ? 18 : 14}px;padding:${S ? 20 : 14}px}
.qr .box{width:${qs}px;height:${qs}px;display:flex;flex-shrink:0}
.qr .box .ph{border-radius:12px;border-width:3px}
.qr .box .ph b{font-size:${S ? 40 : 34}px}
.qr p{margin:0;width:${S ? 150 : 128}px;font-size:${S ? 20 : 17}px;line-height:1.25}
.cta{display:flex;align-items:center;justify-content:center;gap:16px;padding:${S ? '20px' : '14px'};font-size:${S ? 30 : 26}px}
.cta i{font-style:normal;display:inline-flex;gap:2px;letter-spacing:-6px}
.base{position:relative;background:#fff;padding:${S ? 22 : 14}px 0}
`;

  const txt = (titulo) => `<div class="txt">
  <div class="kicker">Convocatoria ${meta.tipo.toLowerCase()} · ${meta.facultad}</div>
  ${titulo}
  <div class="sub">Buscamos estudiantes auxiliares de pregrado de la ${meta.universidad}.</div>
  <div class="num"><b>${total}</b><span>convocatorias<br>abiertas</span></div>
</div>`;
  const resto = (arrow) => `<div class="perfiles"><small>Perfiles que buscamos</small><div class="chips">${perfiles.map((p) => `<span>${p}</span>`).join('')}</div></div>
<div class="pie">
  <div class="cierre"><small>Cierre de la convocatoria</small><strong>${meta.cierreFecha} <span>${meta.cierreHora}</span></strong><em>${meta.correo}</em></div>
  <div class="qr"><div class="box">${slotQr}</div><p>Escanea para ver las convocatorias</p></div>
</div>
<div class="cta">${cta} ${arrow}</div>`;

  if (n === 1) {
    return {
      fonts: 'family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500',
      css: base + `
#pieza{background-color:#081B45;background-image:linear-gradient(rgba(124,196,255,.11) 1px,transparent 1px),linear-gradient(90deg,rgba(124,196,255,.11) 1px,transparent 1px);background-size:120px 60px;background-position:56px 0;font-family:'Inter',system-ui,sans-serif;color:#fff}
.mono,.kicker,.perfiles>small,.cierre small,.cierre em{font-family:'JetBrains Mono',monospace}
.top span{font-family:'Space Grotesk',sans-serif;font-weight:700;background:#1F8A4C;font-size:${S ? 26 : 22}px;padding:8px 18px;text-transform:uppercase;letter-spacing:1px;display:flex;align-items:center;gap:10px}
.top span:before{content:"";width:11px;height:11px;border-radius:50%;background:#B8F5CF;box-shadow:0 0 0 4px rgba(184,245,207,.3)}
.kicker{font-size:${S ? 17 : 14}px;letter-spacing:2.5px;text-transform:uppercase;color:#9ED2FF}
.fx{font-family:'JetBrains Mono',monospace;font-size:${S ? 20 : 17}px;color:#9ED2FF;border:1px solid rgba(158,210,255,.45);background:rgba(8,27,69,.94);padding:10px 16px;align-self:flex-start}
.fx i{font-style:italic;margin-right:12px}
h1{margin:0;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 104 : 86}px;line-height:.95;letter-spacing:-3px}
h1 em{font-style:normal;color:#7CC4FF}
.sub{font-size:${S ? 26 : 22}px;line-height:1.35;color:#DCEBFF;max-width:540px}
.num{align-self:flex-start;border:3px solid #1F8A4C;background:#fff;color:#081B45;padding:${S ? '14px 26px' : '10px 22px'};position:relative}
.num:after{content:"";position:absolute;right:-9px;bottom:-9px;width:14px;height:14px;background:#1F8A4C;border:2px solid #081B45}
.num b{font-family:'Space Grotesk',sans-serif;font-size:${S ? 120 : 96}px}
.num span{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 32 : 27}px}
.ph{border-color:rgba(158,210,255,.6);color:#9ED2FF;border-radius:0;background:rgba(8,27,69,.6)}
.perfiles>small{color:#9ED2FF}
.chips span{border:1px solid rgba(158,210,255,.6);background:rgba(8,27,69,.92);font-family:'Space Grotesk',sans-serif;font-weight:500}
.cierre{background:#7CC4FF;color:#081B45}
.cierre strong{font-family:'Space Grotesk',sans-serif}
.cierre strong span{font-weight:500}
.cierre em{font-size:${S ? 19 : 16}px}
.qr{border:1px solid rgba(158,210,255,.6);background:rgba(8,27,69,.94)}
.qr .box{background:#fff;padding:8px}
.qr .box .ph{border-color:#9ED2FF;color:#081B45;background:#fff}
.qr p{font-family:'JetBrains Mono',monospace;font-size:${S ? 17 : 14}px;color:#9ED2FF;text-transform:uppercase;letter-spacing:1px}
.cta{background:#1F8A4C;font-family:'Space Grotesk',sans-serif;font-weight:700;justify-content:space-between;padding-left:26px;padding-right:26px}
.cta i{font-family:'JetBrains Mono',monospace;letter-spacing:0;font-size:.8em;color:#D9F5E5}
`,
      body: `<div class="wrap">
<div class="top"><img src="../assets/logo-uifce-blanco.webp" alt="UiFCE Coordinación"><span>${meta.estado}</span></div>
<div class="hero">${txt(`<div class="fx"><i>fx</i>=SI(eres_${meta.tipo.toLowerCase()}; "postúlate")</div><h1>Únete a nuestro <em>semestre</em></h1>`)}<div class="mascota">${slotMascota}</div></div>
${resto('<i>Hoja 2 →</i>')}
</div>
<div class="base"><img class="banner" src="../assets/banner-institucional.png" alt="Banner institucional"></div>`,
    };
  }

  if (n === 2) {
    return {
      fonts: 'family=Ancizar+Sans:ital,wght@0,400;0,500;0,700;0,800;1,700',
      css: base + `
#pieza{background:linear-gradient(170deg,#0B45C9 0%,#0A2E9C 50%,#06196B 100%);font-family:'Ancizar Sans',Arial,Helvetica,sans-serif;color:#fff}
.lines{position:absolute;inset:0;width:100%;height:100%}
.top span{background:#F7C531;color:#000066;font-weight:800;font-size:${S ? 28 : 24}px;padding:${S ? '10px 28px' : '8px 24px'};border-radius:999px;display:flex;align-items:center;gap:10px}
.top span:before{content:"";width:12px;height:12px;border-radius:50%;background:#1F8A4C;box-shadow:0 0 0 4px rgba(31,138,76,.25)}
.kicker{font-weight:700;font-size:${S ? 24 : 21}px;color:#3ED3FF}
h1{margin:0;font-weight:800;font-size:${S ? 116 : 96}px;line-height:.9;letter-spacing:-3px;text-transform:uppercase}
h1 em{font-style:italic;color:#F7C531;text-transform:none;font-weight:700;display:block;font-size:.62em;letter-spacing:-1px;margin-top:8px}
.sub{font-weight:500;font-size:${S ? 28 : 24}px;line-height:1.35;max-width:540px}
.num b{font-weight:800;font-size:${S ? 190 : 150}px;color:#F7C531;letter-spacing:-6px}
.num span{font-weight:800;font-size:${S ? 40 : 34}px}
.ph{border-color:rgba(255,255,255,.6);color:#fff;background:rgba(255,255,255,.08);border-radius:36px}
.perfiles>small{font-weight:800;color:#3ED3FF;letter-spacing:2px}
.chips span{background:#fff;color:#000066;font-weight:800;border-radius:999px}
.cierre{background:#F7C531;color:#000066;border-radius:28px}
.cierre small{font-weight:800;letter-spacing:1px;text-transform:none;font-size:${S ? 21 : 18}px}
.cierre strong{font-weight:800}
.cierre em{font-weight:700}
.qr{background:#fff;color:#000066;border-radius:28px}
.qr .box .ph{border-color:#3ED3FF;color:#000066;background:#EEF6FF}
.qr p{font-weight:800}
.cta{background:#3ED3FF;color:#000066;font-weight:800;border-radius:999px}
.cta i{color:#0B45C9;font-size:1.2em}
`,
      body: `<svg class="lines" aria-hidden="true" viewBox="0 0 1080 1920" preserveAspectRatio="none" fill="none" stroke="rgba(255,255,255,0.13)" stroke-width="2">
${[120, 420, 720, 1020, 1320, 1620].map((y) => `<path vector-effect="non-scaling-stroke" d="M-20 ${y} Q 270 ${y - 60} 540 ${y + 10} T 1100 ${y - 10}"/>`).join('')}
${[140, 400, 660, 920].map((x) => `<path vector-effect="non-scaling-stroke" d="M${x} -20 Q ${x - 40} 480 ${x + 20} 960 T ${x} 1940"/>`).join('')}
</svg>
<div class="wrap">
<div class="top"><img src="../assets/logo-uifce-blanco.webp" alt="UiFCE Coordinación"><span>Convocatoria ${meta.estado.toLowerCase()}</span></div>
<div class="hero">${txt(`<h1>Únete a nuestro semestre<em>como estudiante auxiliar</em></h1>`)}<div class="mascota">${slotMascota}</div></div>
${resto('<i>›››</i>')}
</div>
<div class="base"><img class="banner" src="../assets/banner-institucional.png" alt="Banner institucional"></div>`,
    };
  }

  return {
    fonts: 'family=Montserrat:wght@500;600;700;800',
    css: base + `
#pieza{background:linear-gradient(140deg,#00205F 0%,#003DA5 100%);font-family:'Montserrat',Arial,Helvetica,sans-serif;color:#fff}
.c1{position:absolute;right:-180px;top:-200px;width:620px;height:620px;border-radius:50%;background:rgba(255,255,255,.06)}
.c2{position:absolute;left:-120px;bottom:240px;width:300px;height:300px;border-radius:50%;border:2px solid rgba(255,255,255,.12)}
.top span{background:#fff;color:#003DA5;font-weight:700;font-size:${S ? 22 : 19}px;padding:${S ? '11px 24px' : '9px 22px'};border-radius:999px;display:flex;align-items:center;gap:10px}
.top span:before{content:"";width:11px;height:11px;border-radius:50%;background:#1F9D55;box-shadow:0 0 0 4px rgba(31,157,85,.22)}
.kicker{font-weight:800;font-size:${S ? 17 : 14}px;letter-spacing:2.5px;text-transform:uppercase;color:#8FB6F2}
h1{margin:0;font-weight:700;font-size:${S ? 100 : 82}px;line-height:1;letter-spacing:-3px}
h1 em{font-style:normal;color:#FFB400}
.sub{font-weight:500;font-size:${S ? 25 : 21}px;line-height:1.45;color:#D6E3F8;max-width:540px}
.num b{font-weight:800;font-size:${S ? 160 : 128}px;letter-spacing:-6px}
.num span{font-weight:700;font-size:${S ? 32 : 27}px}
.num span:after{content:".";color:#FFB400}
.ph{border-color:rgba(255,255,255,.5);color:#fff;background:rgba(255,255,255,.06);border-radius:40px}
.perfiles>small{font-weight:800;color:#8FB6F2}
.chips span{border:2px solid rgba(255,255,255,.7);border-radius:999px;font-weight:600}
.cierre{background:#fff;color:#003DA5;border-radius:28px}
.cierre small{font-weight:800;color:#5C80C8}
.cierre strong{font-weight:700;color:#00205F}
.cierre strong span{font-weight:600}
.cierre em{font-weight:600;color:#1B4DB0}
.qr{background:#EEF3FB;color:#00205F;border-radius:28px}
.qr .box .ph{border-color:#8FB6F2;color:#003DA5;background:#fff}
.qr p{font-weight:700}
.cta{background:#FFB400;color:#00205F;font-weight:800;border-radius:999px}
.cta i{font-size:1.1em}
`,
    body: `<div class="c1"></div><div class="c2"></div>
<div class="wrap">
<div class="top"><img src="../assets/logo-uifce-blanco.webp" alt="UiFCE Coordinación"><span>Convocatoria ${meta.estado.toLowerCase()}</span></div>
<div class="hero">${txt(`<h1>Únete a nuestro semestre<em>.</em></h1>`)}<div class="mascota">${slotMascota}</div></div>
${resto('<i>→</i>')}
</div>
<div class="base"><img class="banner" src="../assets/banner-institucional.png" alt="Banner institucional"></div>`,
  };
}
