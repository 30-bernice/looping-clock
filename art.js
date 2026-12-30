/* All artwork is drawn in code. Replace a function's return value with
   an <image href="art/tank.png" .../> if you'd like to use your own drawings. */

const ART = (() => {
  /* ---------- faces ---------- */
  function face(expr, o = {}) {
    const ink = o.ink || "#2b1a2e", iris = o.iris || "#5a3d2b", y = 142;
    const wide = expr === "shock" || expr === "broken";
    const shut = expr === "closed";
    const eye = x => shut
      ? `<path d="M${x - 10} ${y}q10 8 20 0" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`
      : `<ellipse cx="${x}" cy="${y}" rx="9" ry="${wide ? 11 : 8.5}" fill="#fffaf2"/>
         <circle cx="${x}" cy="${y + (expr === "sad" || expr === "cry" ? 2 : 0)}" r="${wide ? 3.6 : 6}" fill="${iris}"/>
         <circle cx="${x + 2}" cy="${y - 3}" r="1.8" fill="#fff"/>
         <path d="M${x - 11} ${y - (wide ? 6 : 3)}q11 -${wide ? 11 : 9} 22 0" fill="none" stroke="${ink}" stroke-width="3.4" stroke-linecap="round"/>`;
    const tilt = { sad: 5, cry: 6, soft: 2, shock: 2, broken: 3 }[expr] || 0;
    const by = y - (expr === "shock" ? 24 : 19);
    const brow = `<path d="M170 ${by + tilt}L190 ${by - tilt}M230 ${by + tilt}L210 ${by - tilt}" stroke="${o.brow || ink}" stroke-width="${o.browW || 3}" stroke-linecap="round" opacity=".85"/>`;
    const mouths = {
      neutral: "M191 172h18", smile: "M186 169q14 13 28 0", soft: "M190 170q10 7 20 0", closed: "M188 169q12 10 24 0",
      sad: "M190 174q10 -7 20 0", cry: "M189 175q6 -7 11 -2t11 0", shock: "", broken: "M180 166q20 20 40 0"
    };
    const mouth = expr === "shock"
      ? `<ellipse cx="200" cy="173" rx="5" ry="6.5" fill="${ink}"/>`
      : `<path d="${mouths[expr] || mouths.neutral}" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
    const tears = expr === "cry"
      ? `<path d="M176 152q-5 14 0 20q5 -6 0 -20zM224 152q-5 16 0 24q5 -8 0 -24z" fill="#a9dcff"/>` : "";
    const blush = expr === "broken" ? "" : `<ellipse cx="168" cy="160" rx="9" ry="5" fill="#e0605a" opacity=".22"/><ellipse cx="232" cy="160" rx="9" ry="5" fill="#e0605a" opacity=".22"/>`;
    return blush + eye(180) + eye(220) + brow + `<path d="M200 150l-3 9h5" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>` + mouth + tears;
  }
  const head = skin => `<path d="M184 180h32v44q-16 14-32 0z" fill="${skin}"/><path d="M184 194q16 14 32 0v8q-16 14-32 0z" fill="#000" opacity=".14"/>
    <path d="M150 124c0-36 22-56 50-56s50 20 50 56c0 40-26 72-50 72s-50-32-50-72z" fill="${skin}"/>`;

  /* ---------- characters (viewBox 0 0 400 640) ---------- */
  const figures = {
    cinderella(expr, outfit = "gown") {
      const skin = "#f3d3bd", hair = "#8e8794", hairD = "#6d6675";
      const rags = outfit !== "gown";
      const back = `<path d="M142 118c-8-46 22-70 58-70s66 24 58 70c-2 40 10 70 4 120c-20 26-104 26-124 0c-6-50 6-80 4-120z" fill="${hairD}"/>`;
      const dress = rags ? `
        <path d="M150 232q50 26 100 0l14 120l58 288H78l58-288z" fill="#77707a"/>
        <path d="M136 352q64 20 128 0l6 28q-70 20-140 0z" fill="#5b5460"/>
        <path d="M206 420l54-8l8 58l-58 8z" fill="#938a78"/><path d="M206 420l54-8l8 58l-58 8z" fill="none" stroke="#d8cdb6" stroke-width="2.5" stroke-dasharray="7 6"/>
        <path d="M112 520l44 6l-6 46l-46-8z" fill="#655a6b"/><path d="M112 520l44 6l-6 46l-46-8z" fill="none" stroke="#a99fae" stroke-width="2.5" stroke-dasharray="7 6"/>
        <path d="M78 640l14-22l18 22l20-26l22 26l24-20l22 20l26-24l20 24l24-20l18 20l20-16l16 16z" fill="#4d4753"/>`
      : `
        <path d="M146 344C70 400 34 520 22 640H378C366 520 330 400 254 344z" fill="url(#gown)"/>
        <path d="M172 356C140 440 118 540 112 640M228 356C260 440 282 540 288 640M200 360V640" stroke="#fff6df" stroke-width="3" opacity=".45" fill="none"/>
        <path d="M60 520l34 26l-10 30l38 34M318 470l-26 34l20 24l-24 44M190 470l22 30l-14 26l24 36" stroke="#dff3ff" stroke-width="3" fill="none" stroke-linejoin="round" opacity=".85"/>
        <path d="M22 640q30-34 60 0q30-34 60 0q30-34 60 0q30-34 60 0q30-34 60 0q28-34 56 0z" fill="#fff3d6" opacity=".6"/>
        <path d="M152 230q48 30 96 0l12 60q-8 40-10 60q-50 20-100 0q-2-20-10-60z" fill="#d9a95e"/>
        <path d="M152 230q48 30 96 0l3 16q-51 30-102 0z" fill="#fff3d6"/>
        <path d="M200 262v88M180 270l40 18M220 270l-40 18M182 300l36 16M218 300l-36 16" stroke="#8a5f2a" stroke-width="2" opacity=".6"/>
        <ellipse cx="136" cy="244" rx="30" ry="20" fill="#e9c27d" transform="rotate(-24 136 244)"/><ellipse cx="264" cy="244" rx="30" ry="20" fill="#e9c27d" transform="rotate(24 264 244)"/>`;
      const shoulders = `<path d="M184 208q16 14 32 0q34 8 42 26q-58 34-116 0q8-18 42-26z" fill="${skin}"/>`;
      const arms = rags
        ? `<path d="M150 240C122 290 128 340 176 374" stroke="#77707a" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M250 240C278 290 272 340 224 374" stroke="#77707a" stroke-width="30" fill="none" stroke-linecap="round"/>
           <path d="M160 358L196 380M240 358L204 380" stroke="${skin}" stroke-width="19" stroke-linecap="round"/><path d="M150 336q8 8 4 18M250 330q-8 10-2 20" stroke="#3a3238" stroke-width="5" opacity=".4" fill="none" stroke-linecap="round"/>`
        : `<path d="M134 254C108 300 116 344 172 372" stroke="${skin}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M266 254C292 300 284 344 228 372" stroke="${skin}" stroke-width="20" fill="none" stroke-linecap="round"/>
           <path d="M170 371L204 380M230 371L200 382" stroke="${skin}" stroke-width="17" stroke-linecap="round"/><path d="M214 372l12 8" stroke="#c0303c" stroke-width="4" stroke-linecap="round"/>`;
      const fringe = `<path d="M146 134c0-52 24-76 58-76c36 0 54 26 52 76c-10-24-22-38-34-46c-18 20-48 26-60 24c-8 6-12 12-16 22z" fill="${hair}"/>
        <path d="M150 122c-8 40-10 62-6 92M252 122c8 34 8 50 6 66" stroke="${hair}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
      const braid = `<g fill="${hair}" stroke="${hairD}" stroke-width="2.5"><ellipse cx="256" cy="206" rx="15" ry="18"/><ellipse cx="262" cy="232" rx="14" ry="18"/><ellipse cx="264" cy="258" rx="13" ry="17"/><ellipse cx="262" cy="282" rx="11" ry="15"/><path d="M254 294q8 26 2 38q18-10 14-38z"/></g>`;
      const tie = outfit === "ribbon"
        ? `<g fill="#4d8fe0" stroke="#2c5fa8" stroke-width="2"><path d="M262 292l-30-16l4 34zM262 292l30-18l-2 34z"/><path d="M258 298l-14 44l14-6l6-34zM266 298l18 40l-15-3l-9-33z"/><circle cx="262" cy="293" r="7"/></g>` : "";
      const soot = rags ? `<path d="M228 174q8 0 12-7M160 166q5 7 12 7" stroke="#4a4148" stroke-width="5" opacity=".35" stroke-linecap="round" fill="none"/>` : "";
      const pins = rags ? "" : `<g fill="#ffe9b0"><circle cx="164" cy="92" r="3.5"/><circle cx="182" cy="74" r="3.5"/><circle cx="206" cy="68" r="4.5"/><circle cx="230" cy="76" r="3.5"/><circle cx="246" cy="96" r="3.5"/></g>`;
      return back + shoulders + dress + arms + head(skin) + face(expr, { iris: "#6f8fae", brow: hairD }) + soot + fringe + pins + braid + tie;
    },

    tank(expr) {
      const skin = "#a86f4c";
      return `<path d="M118 372h164l22 268H96z" fill="#3d4557"/><path d="M200 380v260" stroke="#2a3040" stroke-width="6"/>
        <path d="M120 236q80-34 160 0l10 140q-90 26-180 0z" fill="#7d8aa3"/><path d="M200 226v158M128 300q72 24 144 0" stroke="#5a667e" stroke-width="5" fill="none"/>
        <path d="M110 366q90 26 180 0v24q-90 26-180 0z" fill="#8c5a35"/><rect x="186" y="372" width="28" height="24" rx="4" fill="#e3b45c"/>
        <path d="M288 256q44 60 18 142" stroke="#69758d" stroke-width="42" fill="none" stroke-linecap="round"/><circle cx="302" cy="408" r="21" fill="${skin}"/>
        <path d="M66 270c0-40 40-54 78-40l-8 56q-40 12-70-16zM334 270c0-40-40-54-78-40l8 56q40 12 70-16z" fill="#95a2ba"/><path d="M74 262q26-26 62-22M326 262q-26-26-62-22" stroke="#c6cfdf" stroke-width="5" fill="none" stroke-linecap="round"/>
        ${head(skin)}${face(expr, { ink: "#26150f", iris: "#4a2c1a", browW: 5 })}
        <path d="M148 126c-6-46 20-70 54-70s56 22 50 68c-8-14-10-24-16-32c-24 8-52 4-70-2c-8 10-12 20-18 36z" fill="#2c1d1c"/><path d="M160 70l10-18l12 14l14-20l12 18l18-14l4 20l16-4l-4 20z" fill="#2c1d1c"/>
        <path d="M226 160l14 10" stroke="#7e4b30" stroke-width="4" stroke-linecap="round"/>
        <g><ellipse cx="102" cy="470" rx="92" ry="112" fill="#59667f"/><ellipse cx="102" cy="470" rx="78" ry="97" fill="#8492ad"/><path d="M102 376v188M26 470h152" stroke="#59667f" stroke-width="9"/><circle cx="102" cy="470" r="26" fill="#e3b45c"/><circle cx="102" cy="470" r="12" fill="#b98836"/></g>`;
    },

    mage(expr) {
      const skin = "#e8bd98";
      return `<path d="M334 150V640" stroke="#6d4a30" stroke-width="12" stroke-linecap="round"/><circle cx="334" cy="126" r="26" fill="#63d1c0"/><circle cx="326" cy="117" r="8" fill="#e2fff9"/><path d="M308 146q26 26 52 0" stroke="#6d4a30" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M146 238q54-32 108 0l64 402H82z" fill="#3f3470"/><path d="M178 228L200 640L222 228q-22 16-44 0z" fill="#5a4b99"/><path d="M84 624q116-24 232 0v16H82z" fill="#d6a44e"/>
        <path d="M150 246C112 300 116 360 150 400" stroke="#4a3e84" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M250 246C296 290 314 330 326 368" stroke="#4a3e84" stroke-width="38" fill="none" stroke-linecap="round"/><circle cx="332" cy="378" r="17" fill="${skin}"/>
        <path d="M128 396l66-10l8 66l-66 10z" fill="#8a3b46"/><path d="M134 402l54-8" stroke="#e3b45c" stroke-width="4"/><circle cx="156" cy="416" r="16" fill="${skin}"/>
        <path d="M150 122c-16 40-14 82-4 112q24 8 34-4l-8-100zM250 122c16 40 14 82 4 112q-24 8-34-4l8-100z" fill="#c2653a"/>
        ${head(skin)}${face(expr, { iris: "#3f8a72", brow: "#8d4424" })}
        <g fill="none" stroke="#3a2a4a" stroke-width="3"><circle cx="180" cy="142" r="16"/><circle cx="220" cy="142" r="16"/><path d="M196 140q4-3 8 0"/></g>
        <path d="M150 130c0-26 12-40 26-46h48c14 6 26 20 26 46c-12-10-18-20-22-28c-16 8-40 10-52 2c-8 6-18 14-26 26z" fill="#c2653a"/>
        <path d="M92 102q108-46 216 0q-10 18-40 8q-68-20-136 0q-30 10-40-8z" fill="#352b60"/><path d="M144 92C158 40 190 10 246-6C230 24 240 50 256 92q-56-18-112 0z" fill="#3f3470"/><path d="M144 92q56-18 112 0l-4-18q-50-14-102 0z" fill="#d6a44e"/>`;
    },

    leader(expr) {
      const skin = "#d3a07a";
      return `<path d="M128 380h144l20 260H108z" fill="#2c2a33"/><path d="M200 392v248" stroke="#1c1b22" stroke-width="6"/>
        <path d="M296 330L346 610" stroke="#4b3a30" stroke-width="18" stroke-linecap="round"/><path d="M278 346l40-14" stroke="#e3b45c" stroke-width="9" stroke-linecap="round"/><path d="M296 332l-8-40" stroke="#6b4a36" stroke-width="11" stroke-linecap="round"/><circle cx="286" cy="286" r="9" fill="#e3b45c"/>
        <path d="M138 236q62-34 124 0l18 340q-24 14-48 6L214 380h-28L168 582q-24 8-48-6z" fill="#8f2f3c"/><path d="M176 226l24 60l24-60l14 6l-26 150h-24l-26-150z" fill="#e8dcc6"/><path d="M166 228l22 152M234 228l-22 152" stroke="#e3b45c" stroke-width="5"/>
        <path d="M130 372q70 20 140 0v20q-70 20-140 0z" fill="#3a2a26"/><rect x="188" y="376" width="24" height="20" rx="3" fill="#e3b45c"/>
        <path d="M140 250C104 300 106 356 142 396" stroke="#7c2733" stroke-width="38" fill="none" stroke-linecap="round"/><path d="M260 250C290 280 300 300 290 328" stroke="#7c2733" stroke-width="38" fill="none" stroke-linecap="round"/><circle cx="148" cy="404" r="17" fill="#3a2a26"/><circle cx="286" cy="334" r="17" fill="#3a2a26"/>
        <path d="M112 252q18-24 50-20l-6 22q-24-4-44 14zM288 252q-18-24-50-20l6 22q24-4 44 14z" fill="#e3b45c"/>
        <path d="M244 84c44 6 54 60 36 120c-6 20-20 24-24 10c12-40 8-70-20-96z" fill="#1f1a26"/>
        ${head(skin)}${face(expr, { ink: "#1f1520", iris: "#8a6a2c", browW: 4 })}
        <path d="M150 134c-6-52 20-76 52-76s54 24 48 74c-8-18-14-28-20-34c-14 2-30-2-38-12c-10 18-26 30-42 48z" fill="#1f1a26"/><path d="M160 152l-2 24" stroke="#a5684c" stroke-width="4" stroke-linecap="round"/>`;
    },

    prince(expr) {
      const sad = expr === "sad", skin = "#f4efe6";
      return `<path d="M136 380h128l14 260H122z" fill="#e6dcc4"/><path d="M200 392v248" stroke="#c8baa0" stroke-width="5"/>
        <path d="M134 236q66-34 132 0l10 168q-76 24-152 0z" fill="#24406e"/><path d="M200 230v182" stroke="#e3b45c" stroke-width="6"/><g fill="#e3b45c"><circle cx="184" cy="270" r="5"/><circle cx="184" cy="304" r="5"/><circle cx="184" cy="338" r="5"/><circle cx="216" cy="270" r="5"/><circle cx="216" cy="304" r="5"/><circle cx="216" cy="338" r="5"/></g>
        <path d="M142 236L262 392" stroke="#a8324a" stroke-width="20"/>
        <path d="M140 252C108 300 120 350 164 366M260 252C292 300 280 350 236 366" stroke="#1d3459" stroke-width="36" fill="none" stroke-linecap="round"/>
        <g fill="#e3b45c"><path d="M106 252q14-26 52-20l-4 20q-24-6-48 10zM294 252q-14-26-52-20l4 20q24-6 48 10z"/></g>
        <path d="M128 372q72-24 144 0l-8 30q-64 14-128 0z" fill="#a8324a"/><path d="M158 340c16-4 26 20 44 22c18 0 32-8 44-4c10 4 8 14-4 16c-26 4-52 2-68-10l-4 14h-6z" fill="#cfeaff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="142" cy="376" r="15" fill="${skin}"/><circle cx="258" cy="376" r="15" fill="${skin}"/>
        ${head(skin)}
        <path d="M170 142q10 ${sad ? 6 : -8} 20 0M210 142q10 ${sad ? 6 : -8} 20 0" stroke="#5a5060" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="${sad ? "M190 176q10-7 20 0" : "M182 166q18 16 36 0"}" stroke="#a8324a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M222 98l-6 22l10 12l-6 20" stroke="#a89f94" stroke-width="2.5" fill="none"/>
        <path d="M148 132c-6-50 20-74 52-74s56 24 52 74c-8-20-20-32-30-38c-20 10-50 10-62 4c-6 10-10 20-12 34z" fill="#c9a55c"/>
        <path d="M156 70l4-34l22 20l18-28l18 28l22-20l4 34q-44-14-88 0z" fill="#e3b45c"/>`;
    }
  };

  /* ---------- backgrounds (viewBox 0 0 800 1000) ---------- */
  const wrap = s => `<svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
  const pair = (x, y, s, d, c) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="sway" style="animation-delay:${d}s" fill="${c}">
      <circle cx="-14" cy="-104" r="11"/><path d="M-24-92h20l4 40l30 62h-86l28-62z"/>
      <circle cx="16" cy="-112" r="11"/><path d="M6-99h22l4 52l-2 57h-24z"/><path d="M-6-82L20-78" stroke="${c}" stroke-width="7"/></g></g>`;
  const windowArch = (x, y, w, h, fill) => `<path d="M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z" fill="${fill}"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h * .55}h${w}" stroke="#1a1026" stroke-width="5"/>`;
  const chandelier = (x, y, lit) => `<g class="swing" style="transform-origin:${x}px 0"><path d="M${x} 0V${y}" stroke="#b98836" stroke-width="5"/>
      <circle cx="${x}" cy="${y + 10}" r="130" fill="url(#lamp)" opacity="${lit}"/>
      <path d="M${x - 90} ${y}q90 66 180 0M${x - 55} ${y - 18}q55 40 110 0" fill="none" stroke="#e3b45c" stroke-width="7"/>
      ${[-90, -48, 0, 48, 90].map(d => `<path d="M${x + d} ${y - 6 + (90 - Math.abs(d)) * .34}v-20" stroke="#fff3d6" stroke-width="7"/><ellipse cx="${x + d}" cy="${y - 36 + (90 - Math.abs(d)) * .34}" rx="5" ry="10" fill="#ffd98a"/>`).join("")}</g>`;
  const bigClock = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r + 60}" fill="url(#lamp)" opacity=".5"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#1b1430" stroke="#e3b45c" stroke-width="10"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${cx} ${cy - r + 12}v${i % 3 ? 10 : 20}" stroke="#ffd98a" stroke-width="${i % 3 ? 4 : 7}" transform="rotate(${i * 30} ${cx} ${cy})"/>`).join("")}
      <path class="hand-h" d="M${cx} ${cy}V${cy - r * .5}" stroke="#ffd98a" stroke-width="10" stroke-linecap="round" style="transform-origin:${cx}px ${cy}px"/><path class="hand-m" d="M${cx} ${cy}V${cy - r * .74}" stroke="#fff3d6" stroke-width="6" stroke-linecap="round" style="transform-origin:${cx}px ${cy}px"/><circle cx="${cx}" cy="${cy}" r="9" fill="#e3b45c"/>`;

  const stairsBase = (sky, step, carpet) => `<rect width="800" height="1000" fill="${sky}"/>${windowArch(40, 190, 120, 300, "#33406f")}${windowArch(640, 190, 120, 300, "#33406f")}
      ${Array.from({ length: 11 }, (_, i) => { const y = 470 + i * 50, w = 250 + i * 62; return `<path d="M${400 - w / 2} ${y}h${w}v50h-${w}z" fill="${step}" /><path d="M${400 - w / 2} ${y}h${w}" stroke="#fff" stroke-opacity=".16" stroke-width="4"/><path d="M${400 - w * .22} ${y}h${w * .44}v50h-${w * .44}z" fill="${carpet}"/><path d="M${400 - w * .22} ${y}h${w * .44}v10h-${w * .44}z" fill="#fff" opacity=".1"/>`; }).join("")}
      <path d="M270 440L60 1000M530 440L740 1000" stroke="#b98836" stroke-width="12"/><circle cx="270" cy="436" r="14" fill="#e3b45c"/><circle cx="530" cy="436" r="14" fill="#e3b45c"/>`;

  const scenes = {
    black: () => wrap(`<rect width="800" height="1000" fill="#08070d"/><circle cx="400" cy="400" r="360" fill="url(#lamp)" opacity=".1"/>`),
    ballroom: () => wrap(`<rect width="800" height="1000" fill="#3a2140"/><rect width="800" height="620" fill="url(#wall)"/>
      ${[30, 220, 410, 600].map(x => windowArch(x, 200, 160, 330, "url(#night)")).join("")}
      ${[10, 200, 390, 580, 770].map(x => `<rect x="${x}" y="150" width="20" height="470" fill="#c8954a"/><rect x="${x - 8}" y="140" width="36" height="22" fill="#e3b45c"/>`).join("")}
      <path d="M0 620h800v380H0z" fill="url(#floor)"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M400 560L${i * 200 - 400} 1000" stroke="#ffe2a8" stroke-opacity=".12" stroke-width="4"/>`).join("")}
      ${pair(90, 650, .8, 0, "#251330")}${pair(230, 640, .75, -.7, "#2e1838")}${pair(380, 645, .78, -1.4, "#251330")}${pair(540, 640, .75, -.3, "#2e1838")}${pair(700, 652, .8, -1, "#251330")}
      ${pair(20, 760, 1.35, -1.2, "#1a0d24")}${pair(790, 770, 1.35, -.5, "#1a0d24")}
      ${chandelier(400, 120, .9)}${chandelier(130, 80, .5)}${chandelier(670, 80, .5)}`),
    stairs: () => wrap(stairsBase("url(#night2)", "#3a3358", "#7a2438") + bigClock(400, 250, 120)),
    shatter: () => wrap(stairsBase("url(#blood)", "#3c1a30", "#8c1f33") + bigClock(400, 250, 120) +
      `<g fill="#d8f0ff" stroke="#fff" stroke-width="2" opacity=".85">${[[90, 180, 20], [180, 420, 60], [300, 120, 140], [620, 160, 200], [700, 380, 80], [560, 560, 30], [120, 640, 250], [690, 700, 310], [240, 700, 100], [470, 90, 10], [60, 500, 330], [740, 540, 160]].map(([x, y, r], i) => `<path class="shard" style="animation-delay:-${i * .37}s" d="M${x} ${y}l14 48l-26-10z" transform="rotate(${r} ${x} ${y})"/>`).join("")}</g>`),
    ash: () => wrap(stairsBase("#1c1820", "#2f2a33", "#3d2a30") + bigClock(400, 250, 120) +
      `<g fill="#ffb46a">${Array.from({ length: 26 }, (_, i) => `<circle class="ember" style="animation-delay:-${(i * .53) % 6}s" cx="${(i * 137) % 800}" cy="${500 + (i * 89) % 480}" r="${2 + i % 4}"/>`).join("")}</g>`),
    kitchen: () => wrap(`<rect width="800" height="1000" fill="#1c1b2b"/>${Array.from({ length: 9 }, (_, r) => Array.from({ length: 7 }, (_, c) => `<rect x="${c * 130 - (r % 2) * 65}" y="${r * 72}" width="124" height="66" rx="8" fill="#ffffff" opacity="${.03 + ((r * 7 + c * 3) % 4) * .012}"/>`).join("")).join("")}
      <path d="M150 640V300q250-150 500 0V640z" fill="#2c2a3e"/><path d="M210 640V350q190-110 380 0V640z" fill="#0b0a14"/><circle cx="400" cy="560" r="300" fill="url(#bluefire)"/>
      <g class="flame" style="transform-origin:400px 640px"><path d="M310 640c-20-70 30-90 24-150c40 30 40 60 46 80c10-50 0-90 30-130c10 60 50 80 44 130c12-14 14-28 14-44c40 40 40 80 22 114z" fill="#4f8dff"/><path d="M346 640c-8-40 20-54 22-88c20 20 24 40 28 52c10-20 8-44 18-60c10 36 34 50 26 96z" fill="#c9e6ff"/></g>
      <path d="M130 300q270-170 540 0v34q-270-160-540 0z" fill="#3b3850"/>
      <path d="M0 640h800v360H0z" fill="#34324a"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${312 + i * 25} 640L${i * 220 - 370} 1000" stroke="#14131f" stroke-width="4"/>`).join("")}<path d="M0 700h800M0 790h800M0 910h800" stroke="#14131f" stroke-width="4"/><path d="M330 702h126l12 84H318z" fill="#12101a"/>
      <path d="M560 760h150q18 30 4 54H556q-16-26 4-54z" fill="#6e6780"/><path d="M560 778h150" stroke="#8d86a0" stroke-width="4"/>
      <path d="M60 420v240" stroke="#7a5a3c" stroke-width="10"/><path d="M36 660h48l12 80H24z" fill="#a08050"/><path d="M680 380h90M690 380v50M725 380v70M758 380v44" stroke="#5a5570" stroke-width="7"/><circle cx="690" cy="446" r="18" fill="#5a5570"/><circle cx="725" cy="470" r="23" fill="#6a6580"/>`),
    garden: () => wrap(`<rect width="800" height="1000" fill="url(#night2)"/><circle cx="610" cy="170" r="190" fill="url(#moon)"/><circle cx="610" cy="170" r="62" fill="#f6f1dc"/>
      ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 197) % 800}" cy="${(i * 83) % 420}" r="${1 + i % 3 * .7}" fill="#fff" opacity=".6"/>`).join("")}
      <path d="M0 560q200-70 400-30t400-20v490H0z" fill="#1d3038"/><path d="M0 660q240-60 460-20t340-20v380H0z" fill="#16262c"/>
      <path d="M300 660c10-90-10-150-20-220c40 40 46 60 54 90c0-70 20-130 60-170c-10 70-20 110-14 160c20-30 50-50 90-60c-50 50-80 100-76 200z" fill="#3b2a33"/>
      <g class="sway slow" fill="#31525a"><circle cx="270" cy="390" r="80"/><circle cx="380" cy="320" r="100"/><circle cx="480" cy="410" r="76"/><circle cx="330" cy="430" r="60"/></g><g fill="#46707a" opacity=".6"><circle cx="350" cy="300" r="50"/><circle cx="250" cy="370" r="34"/><circle cx="470" cy="390" r="32"/></g>
      <path class="ribbon-svg" d="M468 470q14 30-4 56q24 10 10 50M468 470q-22 26 0 60" stroke="#6db0ff" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M520 690v-70a40 40 0 0 1 80 0v70z" fill="#8b8fa3"/><path d="M544 622h32M544 640h32" stroke="#666a80" stroke-width="5"/>
      <g stroke="#bfe4f5" stroke-width="7" fill="none" stroke-linejoin="round" opacity=".85"><path d="M-10 800l60-60l40 50l60-80l50 70l70-90l50 90l70-70l50 80l70-90l60 80l60-70l50 60l80-80l50 70"/></g>
      <g fill="#e9f8ff" opacity=".8">${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 52} ${770 + (i % 3) * 14}l10-46l12 44z"/>`).join("")}</g><path d="M0 800h800v200H0z" fill="#0f1a20"/>`),
    dawn: () => wrap(`<rect width="800" height="1000" fill="url(#dawnsky)"/><circle cx="400" cy="560" r="420" fill="url(#sun)"/><circle class="rise" cx="400" cy="560" r="80" fill="#fff6d8"/>
      <g fill="#fff" opacity=".45"><ellipse cx="160" cy="220" rx="130" ry="14"/><ellipse cx="240" cy="246" rx="90" ry="10"/><ellipse cx="640" cy="300" rx="140" ry="13"/><ellipse cx="560" cy="170" rx="80" ry="9"/></g>
      <path d="M0 620q140-60 300-20t500-30v430H0z" fill="#a8708a"/><path d="M0 690q240-50 440-10t360-20v340H0z" fill="#74506e"/><path d="M0 800h800v200H0z" fill="#4b3654"/><path d="M0 800h800M0 860h800M0 930h800" stroke="#ffd9a8" stroke-opacity=".45" stroke-width="5"/>`)
  };

  const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <linearGradient id="gown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0cd8c"/><stop offset=".6" stop-color="#f6e6c4"/><stop offset="1" stop-color="#cfe2f2"/></linearGradient>
    <radialGradient id="lamp"><stop offset="0" stop-color="#ffdf9e"/><stop offset="1" stop-color="#ffdf9e" stop-opacity="0"/></radialGradient>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1f3d"/><stop offset="1" stop-color="#8a5432"/></linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a86c38"/><stop offset="1" stop-color="#2d1626"/></linearGradient>
    <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a3d"/><stop offset="1" stop-color="#3b4d8c"/></linearGradient>
    <linearGradient id="night2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12122b"/><stop offset="1" stop-color="#2f3a66"/></linearGradient>
    <radialGradient id="blood" cx="50%" cy="30%"><stop offset="0" stop-color="#8f2338"/><stop offset="1" stop-color="#1d0912"/></radialGradient>
    <radialGradient id="bluefire"><stop offset="0" stop-color="#4f8dff" stop-opacity=".75"/><stop offset="1" stop-color="#4f8dff" stop-opacity="0"/></radialGradient>
    <radialGradient id="moon"><stop offset="0" stop-color="#e8ecff" stop-opacity=".6"/><stop offset="1" stop-color="#e8ecff" stop-opacity="0"/></radialGradient>
    <linearGradient id="dawnsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6fb0"/><stop offset=".35" stop-color="#e59aa6"/><stop offset=".62" stop-color="#ffd59a"/></linearGradient>
    <radialGradient id="sun"><stop offset="0" stop-color="#fff2c4"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset="1" stop-color="#7fb6e8"/></linearGradient>
  </defs></svg>`;

  /* ---------- the slipper, with one crack per loop ---------- */
  function slipper(cracks) {
    const spots = [[118, 62], [60, 40], [150, 58], [24, 30], [90, 60], [176, 62], [40, 32], [134, 66], [74, 48], [18, 62], [162, 66], [104, 58], [50, 38], [190, 60], [126, 54], [28, 46], [82, 56], [144, 68], [66, 42], [110, 66]];
    const c = spots.slice(0, Math.min(cracks, 20)).map(([x, y], i) => {
      const s = i % 2 ? 1 : -1;
      return `<path d="M${x} ${y - 12}l${5 * s} 8l${-8 * s} 5l${6 * s} 9l${-4 * s} 6" />`;
    }).join("");
    return `<svg viewBox="0 0 220 120" aria-hidden="true"><defs><clipPath id="sl"><path d="M8 14C40 8 58 50 104 60C140 68 172 48 200 58C220 66 216 90 190 94C142 102 100 100 66 78C52 68 42 62 32 64L24 112H10L4 54z"/></clipPath></defs>
      <path d="M8 14C40 8 58 50 104 60C140 68 172 48 200 58C220 66 216 90 190 94C142 102 100 100 66 78C52 68 42 62 32 64L24 112H10L4 54z" fill="url(#glass)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
      <g clip-path="url(#sl)" fill="none" stroke="#2b2148" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${c}</g></svg>`;
  }

  return { figures, scenes, defs, slipper };
})();
