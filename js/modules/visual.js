// Maps visualType -> a render function that draws an SVG/CSS animation into a container.
window.TinyTutor = window.TinyTutor || {};

(function () {
  // Wraps SVG shapes in a 340x200 scene; label is the screen-reader description.
  function svgScene(name, label, body) {
    return function (container) {
      container.innerHTML = `
        <div class="visual-scene visual-${name}">
          <svg class="visual-svg" viewBox="0 0 340 200" role="img" aria-label="${label}">${body}</svg>
        </div>`;
    };
  }

  function arrow(x1, x2, y) {
    return `<g class="v-arrow"><path d="M${x1} ${y} H${x2}" /><path d="M${x2 - 10} ${y - 10} L${x2} ${y} L${x2 - 10} ${y + 10}" /></g>`;
  }

  function caption(text) {
    return `<text class="vis-label" x="170" y="190">${text}</text>`;
  }

  function monitor(x, y) {
    return `<g transform="translate(${x - 22} ${y - 18})">
      <rect width="44" height="30" rx="5" fill="#5a9fcb" />
      <rect x="4" y="4" width="36" height="22" rx="3" fill="#e4f2fa" />
      <rect x="18" y="30" width="8" height="6" fill="#7b8494" />
      <rect x="10" y="35" width="24" height="4" rx="2" fill="#7b8494" />
    </g>`;
  }

  function cat(x, y, r, color) {
    return `<g>
      <path d="M${x - r} ${y - r * 0.2} L${x - r * 0.8} ${y - r * 1.3} L${x - r * 0.2} ${y - r * 0.85} Z" fill="${color}" />
      <path d="M${x + r} ${y - r * 0.2} L${x + r * 0.8} ${y - r * 1.3} L${x + r * 0.2} ${y - r * 0.85} Z" fill="${color}" />
      <circle cx="${x}" cy="${y}" r="${r}" fill="${color}" />
      <circle cx="${x - r * 0.35}" cy="${y - r * 0.1}" r="${r * 0.12}" fill="#3b4453" />
      <circle cx="${x + r * 0.35}" cy="${y - r * 0.1}" r="${r * 0.12}" fill="#3b4453" />
      <circle cx="${x}" cy="${y + r * 0.3}" r="${r * 0.1}" fill="#f29a78" />
    </g>`;
  }

  function face(x, y, mouth) {
    const mouths = {
      happy: `M${x - 10} ${y + 6} Q${x} ${y + 16} ${x + 10} ${y + 6}`,
      calm: `M${x - 9} ${y + 10} H${x + 9}`,
      sad: `M${x - 10} ${y + 14} Q${x} ${y + 4} ${x + 10} ${y + 14}`
    };
    return `<g>
      <circle cx="${x}" cy="${y}" r="26" fill="#ffe3cf" />
      <circle cx="${x - 9}" cy="${y - 6}" r="3" fill="#3b4453" />
      <circle cx="${x + 9}" cy="${y - 6}" r="3" fill="#3b4453" />
      <path d="${mouths[mouth]}" stroke="#3b4453" stroke-width="3" stroke-linecap="round" fill="none" />
    </g>`;
  }

  function cloud(x, y, fill) {
    return `<g fill="${fill}">
      <ellipse cx="${x}" cy="${y}" rx="24" ry="13" />
      <circle cx="${x - 9}" cy="${y - 8}" r="11" />
      <circle cx="${x + 8}" cy="${y - 10}" r="13" />
    </g>`;
  }

  function car(y, color, cls) {
    return `<g class="${cls}">
      <rect x="0" y="${y}" width="56" height="24" rx="9" fill="${color}" />
      <rect x="12" y="${y - 12}" width="30" height="16" rx="6" fill="${color}" />
      <rect x="17" y="${y - 8}" width="20" height="9" rx="3" fill="#e4f2fa" />
      <circle cx="14" cy="${y + 24}" r="6" fill="#3b4453" />
      <circle cx="42" cy="${y + 24}" r="6" fill="#3b4453" />
    </g>`;
  }

  function star(cx, cy, r, fill, cls) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r * 0.45 : r;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon class="${cls || ""}" points="${pts.join(" ")}" fill="${fill}" />`;
  }

  function bottle(x, y, fill, extra) {
    return `<g transform="translate(${x} ${y}) ${extra || ""}">
      <rect x="0" y="18" width="30" height="62" rx="9" fill="${fill}" />
      <rect x="9" y="2" width="12" height="20" rx="3" fill="${fill}" />
      <rect x="7" y="0" width="16" height="6" rx="2" fill="#7b8494" />
    </g>`;
  }

  const VISUALS = {
    balloon: function (container) {
      container.innerHTML = `
        <div class="visual-scene visual-balloon">
          <div class="balloon"></div>
          <div class="balloon-string"></div>
        </div>`;
    },
    "falling-ball": function (container) {
      container.innerHTML = `
        <div class="visual-scene visual-falling-ball">
          <div class="ball"></div>
          <div class="ground"></div>
        </div>`;
    },
    "sun-leaf": function (container) {
      container.innerHTML = `
        <div class="visual-scene visual-sun-leaf">
          <div class="sun" role="img" aria-label="Sun"></div>
          <div class="sun-beam" aria-hidden="true"></div>
          <div class="leaf" role="img" aria-label="Leaf"></div>
        </div>`;
    },

    "coins-trade": svgScene("coins-trade", "Coins are traded for an apple", `
      <g class="v-float">
        <ellipse cx="80" cy="128" rx="36" ry="13" fill="#ffd666" stroke="#e0b84a" stroke-width="3" />
        <ellipse cx="80" cy="110" rx="36" ry="13" fill="#ffd666" stroke="#e0b84a" stroke-width="3" />
        <ellipse cx="80" cy="92" rx="36" ry="13" fill="#ffd666" stroke="#e0b84a" stroke-width="3" />
      </g>
      <text class="vis-small" x="80" y="160">coins</text>
      ${arrow(140, 196, 104)}
      <circle cx="262" cy="110" r="32" fill="#f29a78" />
      <path d="M262 80 Q264 68 274 64" stroke="#8a6a4a" stroke-width="4" fill="none" stroke-linecap="round" />
      <ellipse cx="282" cy="70" rx="11" ry="5" fill="#6fb58f" />
      <text class="vis-small" x="262" y="160">apple</text>
      ${caption("Trade coins for things you want")}`),

    "recycle-loop": svgScene("recycle-loop", "An old bottle goes into a recycling bin and comes out as a new bottle", `
      ${bottle(34, 52, "#c7ccd4", "rotate(-14 15 50)")}
      <text class="vis-small" x="50" y="160">old</text>
      ${arrow(82, 124, 104)}
      <rect x="134" y="62" width="72" height="12" rx="6" fill="#4f9a73" />
      <rect x="140" y="74" width="60" height="74" rx="8" fill="#6fb58f" />
      <g class="v-spin">
        <circle cx="170" cy="110" r="18" fill="none" stroke="#ffffff" stroke-width="5" stroke-dasharray="24 13" />
      </g>
      ${arrow(216, 258, 104)}
      <g class="v-pulse">${bottle(274, 52, "#a8d4ef")}</g>
      <text class="vis-small" x="289" y="160">new</text>
      ${caption("Old things get made into new things")}`),

    microscope: svgScene("microscope", "Tiny germs seen through a magnifying glass", `
      <line x1="216" y1="134" x2="256" y2="172" stroke="#7b8494" stroke-width="12" stroke-linecap="round" />
      <circle cx="170" cy="88" r="64" fill="#ffffff" stroke="#7b8494" stroke-width="7" />
      <g class="v-wiggle">
        <circle cx="146" cy="70" r="15" fill="#a8e0c2" />
        <circle cx="141" cy="67" r="2.5" fill="#3b4453" /><circle cx="151" cy="67" r="2.5" fill="#3b4453" />
      </g>
      <g class="v-wiggle v-delay">
        <circle cx="194" cy="82" r="12" fill="#c9bdf0" />
        <circle cx="190" cy="80" r="2.2" fill="#3b4453" /><circle cx="198" cy="80" r="2.2" fill="#3b4453" />
      </g>
      <g class="v-wiggle">
        <circle cx="160" cy="116" r="13" fill="#f6b8c6" />
        <circle cx="156" cy="114" r="2.3" fill="#3b4453" /><circle cx="164" cy="114" r="2.3" fill="#3b4453" />
      </g>
      <text class="vis-small" x="60" y="60">germs</text>
      <path d="M84 64 L126 70" stroke="#7b8494" stroke-width="2" stroke-dasharray="4 4" />
      ${caption("Too tiny to see without a microscope")}`),

    "day-night": svgScene("day-night", "The Sun lights one side of the Earth for day while the other side has night", `
      <circle class="v-pulse" cx="44" cy="90" r="28" fill="#ffd666" />
      <path d="M78 90 H124" stroke="#ffd666" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 8" />
      <circle cx="200" cy="90" r="64" fill="#a8d4ef" />
      <path d="M200 26 A64 64 0 0 1 200 154 Z" fill="#4a5578" />
      <circle class="v-twinkle" cx="226" cy="64" r="3" fill="#ffffff" />
      <circle class="v-twinkle v-delay" cx="242" cy="108" r="2.5" fill="#ffffff" />
      <text class="vis-label" x="168" y="96">Day</text>
      <text class="vis-label vis-light" x="232" y="96">Night</text>
      ${caption("Sunny side has day, far side has night")}`),

    "lock-code": svgScene("lock-code", "A secret code opens a lock", `
      <rect x="20" y="82" width="124" height="44" rx="22" fill="#ffffff" stroke="#c7ccd4" stroke-width="3" />
      <g class="v-blink">
        <circle cx="50" cy="104" r="6" fill="#3b4453" /><circle cx="72" cy="104" r="6" fill="#3b4453" />
        <circle cx="94" cy="104" r="6" fill="#3b4453" /><circle cx="116" cy="104" r="6" fill="#3b4453" />
      </g>
      <text class="vis-small" x="82" y="148">secret code</text>
      ${arrow(156, 206, 104)}
      <path class="v-unlock" d="M238 92 V74 A22 22 0 0 1 282 74 V92" stroke="#7b8494" stroke-width="9" fill="none" stroke-linecap="round" />
      <rect x="224" y="88" width="72" height="58" rx="12" fill="#ffd666" />
      <circle cx="260" cy="110" r="7" fill="#3b4453" />
      <rect x="257" y="112" width="6" height="16" rx="3" fill="#3b4453" />
      ${caption("Only the right code opens the lock")}`),

    network: svgScene("network", "Computers connected by lines, passing a message", `
      <g stroke="#a8d4ef" stroke-width="6" stroke-linecap="round">
        <line x1="50" y1="44" x2="170" y2="96" /><line x1="290" y1="44" x2="170" y2="96" />
        <line x1="50" y1="148" x2="170" y2="96" /><line x1="290" y1="148" x2="170" y2="96" />
      </g>
      <circle cx="170" cy="96" r="16" fill="#6fb58f" />
      ${monitor(50, 44)}${monitor(290, 44)}${monitor(50, 148)}${monitor(290, 148)}
      <g class="v-travel">
        <rect x="40" y="36" width="22" height="16" rx="3" fill="#ffd666" stroke="#e0b84a" stroke-width="2" />
        <path d="M40 37 L51 46 L62 37" stroke="#e0b84a" stroke-width="2" fill="none" />
      </g>
      ${caption("Messages zoom between computers")}`),

    "code-steps": svgScene("code-steps", "A list of steps moves a robot to a star", `
      <rect x="16" y="30" width="140" height="132" rx="14" fill="#ffffff" />
      <text class="vis-step" x="32" y="66">1. Right</text>
      <text class="vis-step" x="32" y="104">2. Right</text>
      <text class="vis-step" x="32" y="142">3. Down</text>
      <g fill="#ffffff" stroke="#c9d6e3" stroke-width="2">
        <rect x="190" y="40" width="40" height="40" /><rect x="230" y="40" width="40" height="40" /><rect x="270" y="40" width="40" height="40" />
        <rect x="190" y="80" width="40" height="40" /><rect x="230" y="80" width="40" height="40" /><rect x="270" y="80" width="40" height="40" />
      </g>
      ${star(290, 100, 14, "#ffd666")}
      <g class="v-robot">
        <rect x="198" y="48" width="24" height="24" rx="6" fill="#5a9fcb" />
        <circle cx="205" cy="58" r="3" fill="#ffffff" /><circle cx="215" cy="58" r="3" fill="#ffffff" />
      </g>
      ${caption("The computer follows each step in order")}`),

    "learn-examples": svgScene("learn-examples", "A computer studies many cat pictures, then spots a new cat", `
      ${cat(46, 44, 14, "#ffc7ad")}${cat(46, 92, 14, "#c7ccd4")}${cat(46, 140, 14, "#fde3a0")}
      ${arrow(76, 116, 92)}
      <rect x="128" y="62" width="72" height="52" rx="8" fill="#5a9fcb" />
      <rect x="134" y="68" width="60" height="40" rx="5" fill="#e4f2fa" />
      <g class="v-blink"><circle cx="150" cy="88" r="4" fill="#5a9fcb" /><circle cx="164" cy="88" r="4" fill="#5a9fcb" /><circle cx="178" cy="88" r="4" fill="#5a9fcb" /></g>
      <rect x="152" y="114" width="24" height="8" fill="#7b8494" />
      ${arrow(212, 250, 92)}
      <g class="v-pulse">${cat(286, 86, 22, "#c9bdf0")}</g>
      <text class="vis-label vis-good" x="286" y="138">Cat!</text>
      ${caption("It learns from lots of examples")}`),

    "phone-apps": svgScene("phone-apps", "A phone with app buttons, each for one job", `
      <rect x="122" y="10" width="96" height="160" rx="16" fill="#3b4453" />
      <rect x="130" y="24" width="80" height="132" rx="6" fill="#e4f2fa" />
      <rect class="v-pulse" x="140" y="36" width="26" height="26" rx="7" fill="#f29a78" />
      <circle cx="153" cy="49" r="6" fill="#ffffff" />
      <rect x="174" y="36" width="26" height="26" rx="7" fill="#c9bdf0" />
      <path d="M183 42 V56 M183 42 L193 40 V52" stroke="#ffffff" stroke-width="3" fill="none" />
      <rect x="140" y="72" width="26" height="26" rx="7" fill="#6fb58f" />
      <path d="M153 78 A6 6 0 0 1 153 90 A6 6 0 0 1 153 78" fill="#ffffff" />
      <rect x="174" y="72" width="26" height="26" rx="7" fill="#ffd666" />
      <path d="M182 80 L194 85 L182 90 Z" fill="#ffffff" />
      <rect x="140" y="108" width="26" height="26" rx="7" fill="#5a9fcb" />
      <rect x="174" y="108" width="26" height="26" rx="7" fill="#f6b8c6" />
      <text class="vis-small" x="70" y="54">camera</text>
      <path d="M100 50 H134" stroke="#7b8494" stroke-width="2" stroke-dasharray="4 4" />
      <text class="vis-small" x="272" y="54">music</text>
      <path d="M206 50 H244" stroke="#7b8494" stroke-width="2" stroke-dasharray="4 4" />
      ${caption("Each app does one job")}`),

    "vote-bars": svgScene("vote-bars", "Votes go into a box; the game with the most votes wins", `
      <rect class="v-drop" x="62" y="40" width="36" height="26" rx="3" fill="#ffffff" stroke="#c7ccd4" stroke-width="2" />
      <rect x="40" y="96" width="80" height="62" rx="8" fill="#5a9fcb" />
      <rect x="62" y="96" width="36" height="6" rx="3" fill="#3a7aa6" />
      <text class="vis-small" x="80" y="176">vote</text>
      <line x1="160" y1="150" x2="320" y2="150" stroke="#c7ccd4" stroke-width="3" />
      <rect class="v-grow" x="180" y="62" width="48" height="88" rx="6" fill="#6fb58f" />
      <rect class="v-grow" x="256" y="106" width="48" height="44" rx="6" fill="#c9bdf0" />
      <text class="vis-label" x="204" y="54">4</text>
      <text class="vis-label" x="280" y="98">2</text>
      <text class="vis-small" x="204" y="168">Tag</text>
      <text class="vis-small" x="280" y="168">Ball</text>
      ${caption("Most votes wins")}`),

    "road-lines": svgScene("road-lines", "Two cars drive in their own lanes on a road", `
      <rect x="0" y="52" width="340" height="104" fill="#c7ccd4" />
      <line x1="0" y1="104" x2="340" y2="104" stroke="#ffffff" stroke-width="5" stroke-dasharray="22 16" />
      <line x1="0" y1="56" x2="340" y2="56" stroke="#ffd666" stroke-width="4" />
      <line x1="0" y1="152" x2="340" y2="152" stroke="#ffd666" stroke-width="4" />
      ${car(72, "#f29a78", "v-drive-right")}
      ${car(120, "#5a9fcb", "v-drive-left")}
      ${caption("Lines help everyone stay safe")}`),

    "cake-share": svgScene("cake-share", "A cake cut into four equal slices for four friends", `
      <path class="v-slice-tr" d="M170 90 L170 32 A58 58 0 0 1 228 90 Z" fill="#ffc7ad" stroke="#ffffff" stroke-width="3" />
      <path class="v-slice-br" d="M170 90 L228 90 A58 58 0 0 1 170 148 Z" fill="#c9bdf0" stroke="#ffffff" stroke-width="3" />
      <path class="v-slice-bl" d="M170 90 L170 148 A58 58 0 0 1 112 90 Z" fill="#a8e0c2" stroke="#ffffff" stroke-width="3" />
      <path class="v-slice-tl" d="M170 90 L112 90 A58 58 0 0 1 170 32 Z" fill="#fde3a0" stroke="#ffffff" stroke-width="3" />
      ${face(272, 40, "happy").replace("#ffe3cf", "#ffc7ad")}
      ${face(272, 140, "happy").replace("#ffe3cf", "#c9bdf0")}
      ${face(68, 140, "happy").replace("#ffe3cf", "#a8e0c2")}
      ${face(68, 40, "happy").replace("#ffe3cf", "#fde3a0")}
      ${caption("Everyone gets an equal slice")}`),

    "pizza-fraction": svgScene("pizza-fraction", "A pizza cut into 4 slices with one slice showing one quarter", `
      <circle cx="120" cy="90" r="62" fill="#ffd666" stroke="#e0a85a" stroke-width="8" />
      <path class="v-pulse" d="M120 90 L120 32 A58 58 0 0 1 178 90 Z" fill="#f29a78" />
      <line x1="120" y1="28" x2="120" y2="152" stroke="#e0a85a" stroke-width="4" />
      <line x1="58" y1="90" x2="182" y2="90" stroke="#e0a85a" stroke-width="4" />
      <circle cx="90" cy="64" r="7" fill="#e07a5f" /><circle cx="94" cy="118" r="7" fill="#e07a5f" /><circle cx="148" cy="120" r="7" fill="#e07a5f" />
      <text class="vis-big" x="250" y="76">1</text>
      <line x1="228" y1="88" x2="272" y2="88" stroke="#3b4453" stroke-width="4" stroke-linecap="round" />
      <text class="vis-big" x="250" y="128">4</text>
      <text class="vis-small vis-left" x="282" y="70">slice</text>
      <text class="vis-small vis-left" x="282" y="122">slices</text>
      ${caption("1 slice out of 4 is one quarter")}`),

    "shape-row": svgScene("shape-row", "A circle, square, triangle, and rectangle with their names", `
      <circle class="v-float" cx="46" cy="86" r="28" fill="#f6b8c6" />
      <rect class="v-float v-delay" x="100" y="58" width="56" height="56" rx="4" fill="#a8d4ef" />
      <polygon class="v-float" points="212,56 244,114 180,114" fill="#fde3a0" />
      <rect class="v-float v-delay" x="262" y="66" width="68" height="40" rx="4" fill="#a8e0c2" />
      <text class="vis-small" x="46" y="140">circle</text>
      <text class="vis-small" x="128" y="140">square</text>
      <text class="vis-small" x="212" y="140">triangle</text>
      <text class="vis-small" x="296" y="140">rectangle</text>
      ${caption("A plate is a circle, a book is a rectangle")}`),

    "pattern-next": svgScene("pattern-next", "Circle, square, circle, square, circle, then a question mark", `
      <circle cx="36" cy="88" r="20" fill="#f29a78" />
      <rect x="72" y="68" width="40" height="40" rx="4" fill="#5a9fcb" />
      <circle cx="146" cy="88" r="20" fill="#f29a78" />
      <rect x="182" y="68" width="40" height="40" rx="4" fill="#5a9fcb" />
      <circle cx="256" cy="88" r="20" fill="#f29a78" />
      <rect class="v-blink" x="284" y="66" width="44" height="44" rx="8" fill="#ffffff" stroke="#7b8494" stroke-width="3" stroke-dasharray="6 5" />
      <text class="vis-big" x="306" y="102">?</text>
      ${caption("It repeats, so you can guess what's next")}`),

    "sleep-charge": svgScene("sleep-charge", "A sleeping child next to a battery that fills up", `
      <path d="M78 26 A30 30 0 1 0 104 70 A24 24 0 0 1 78 26 Z" fill="#ffd666" />
      <text class="vis-zzz v-float" x="112" y="44">z z z</text>
      <rect x="20" y="96" width="10" height="56" rx="4" fill="#c9a37a" />
      <rect x="20" y="124" width="130" height="22" rx="6" fill="#c9bdf0" />
      <ellipse cx="50" cy="118" rx="18" ry="9" fill="#ffffff" />
      <circle cx="52" cy="106" r="14" fill="#ffe3cf" />
      <path d="M45 104 Q48 107 51 104 M55 104 Q58 107 61 104" stroke="#3b4453" stroke-width="2" fill="none" />
      <rect x="70" y="112" width="80" height="14" rx="6" fill="#a8d4ef" />
      ${arrow(166, 196, 112)}
      <rect x="208" y="86" width="100" height="52" rx="10" fill="#ffffff" stroke="#3b4453" stroke-width="5" />
      <rect x="308" y="100" width="9" height="24" rx="3" fill="#3b4453" />
      <rect class="v-charge" x="215" y="93" width="86" height="38" rx="5" fill="#6fb58f" />
      ${caption("Sleep recharges your body and brain")}`),

    "feelings-weather": svgScene("feelings-weather", "Sunny happy face, cloudy calm face, rainy sad face", `
      <circle class="v-pulse" cx="60" cy="40" r="18" fill="#ffd666" />
      ${cloud(170, 44, "#e1e5ea")}
      ${cloud(280, 40, "#b7c0cc")}
      <g class="v-rain" stroke="#5a9fcb" stroke-width="3" stroke-linecap="round">
        <line x1="270" y1="58" x2="267" y2="66" /><line x1="282" y1="60" x2="279" y2="68" /><line x1="294" y1="58" x2="291" y2="66" />
      </g>
      ${face(60, 110, "happy")}${face(170, 110, "calm")}${face(280, 110, "sad")}
      <text class="vis-small" x="60" y="160">happy</text>
      <text class="vis-small" x="170" y="160">calm</text>
      <text class="vis-small" x="280" y="160">sad</text>
      ${caption("All feelings are okay")}`),

    "moon-orbit": svgScene("moon-orbit", "The Moon travels in a circle around the Earth", `
      <circle cx="170" cy="88" r="68" fill="none" stroke="#a8b4c4" stroke-width="2.5" stroke-dasharray="6 7" />
      <circle cx="170" cy="88" r="30" fill="#5a9fcb" />
      <path d="M152 74 Q162 64 172 74 Q176 86 164 90 Q150 90 152 74 Z" fill="#6fb58f" />
      <path d="M178 96 Q190 92 194 102 Q186 112 176 106 Z" fill="#6fb58f" />
      <g class="v-orbit">
        <circle cx="238" cy="88" r="13" fill="#d7dbe2" />
        <circle cx="234" cy="84" r="3" fill="#b7bfca" /><circle cx="242" cy="93" r="2.5" fill="#b7bfca" />
      </g>
      <text class="vis-small" x="170" y="136">Earth</text>
      ${caption("The Moon goes around and around Earth")}`),

    "star-glow": svgScene("star-glow", "Our Sun is a big glowing star; other stars are far away", `
      <defs>
        <radialGradient id="sun-glow">
          <stop offset="0%" stop-color="#fff3c7" />
          <stop offset="60%" stop-color="#ffd666" />
          <stop offset="100%" stop-color="#f6b26b" />
        </radialGradient>
        <radialGradient id="sun-halo">
          <stop offset="55%" stop-color="#ffd666" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#ffd666" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="340" height="200" fill="#4a5578" />
      <circle class="v-pulse" cx="96" cy="86" r="58" fill="url(#sun-halo)" />
      <circle cx="96" cy="86" r="38" fill="url(#sun-glow)" />
      <text class="vis-small vis-light" x="96" y="156">our Sun</text>
      ${star(220, 46, 7, "#ffffff", "v-twinkle")}
      ${star(296, 70, 5, "#ffffff", "v-twinkle v-delay")}
      ${star(250, 110, 6, "#ffffff", "v-twinkle")}
      ${star(310, 128, 4, "#ffffff", "v-twinkle v-delay")}
      ${star(200, 132, 4, "#ffffff", "v-twinkle v-delay")}
      <text class="vis-small vis-light" x="262" y="156">far-away stars</text>
      <text class="vis-label vis-light" x="170" y="190">Stars are giant balls of hot gas</text>`)
  };

  function render(visualType, container, title) {
    const fn = VISUALS[visualType];
    if (fn) {
      fn(container);
    } else {
      container.innerHTML = `
        <div class="visual-scene visual-fallback">
          <span class="fallback-title">${title || ""}</span>
        </div>`;
    }
  }

  window.TinyTutor.visual = { render };
})();
