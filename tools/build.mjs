// Genera las piezas HTML estáticas (3 líneas gráficas × 2 formatos) y la galería index.html.
// Uso: node tools/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { meta, convocatorias, formatos } from './data.mjs';
import { portada } from './portadas.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const banner = `<img class="banner" src="../assets/banner-institucional.png" alt="Banner institucional: Unidad Informática Sede Bogotá, FCE Facultad de Ciencias Económicas, Universidad Nacional de Colombia">`;

function page({ title, fonts, css, body, w, h }) {
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=${w}">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fonts}&display=swap">
<style>
*{box-sizing:border-box}
html,body{margin:0;background:#d9dee8}
#pieza{position:relative;width:${w}px;height:${h}px;overflow:hidden;display:flex;flex-direction:column}
.banner{display:block;width:100%;height:auto}
${css}
</style>
</head>
<body>
<div id="pieza">
${body}
</div>
</body>
</html>
`;
}

/* ───────────── Propuesta 1 · Hoja de cálculo ───────────── */
function p1(f) {
  const S = f === 'historia';
  const css = `
#pieza{background-color:#081B45;background-image:linear-gradient(rgba(124,196,255,.11) 1px,transparent 1px),linear-gradient(90deg,rgba(124,196,255,.11) 1px,transparent 1px);background-size:120px 60px;background-position:56px 0;font-family:'Inter',system-ui,sans-serif;color:#fff}
.mono{font-family:'JetBrains Mono',monospace}
.wrap{flex:1;display:flex;flex-direction:column;padding:${S ? '64px 56px 40px' : '44px 56px 28px'};gap:${S ? 34 : 18}px;min-height:0}
.top{display:flex;justify-content:space-between;align-items:center}
.top img{width:${S ? 270 : 240}px;height:auto;display:block}
.top span{font-size:14px;letter-spacing:1.5px;text-transform:uppercase;color:#9ED2FF}
.fx{display:flex;height:${S ? 54 : 46}px;border:1px solid rgba(158,210,255,.45);background:rgba(8,27,69,.94)}
.fx b{width:64px;display:flex;align-items:center;justify-content:center;font-style:italic;font-weight:500;color:#9ED2FF;border-right:1px solid rgba(158,210,255,.45);font-size:20px}
.fx span{display:flex;align-items:center;padding-left:18px;font-size:${S ? 20 : 18}px;white-space:nowrap}
.fx span i{font-style:normal;color:#7CC4FF}
.head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}
.kicker{display:inline-flex;align-items:center;gap:12px;font-size:${S ? 18 : 15}px;letter-spacing:3px;text-transform:uppercase;color:#9ED2FF}
.title{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 108 : 78}px;line-height:.98;letter-spacing:${S ? -4 : -3}px;margin-top:${S ? 14 : 8}px}
.title em{font-style:normal;color:#7CC4FF;display:block}
.estado{flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:12px}
.abierta{background:#1F8A4C;color:#fff;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 40 : 32}px;padding:${S ? '12px 28px' : '8px 22px'};display:flex;align-items:center;gap:14px;letter-spacing:1px;text-transform:uppercase;position:relative}
.abierta:before{content:"";width:14px;height:14px;border-radius:50%;background:#B8F5CF;box-shadow:0 0 0 5px rgba(184,245,207,.3)}
.chips{display:flex;gap:12px;flex-wrap:wrap}
.chip{position:relative;background:#fff;color:#081B45;border:3px solid #1F8A4C;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 32 : 26}px;padding:${S ? '6px 20px' : '4px 16px'};line-height:1.2}
.chip:after{content:"";position:absolute;right:-8px;bottom:-8px;width:12px;height:12px;background:#1F8A4C;border:2px solid #081B45}
.chip.alt{background:transparent;color:#fff;border-color:#7CC4FF}
.chip.alt:after{background:#7CC4FF}
.tabla{flex:1;display:flex;flex-direction:column;min-height:0;border:1px solid rgba(158,210,255,.5);background:rgba(8,27,69,.9)}
.th,.tr{display:grid;grid-template-columns:44px ${S ? 190 : 170}px ${S ? 300 : 290}px 1fr}
.th{background:rgba(158,210,255,.18);font-size:${S ? 14 : 13}px;letter-spacing:2px;text-transform:uppercase;color:#9ED2FF;height:${S ? 44 : 36}px}
.th>div,.tr>div{padding:0 14px;display:flex;align-items:center;border-right:1px solid rgba(158,210,255,.28)}
.th>div:last-child,.tr>div:last-child{border-right:none}
.th>div:first-child,.tr>div:first-child{padding:0;justify-content:center;color:rgba(158,210,255,.75);background:rgba(158,210,255,.08)}
.tr{flex:1;border-top:1px solid rgba(158,210,255,.28)}
.tr:nth-child(even) .nom,.tr:nth-child(even) .prog,.tr:nth-child(even) .cod{background:rgba(124,196,255,.05)}
.cod{font-size:${S ? 19 : 17}px;color:#9ED2FF;font-weight:500}
.nom{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:${S ? 25 : 21}px;line-height:1.12;letter-spacing:-.3px}
.prog{font-size:${S ? 18 : 15.5}px;line-height:1.35;color:#DCEBFF}
.pie{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
.pie>div{padding:${S ? '22px 26px' : '14px 22px'};display:flex;flex-direction:column;gap:6px;justify-content:center}
.pie small{font-family:'JetBrains Mono',monospace;font-size:${S ? 15 : 13}px;letter-spacing:2.5px;text-transform:uppercase}
.cierre{background:#7CC4FF;color:#081B45}
.cierre strong{font-family:'Space Grotesk',sans-serif;font-size:${S ? 46 : 36}px;line-height:1.05;letter-spacing:-1px}
.cierre strong span{font-weight:500;white-space:nowrap}
.correo{border:1px solid rgba(158,210,255,.6);border-left:none;background:rgba(8,27,69,.94)}
.correo small{color:#9ED2FF}
.correo strong{font-family:'JetBrains Mono',monospace;font-weight:500;font-size:${S ? 27 : 23}px;color:#fff}
.base{background:#fff;padding:${S ? 22 : 14}px 0}
`;
  const rows = convocatorias.map((c, i) => `<div class="tr"><div class="mono" style="font-size:14px">${i + 2}</div><div class="cod mono">${c.codigo}</div><div class="nom">${esc(c.nombre)}</div><div class="prog">${esc(c.programa)}</div></div>`).join('\n');
  const body = `<div class="wrap">
<div class="top"><img src="../assets/logo-uifce-blanco.webp" alt="UiFCE Coordinación"><span class="mono">${meta.universidad}</span></div>
<div class="fx mono"><b>fx</b><span>=CONVOCATORIA(<i>"Estudiante auxiliar"</i>;&nbsp;<i>"${meta.tipo}"</i>;&nbsp;<i>"${meta.estado}"</i>)</span></div>
<div class="head">
  <div>
    <div class="kicker mono">Convocatorias · ${meta.facultad}</div>
    <div class="title">Estudiantes<em>auxiliares</em></div>
  </div>
  <div class="estado"><div class="abierta">${meta.estado}</div></div>
</div>
<div class="chips"><span class="chip">${meta.tipo}</span><span class="chip alt">${meta.facultad}</span></div>
<div class="tabla">
  <div class="th mono"><div>1</div><div>Código</div><div>Convocatoria</div><div>Programa curricular</div></div>
${rows}
</div>
<div class="pie">
  <div class="cierre"><small>Cierre de la convocatoria</small><strong>${meta.cierreFecha}${S ? "<br>" : " "}<span>${S ? "" : "· "}${meta.cierreHora}</span></strong></div>
  <div class="correo"><small>Correo del responsable</small><strong>${meta.correo}</strong></div>
</div>
</div>
<div class="base">${banner}</div>`;
  return { fonts: 'family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500', css, body };
}

/* ───────────── Propuesta 2 · Azul institucional ───────────── */
function p2(f) {
  const S = f === 'historia';
  const css = `
#pieza{background:linear-gradient(170deg,#0B45C9 0%,#0A2E9C 50%,#06196B 100%);font-family:'Ancizar Sans',Arial,Helvetica,sans-serif;color:#fff}
.lines{position:absolute;inset:0;width:100%;height:100%}
.wrap{position:relative;flex:1;display:flex;flex-direction:column;padding:${S ? '64px 60px 44px' : '44px 56px 28px'};gap:${S ? 32 : 18}px;min-height:0}
.top{display:flex;justify-content:space-between;align-items:center;gap:20px}
.top img{width:${S ? 290 : 250}px;height:auto;display:block}
.pills{display:flex;gap:12px}
.pill{font-weight:800;font-size:${S ? 28 : 24}px;padding:${S ? '10px 28px' : '8px 24px'};border-radius:999px;line-height:1.1}
.pill.y{background:#F7C531;color:#000066;display:flex;align-items:center;gap:10px}
.pill.y:before{content:"";width:12px;height:12px;border-radius:50%;background:#1F8A4C;box-shadow:0 0 0 4px rgba(31,138,76,.25)}
.pill.o{border:2px solid rgba(255,255,255,.75);background:rgba(255,255,255,.12)}
.title{display:flex;flex-direction:column}
.title .a{font-weight:500;font-size:${S ? 52 : 38}px;line-height:1}
.title .b{font-weight:800;font-size:${S ? 128 : 92}px;line-height:.92;letter-spacing:${S ? -4 : -3}px;margin-left:-4px;margin-top:${S ? 8 : 4}px}
.title .c{font-weight:700;font-style:italic;font-size:${S ? 44 : 34}px;color:#F7C531;margin-top:${S ? 16 : 10}px;line-height:1.1}
.lista{flex:1;display:flex;flex-direction:column;gap:${S ? 14 : 8}px;min-height:0}
.card{flex:1;background:#fff;color:#000066;border-radius:${S ? 26 : 20}px;padding:${S ? '14px 26px' : '8px 22px'};display:grid;grid-template-columns:${S ? 360 : 345}px 1fr;gap:${S ? 24 : 20}px;align-items:center}
.card .l{display:flex;flex-direction:column;gap:${S ? 6 : 4}px;align-items:flex-start}
.cod{background:#3ED3FF;color:#000066;font-weight:800;font-size:${S ? 18 : 15}px;letter-spacing:.5px;padding:${S ? '3px 14px' : '2px 12px'};border-radius:999px}
.nom{font-weight:800;font-size:${S ? 27 : 22}px;line-height:1.05;letter-spacing:-.3px}
.prog{font-weight:500;font-size:${S ? 20 : 17}px;line-height:1.3;color:#1D1DA5;border-left:3px solid #D5DCF7;padding-left:${S ? 20 : 16}px}
.info{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:${S ? 14 : 12}px}
.info>div{border-radius:${S ? 26 : 22}px;padding:${S ? '22px 28px' : '14px 24px'};display:flex;flex-direction:column;gap:4px}
.info small{font-size:${S ? 20 : 17}px;font-weight:700}
.info strong{font-weight:800;font-size:${S ? 44 : 34}px;line-height:1.05}
.info strong span{font-weight:700;font-size:.8em}
.ci{background:#F7C531;color:#000066}
.co{background:#3ED3FF;color:#000066}
.co{justify-content:center}
.co strong{font-size:${S ? 34 : 28}px;word-break:break-all}
.base{position:relative;background:#fff;padding:${S ? 22 : 14}px 0}
`;
  const lines = `<svg class="lines" aria-hidden="true" viewBox="0 0 1080 1920" preserveAspectRatio="none" fill="none" stroke="rgba(255,255,255,0.13)" stroke-width="2">
${[120, 420, 720, 1020, 1320, 1620].map((y) => `<path vector-effect="non-scaling-stroke" d="M-20 ${y} Q 270 ${y - 60} 540 ${y + 10} T 1100 ${y - 10}"/>`).join('')}
${[140, 400, 660, 920].map((x) => `<path vector-effect="non-scaling-stroke" d="M${x} -20 Q ${x - 40} 480 ${x + 20} 960 T ${x} 1940"/>`).join('')}
</svg>`;
  const cards = convocatorias.map((c) => `<div class="card"><div class="l"><span class="cod">${c.codigo}</span><span class="nom">${esc(c.nombre)}</span></div><div class="prog">${esc(c.programa)}</div></div>`).join('\n');
  const body = `${lines}
<div class="wrap">
<div class="top"><img src="../assets/logo-uifce-blanco.webp" alt="UiFCE Coordinación"><div class="pills"><span class="pill y">Convocatoria ${meta.estado.toLowerCase()}</span><span class="pill o">${meta.tipo}</span></div></div>
<div class="title"><span class="a">Convocatorias</span><span class="b">ESTUDIANTES AUXILIARES</span><span class="c">${meta.facultad}${S ? "<br>" : " · "}${meta.universidad}</span></div>
<div class="lista">
${cards}
</div>
<div class="info">
  <div class="ci"><small>Cierre de la convocatoria</small><strong>${meta.cierreFecha}<br><span>${meta.cierreHora}</span></strong></div>
  <div class="co"><small>Correo del responsable</small><strong>${meta.correo}</strong></div>
</div>
</div>
<div class="base">${banner}</div>`;
  return { fonts: 'family=Ancizar+Sans:ital,wght@0,400;0,500;0,700;0,800;1,700', css, body };
}

/* ───────────── Propuesta 3 · Corporativo limpio ───────────── */
function p3(f) {
  const S = f === 'historia';
  const css = `
#pieza{background:#fff;font-family:'Montserrat',Arial,Helvetica,sans-serif;color:#003DA5}
.hero{position:relative;overflow:hidden;background:linear-gradient(120deg,#00205F 0%,#003DA5 100%);color:#fff;padding:${S ? '64px 64px 110px' : '44px 56px 84px'};display:flex;flex-direction:column;gap:${S ? 44 : 26}px}
.hero .c1{position:absolute;right:-150px;top:-170px;width:480px;height:480px;border-radius:50%;background:rgba(255,255,255,.06)}
.hero .c2{position:absolute;right:90px;bottom:60px;width:220px;height:220px;border-radius:50%;border:2px solid rgba(255,255,255,.14)}
.top{position:relative;display:flex;justify-content:space-between;align-items:center}
.top img{width:${S ? 290 : 250}px;height:auto;display:block}
.top span{background:#fff;color:#003DA5;font-weight:700;font-size:${S ? 22 : 19}px;padding:${S ? '11px 24px' : '9px 22px'};border-radius:999px;display:flex;align-items:center;gap:10px}
.top span:before{content:"";width:11px;height:11px;border-radius:50%;background:#1F9D55;box-shadow:0 0 0 4px rgba(31,157,85,.22)}
.tt{position:relative;display:flex;flex-direction:column;gap:${S ? 14 : 8}px}
.tt small{font-weight:800;font-size:${S ? 20 : 17}px;letter-spacing:3px;text-transform:uppercase;color:#8FB6F2}
.tt strong{font-weight:700;font-size:${S ? 100 : 70}px;line-height:1.02;letter-spacing:${S ? -3.5 : -2.5}px}
.tt strong i{font-style:normal;color:#FFB400}
.tags{position:relative;display:flex;gap:12px;flex-wrap:wrap}
.tags span{font-weight:700;font-size:${S ? 24 : 20}px;padding:${S ? '14px 30px' : '10px 24px'};border-radius:999px}
.tags .w{background:#fff;color:#003DA5}
.tags .o{border:2px solid rgba(255,255,255,.8)}
.sheet{position:relative;flex:1;margin-top:-56px;background:#fff;border-radius:48px 48px 0 0;padding:${S ? '48px 64px 40px' : '32px 56px 24px'};display:flex;flex-direction:column;gap:${S ? 26 : 14}px;min-height:0}
.sec{font-weight:800;font-size:${S ? 17 : 14}px;letter-spacing:3px;text-transform:uppercase;display:flex;justify-content:space-between}
.sec em{font-style:normal;color:#5C80C8}
.lista{flex:1;display:flex;flex-direction:column;gap:${S ? 12 : 7}px;min-height:0}
.row{flex:1;background:#EEF3FB;border-radius:${S ? 24 : 18}px;padding:${S ? '12px 26px' : '6px 22px'};display:grid;grid-template-columns:${S ? 375 : 360}px 1fr;gap:${S ? 22 : 18}px;align-items:center}
.row .l{display:flex;flex-direction:column;gap:2px}
.cod{font-weight:800;font-size:${S ? 15 : 13}px;letter-spacing:1.5px;color:#5C80C8}
.nom{font-weight:700;font-size:${S ? 24 : 20}px;line-height:1.12;letter-spacing:-.4px;color:#00205F}
.prog{font-weight:500;font-size:${S ? 19 : 15.5}px;line-height:1.35;color:#1B4DB0}
.info{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:${S ? 14 : 12}px}
.info>div{border-radius:${S ? 26 : 20}px;padding:${S ? '22px 28px' : '14px 24px'};display:flex;flex-direction:column;gap:6px}
.info small{font-weight:800;font-size:${S ? 15 : 13}px;letter-spacing:2.5px;text-transform:uppercase}
.info strong{font-weight:700;font-size:${S ? 40 : 31}px;line-height:1.08;letter-spacing:-.8px}
.info strong span{font-weight:600;font-size:.72em;letter-spacing:0}
.ci{background:#003DA5;color:#fff}
.ci small{color:#8FB6F2}
.ci strong i{font-style:normal;color:#FFB400}
.co{border:2px solid #D3DEF2;justify-content:center}
.co small{color:#5C80C8}
.co strong{font-size:${S ? 30 : 25}px;color:#00205F}
.base{border-top:1px solid #D3DEF2;padding:${S ? 22 : 14}px 0}
`;
  const rows = convocatorias.map((c) => `<div class="row"><div class="l"><span class="cod">${c.codigo}</span><span class="nom">${esc(c.nombre)}</span></div><div class="prog">${esc(c.programa)}</div></div>`).join('\n');
  const body = `<div class="hero"><div class="c1"></div><div class="c2"></div>
<div class="top"><img src="../assets/logo-uifce-blanco.webp" alt="UiFCE Coordinación"><span>Convocatoria ${meta.estado.toLowerCase()}</span></div>
<div class="tt"><small>Convocatorias · ${meta.universidad}</small><strong>Estudiantes<br>auxiliares<i>.</i></strong></div>
<div class="tags"><span class="w">${meta.tipo}</span><span class="o">${meta.facultad}</span></div>
</div>
<div class="sheet">
<div class="sec"><span>${convocatorias.length} convocatorias</span><em>Código · Convocatoria · Programa curricular</em></div>
<div class="lista">
${rows}
</div>
<div class="info">
  <div class="ci"><small>Cierre de la convocatoria</small><strong>${meta.cierreFecha}<i>.</i><br><span>${meta.cierreHora}</span></strong></div>
  <div class="co"><small>Correo del responsable</small><strong>${meta.correo}</strong></div>
</div>
</div>
<div class="base">${banner}</div>`;
  return { fonts: 'family=Montserrat:wght@500;600;700;800', css, body };
}

const propuestas = [
  { n: 1, nombre: 'Hoja de cálculo', fn: p1 },
  { n: 2, nombre: 'Azul institucional', fn: p2 },
  { n: 3, nombre: 'Corporativo limpio', fn: p3 },
];

mkdirSync(join(root, 'piezas'), { recursive: true });
const cards = [];
for (const p of propuestas) {
  for (const [f, dim] of Object.entries(formatos)) {
    const pfile = `portada-${p.n}-${f}.html`;
    writeFileSync(join(root, 'piezas', pfile), page({ title: `Convocatoria estudiantes auxiliares – Portada ${p.n} · ${dim.etiqueta}`, ...portada(root, p.n, f), w: dim.w, h: dim.h }));
    const file = `propuesta-${p.n}-${f}.html`;
    const t = p.fn(f);
    writeFileSync(join(root, 'piezas', file), page({ title: `Convocatoria estudiantes auxiliares – Propuesta ${p.n} · ${dim.etiqueta}`, ...t, w: dim.w, h: dim.h }));
    const tw = 300, sc = tw / dim.w;
    cards.push(`<a class="card" href="piezas/${pfile}"><div class="thumb" style="width:${tw}px;height:${Math.round(dim.h * sc)}px"><iframe src="piezas/${pfile}" title="Portada ${p.n} · ${dim.etiqueta}" loading="lazy" tabindex="-1" style="width:${dim.w}px;height:${dim.h}px;transform:scale(${sc.toFixed(4)})"></iframe></div><span>Portada ${p.n} · ${p.nombre}</span><small>${dim.etiqueta} · ${dim.w} × ${dim.h} px</small></a>`);
    cards.push(`<a class="card" href="piezas/${file}"><div class="thumb" style="width:${tw}px;height:${Math.round(dim.h * sc)}px"><iframe src="piezas/${file}" title="Propuesta ${p.n} · ${dim.etiqueta}" loading="lazy" tabindex="-1" style="width:${dim.w}px;height:${dim.h}px;transform:scale(${sc.toFixed(4)})"></iframe></div><span>Propuesta ${p.n} · ${p.nombre}</span><small>${dim.etiqueta} · ${dim.w} × ${dim.h} px</small></a>`);
  }
}

writeFileSync(join(root, 'galeria.html'), `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Convocatoria estudiantes auxiliares · Piezas gráficas</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#EEF3FB;color:#00205F;font-family:system-ui,-apple-system,'Segoe UI',Arial,sans-serif}
header,main{max-width:1180px;margin:0 auto;padding:28px 20px}
header{padding-bottom:0}
h1{margin:0 0 8px;font-size:30px;letter-spacing:-.5px}
p.lead{margin:0;max-width:760px;line-height:1.5;color:#1B4DB0}
main{display:grid;grid-template-columns:repeat(auto-fill,300px);gap:28px 32px;align-items:start}
.card{display:flex;flex-direction:column;gap:6px;color:inherit;text-decoration:none}
.thumb{overflow:hidden;border:2px solid #00205F;background:#fff}
.thumb iframe{border:0;transform-origin:0 0;pointer-events:none;display:block}
.card span{font-weight:700}
.card small{color:#5C80C8}
</style>
</head>
<body>
<header><h1>Convocatoria · Estudiantes auxiliares</h1><p class="lead">Tres líneas gráficas (UiFCE) en formato feed 1080 × 1350 e historia 1080 × 1920. Haz clic en una miniatura para abrirla a tamaño real.</p></header>
<main>
${cards.join('\n')}
</main>
</body>
</html>
`);
console.log('Piezas generadas:', 2 * propuestas.length * Object.keys(formatos).length);
