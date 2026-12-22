// =========================================================
// The zoo: original, hand-coded, full-body characters.
//
// Every character is a string of SVG on a 200 x 200 stage (the giraffe is
// taller) standing on y=186. Moving parts are wrapped with part(), which sets
// the pivot point; the classes (rock, puff, ...) are animated in style.css.
// Eyes always come from eyes(), so sleeping, blinking and looking around work
// for every character without extra code.
// =========================================================
const INK = "#3a2a24";

const part = (cls, x, y, inner, vars = "") =>
  `<g class="${cls}" style="transform-origin:${x}px ${y}px;${vars}">${inner}</g>`;
const mirror = (inner) => inner + `<g transform="translate(200 0) scale(-1 1)">${inner}</g>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, rx, ry, fill, rot = 0) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ""}/>`;
const line = (d, stroke, w, extra = "") =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const shape = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const shadow = (rx = 56, x = 100, y = 187) => oval(x, y, rx, 7, "rgba(40,30,20,.16)");
const cheeks = (x1, x2, y, rx = 7) => oval(x1, y, rx, rx * 0.6, "rgba(240,110,120,.42)") + oval(x2, y, rx, rx * 0.6, "rgba(240,110,120,.42)");
const smile = (x, y, w = 8, col = INK) => line(`M${x - w} ${y} Q${x} ${y + w * 0.9} ${x + w} ${y}`, col, 2.6);

function eyes(points, y, r = 6) {
  const open = points.map((x) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.18}" fill="${INK}"/>` +
    `<circle cx="${x + r * 0.32}" cy="${y - r * 0.42}" r="${r * 0.36}" fill="#fff"/><circle cx="${x - r * 0.3}" cy="${y + r * 0.45}" r="${r * 0.17}" fill="#fff"/>`).join("");
  const shut = points.map((x) => line(`M${x - r} ${y} Q${x} ${y + r} ${x + r} ${y}`, INK, 2.6)).join("");
  return `<g class="eyes-open"><g class="blink" style="transform-origin:100px ${y}px">${open}</g></g><g class="eyes-shut">${shut}</g>`;
}

const monkeyHead = () =>
  part("rock", 100, 110,
    mirror(dot(61, 80, 16, "#8a5a3c") + dot(61, 80, 9, "#f0c9a4")) +
    dot(100, 76, 38, "#8a5a3c") + shape("M92 42 Q96 26 108 30 Q102 34 108 42 Z", "#8a5a3c") +
    dot(86, 74, 17, "#f6dcbc") + dot(114, 74, 17, "#f6dcbc") + oval(100, 90, 27, 19, "#f6dcbc") +
    eyes([87, 113], 74, 6) + oval(97, 86, 1.8, 1.4, INK) + oval(103, 86, 1.8, 1.4, INK) + smile(100, 94, 9) + cheeks(78, 122, 88), "--a:4deg;--d:3.4s");

const bigClaw = (col, dark) =>
  part("rock", 54, 122,
    line("M56 122 Q36 116 34 92", dark, 11) + dot(33, 80, 15, col) +
    shape("M20 84 C2 70 8 44 28 38 C24 54 30 62 38 68 Z", col) +
    part("snap", 40, 76, shape("M34 74 C56 78 64 52 48 36 C46 50 40 58 32 62 Z", col)), "--a:7deg;--d:2.6s");

const swimmer = (col, dark, fin) =>
  part("rock", 52, 0, shape("M44 0 C62 -22 72 -20 74 -16 C68 -4 68 4 74 16 C72 20 62 22 44 0 Z", dark), "--a:14deg;--d:.7s") +
  shape("M-8 -26 C8 -46 26 -38 30 -22 Z", dark) +
  oval(8, 0, 44, 30, col) + shape("M10 -29 C20 -14 20 14 10 29 C18 29 26 27 30 26 C40 12 40 -12 30 -26 C26 -27 18 -29 10 -29 Z", fin) +
  part("rock", 6, 6, shape("M4 4 C20 0 26 14 14 20 C8 18 4 12 4 4 Z", dark), "--a:16deg;--d:.9s") +
  `<g class="eyes-open"><circle cx="-16" cy="-6" r="10" fill="#fff"/><circle cx="-18" cy="-5" r="6" fill="${INK}"/><circle cx="-16" cy="-8" r="2" fill="#fff"/></g>` +
  `<g class="eyes-shut">${line("M-26 -5 Q-17 3 -8 -5", INK, 2.6)}</g>` + line("M-34 8 Q-27 14 -20 10", INK, 2.4) + oval(-10, 9, 6, 3.6, "rgba(240,110,120,.45)");

const ART = {
  ram: () => shadow() + mirror(`<rect x="70" y="150" width="14" height="36" rx="7" fill="#7a5a45"/>`) +
    part("puff", 100, 180, [[100, 132, 40, "#f3e3c8"], [66, 134, 24, "#fbf1e0"], [134, 134, 24, "#fbf1e0"], [78, 156, 21, "#f3e3c8"], [122, 156, 21, "#f3e3c8"], [74, 110, 22, "#fffaf0"], [126, 110, 22, "#fffaf0"], [100, 142, 28, "#fbf1e0"]].map((c) => dot(...c)).join("")) +
    part("rock", 100, 118, oval(100, 84, 28, 32, "#e9c7a0") + oval(100, 102, 17, 12, "#f6dfc0") +
      mirror(line("M84 60 C56 44 38 66 44 88 C49 106 72 102 70 86 C69 77 59 77 59 85", "#b97f49", 14) + line("M84 60 C56 44 38 66 44 88 C49 106 72 102 70 86", "#dba86f", 4, `stroke-dasharray="1 9"`)) +
      dot(84, 54, 13, "#fffaf0") + dot(100, 48, 15, "#fffaf0") + dot(116, 54, 13, "#fffaf0") +
      eyes([88, 112], 82, 5.6) + shape("M95 97 h10 l-5 6 Z", "#8a5a4a") + smile(100, 105, 6) + cheeks(80, 120, 94), "--a:5deg;--d:3.8s"),

  bull: () => shadow(62) + part("rock", 144, 132, line("M142 132 C170 128 168 154 164 164", "#8f5635", 7) + oval(163, 168, 6, 11, "#5b3420"), "--a:14deg;--d:2.4s") +
    mirror(`<rect x="66" y="146" width="19" height="40" rx="9" fill="#a0623e"/><rect x="66" y="177" width="19" height="9" rx="4" fill="#5b3420"/>`) +
    part("puff", 100, 184, oval(100, 136, 48, 39, "#b8744a") + oval(100, 148, 29, 25, "#d79a6c")) +
    ["#f6a21c", "#ffd34d", "#f6791c", "#ffd34d", "#f6a21c", "#ffd34d", "#f6791c", "#ffd34d", "#f6a21c"].map((c, i) => dot(66 + i * 8.5, 122 + 14 * Math.sin((i / 8) * Math.PI), 6.5, c)).join("") +
    part("rock", 100, 116, mirror(shape("M74 60 C50 58 38 38 48 18 C52 38 66 44 86 50 Z", "#fff1d6") + part("rock", 66, 76, oval(52, 78, 17, 9, "#a0623e", -14) + oval(52, 78, 11, 5, "#f2b7a0", -14), "--a:12deg;--d:2.1s")) +
      oval(100, 82, 39, 36, "#b8744a") + shape("M90 48 Q100 34 112 48 Q104 58 100 66 Q96 56 90 48 Z", "#7d4729") + oval(100, 102, 27, 17, "#f4d3b6") +
      eyes([83, 117], 78, 6.2) + oval(91, 99, 3, 4, "#a0623e") + oval(109, 99, 3, 4, "#a0623e") + smile(100, 108, 7) + cheeks(73, 127, 92), "--a:4deg;--d:4.2s"),

  monkey: () => shadow() + part("rock", 130, 160, line("M128 162 C168 168 178 128 156 118 C142 112 136 128 148 132", "#754a30", 9), "--a:7deg;--d:3s") +
    part("puff", 100, 184, oval(100, 146, 33, 36, "#8a5a3c") + oval(100, 150, 21, 25, "#f0cfa8")) +
    mirror(oval(76, 179, 17, 8.5, "#754a30") + oval(72, 180, 9, 5, "#f0cfa8")) +
    line("M74 130 C54 140 54 162 70 166", "#8a5a3c", 13) +
    part("rock", 126, 130, line("M126 130 C150 128 160 108 158 90", "#8a5a3c", 13) + dot(158, 86, 9, "#f0cfa8"), "--a:13deg;--d:1.2s") + monkeyHead(),

  crab: () => shadow(66) + mirror([[0, 0], [8, 12], [18, 22]].map(([dx, dy], i) => part("rock", 60 + dx, 142 + dy, line(`M${60 + dx} ${142 + dy} L${36 + dx} ${150 + dy * 0.7} L${28 + dx} ${174 + dy * 0.5}`, "#c94a30", 7), `--a:5deg;--d:${0.9 + i * 0.2}s`)).join("") + bigClaw("#ef6f50", "#c94a30")) +
    part("puff", 100, 180, line("M84 108 L80 84 M116 108 L120 84", "#c94a30", 7) + oval(100, 138, 57, 37, "#ef6f50") + oval(100, 126, 42, 18, "#f79377") + dot(72, 122, 4, "#ffc3ae") + dot(128, 124, 5, "#ffc3ae") + dot(118, 114, 3, "#ffc3ae") +
      dot(80, 80, 14, "#fff") + dot(120, 80, 14, "#fff") + eyes([80, 120], 80, 7.5) + smile(100, 142, 14) + cheeks(66, 134, 142, 9)),

  lion: () => shadow() + part("rock", 132, 168, line("M130 168 C170 170 172 140 164 124", "#e0a03c", 8) + dot(163, 118, 11, "#b5561f"), "--a:9deg;--d:2.8s") +
    part("puff", 100, 184, oval(100, 146, 37, 39, "#f4b94a") + oval(100, 152, 22, 27, "#ffe0a0")) + mirror(oval(78, 178, 19, 9.5, "#f4b94a") + line("M72 180 v5 M79 181 v5", "#c98a2c", 2)) +
    part("rock", 100, 116, part("puff", 100, 82, Array.from({ length: 16 }, (_, i) => { const t = (i / 16) * 6.283; return dot(100 + 43 * Math.cos(t), 80 + 43 * Math.sin(t), 14, i % 2 ? "#b5561f" : "#d0702d"); }).join("") + dot(100, 80, 45, "#d0702d")) +
      mirror(dot(72, 52, 11, "#f4b94a") + dot(72, 52, 5.5, "#f2a08c")) + dot(100, 81, 35, "#f9c960") + oval(90, 95, 13, 10.5, "#fff0cf") + oval(110, 95, 13, 10.5, "#fff0cf") +
      eyes([85, 115], 77, 6.2) + shape("M93 86 h14 q-2 8 -7 9 q-5 -1 -7 -9 Z", "#7a3b22") + smile(94, 98, 6) + smile(106, 98, 6) + cheeks(75, 125, 90) + line("M78 97 L64 94 M78 101 L65 103 M122 97 L136 94 M122 101 L135 103", "#c98a2c", 1.6), "--a:4deg;--d:4s"),

  peacock: () => shadow(40) + part("fan", 100, 156, [-80, -64, -48, -32, -16, 0, 16, 32, 48, 64, 80].map((a, i) => `<g transform="rotate(${a} 100 156)">${line("M100 150 L100 60", "#2b8a6b", 3)}${shape("M100 22 C122 44 118 78 100 92 C82 78 78 44 100 22 Z", i % 2 ? "#2fa583" : "#3cba92")}${oval(100, 56, 11, 14, "#ffd257")}${oval(100, 58, 7.5, 9.5, "#28b0c8")}${dot(100, 61, 4.5, "#23408f")}</g>`).join("")) +
    line("M92 172 v13 M108 172 v13 M86 186 h12 M102 186 h12", "#c9822c", 4) + part("puff", 100, 180, oval(100, 148, 27, 32, "#2c74d1") + oval(100, 156, 16, 20, "#5a9be8")) +
    part("rock", 100, 140, shape("M84 142 C82 124 86 110 86 96 L114 96 C114 110 118 124 116 142 Z", "#2c74d1") + line("M100 74 L88 50 M100 74 V46 M100 74 L112 50", "#2c74d1", 2.6) + dot(88, 48, 5, "#ffd257") + dot(100, 43, 5, "#ffd257") + dot(112, 48, 5, "#ffd257") +
      dot(100, 90, 21, "#2c74d1") + oval(91, 88, 8, 9, "#eaf4ff") + oval(109, 88, 8, 9, "#eaf4ff") + eyes([91, 109], 88, 5) + shape("M94 96 h12 l-6 9 Z", "#ffb02e") + cheeks(85, 115, 99, 5), "--a:5deg;--d:3.2s"),

  flamingo: () => shadow(34, 104) + line("M104 142 V184 M96 186 H114", "#e0637c", 5) + line("M116 142 L132 158 L112 166", "#e0637c", 5) +
    part("puff", 104, 146, shape("M134 112 C160 104 164 120 150 132 Z", "#f0718a") + oval(108, 124, 40, 26, "#f98fa6") + part("rock", 96, 116, shape("M90 112 C112 100 146 112 146 126 C130 142 102 140 90 112 Z", "#f0718a"), "--a:4deg;--d:2s")) +
    part("nod", 78, 124, line("M80 126 C48 116 56 86 76 78 C94 70 92 42 72 42", "#f98fa6", 14) + dot(68, 43, 17, "#f98fa6") + shape("M56 38 C40 38 34 52 40 64 C44 58 54 58 62 52 Z", "#fff0e6") + shape("M36.500 54 C36 58 37 61 40 64 C43 60 47 59 51 57.500 Z", INK) +
      eyes([68], 40, 4.6) + oval(74, 50, 5, 3, "rgba(225,60,90,.4)")),

  scorpion: () => shadow(58) + part("rock", 136, 150, [[142, 142, 16], [156, 124, 14.500], [162, 102, 13], [156, 80, 12], [142, 64, 11]].map(([x, y, r], i) => dot(x, y, r, i % 2 ? "#8d68b8" : "#7a55a6")).join("") + shape("M136 68 C116 66 108 50 114 36 C120 48 130 50 142 54 Z", "#f6a21c"), "--a:8deg;--d:2.6s") +
    mirror([0, 1, 2].map((i) => line(`M70 ${150 + i * 8} L${46 - i * 2} ${152 + i * 10} L${40 - i * 2} ${166 + i * 7}`, "#5f3f86", 6)).join("") + `<g transform="translate(6 26) scale(.86)">${bigClaw("#8d68b8", "#5f3f86")}</g>`) +
    part("puff", 100, 180, oval(100, 144, 42, 32, "#8d68b8") + oval(100, 134, 32, 17, "#a583cd") + eyes([84, 116], 138, 7.5) + smile(100, 151, 9) + cheeks(72, 128, 150, 8)),

  horse: () => shadow(62) + part("rock", 142, 126, shape("M138 122 C178 112 182 154 168 178 C162 160 154 146 136 142 Z", "#5b3420"), "--a:9deg;--d:2.4s") +
    mirror(`<rect x="66" y="146" width="16" height="40" rx="8" fill="#b46d3a"/><rect x="66" y="176" width="16" height="10" rx="4" fill="#5b3420"/>`) + part("puff", 100, 184, oval(102, 138, 46, 34, "#c57c45")) +
    part("nod", 100, 128, shape("M78 128 C76 104 80 84 84 70 L118 70 C122 86 126 106 124 128 Z", "#c57c45") + shape("M112 44 C140 52 142 92 134 124 C126 116 120 90 114 70 Z", "#5b3420") +
      mirror(part("rock", 84, 48, shape("M76 54 C70 36 74 26 80 20 C90 30 92 40 90 50 Z", "#c57c45") + shape("M79 48 C76 38 78 32 81 28 C86 36 87 42 86 48 Z", "#f2b7a0"), "--a:9deg;--d:1.900s")) +
      oval(100, 74, 29, 34, "#c57c45") + oval(100, 104, 24, 18, "#f4d9b8") + shape("M100 48 C108 60 106 80 100 88 C94 80 92 60 100 48 Z", "#fff6e6") + shape("M84 46 C92 26 114 28 116 44 C108 44 102 54 98 64 C96 54 92 48 84 46 Z", "#5b3420") +
      eyes([83, 117], 74, 6) + oval(91, 102, 2.6, 3.6, "#a86f4a") + oval(109, 102, 2.6, 3.6, "#a86f4a") + smile(100, 109, 7) + cheeks(76, 124, 88)),

  crocodile: () => shadow(84, 104) + part("rock", 158, 156, shape("M150 134 C182 134 194 150 196 172 C180 176 164 178 148 178 Z", "#5d9c50"), "--a:6deg;--d:2.6s") +
    `<rect x="82" y="164" width="22" height="22" rx="9" fill="#4d8743"/><rect x="138" y="164" width="22" height="22" rx="9" fill="#4d8743"/>` +
    part("puff", 120, 184, [92, 110, 128, 146].map((x) => shape(`M${x - 9} 134 L${x} 116 L${x + 9} 134 Z`, "#4d8743")).join("") + oval(122, 152, 58, 28, "#74b566") + oval(118, 165, 48, 14, "#d8eeb6")) +
    shape("M12 158 C10 176 26 180 44 180 L98 178 L98 150 L20 150 Z", "#66a659") + shape("M20 153 H90 V160 C64 164 36 164 20 158 Z", "#e2606a") +
    part("jaw", 96, 150, [24, 37, 50, 63, 76].map((x) => shape(`M${x} 149 l5 10 l5 -10 Z`, "#fff")).join("") + shape("M12 144 C8 126 24 124 38 128 C54 130 62 122 66 114 C80 104 104 112 106 132 L104 152 L20 152 C14 152 12 148 12 144 Z", "#74b566") + dot(24, 128, 6, "#74b566") + oval(22, 128, 2, 1.6, INK) +
      dot(82, 112, 14, "#74b566") + dot(81, 111, 10, "#fff") + eyes([80], 111, 6.4) + oval(70, 138, 7, 4.5, "rgba(240,110,120,.42)")),

  elephant: () => shadow(66) + part("rock", 150, 140, line("M148 140 C164 144 164 158 160 164", "#8399b3", 5) + dot(160, 167, 4.5, "#5e7490"), "--a:12deg;--d:2.2s") +
    mirror(`<rect x="62" y="146" width="25" height="40" rx="10" fill="#8fa6c0"/>` + dot(69, 183, 3.4, "#e6edf5") + dot(76, 184, 3.4, "#e6edf5")) +
    part("puff", 100, 184, oval(100, 142, 50, 39, "#a3b8cf") + oval(100, 154, 30, 24, "#c0d0e1")) +
    part("rock", 100, 118, mirror(part("rock", 72, 84, shape("M76 60 C44 40 16 56 18 90 C20 118 48 124 72 106 Z", "#8fa6c0") + shape("M70 68 C48 54 28 66 30 90 C32 108 50 112 68 100 Z", "#f0b9c0"), "--a:9deg;--d:2.6s")) +
      oval(100, 82, 41, 39, "#a3b8cf") + shape("M92 46 Q96 34 100 44 Q104 34 109 46 Z", "#8399b3") + eyes([82, 118], 78, 6.2) + cheeks(72, 128, 94, 8) +
      `<g class="spray">${[[34, 66], [24, 78], [46, 56], [20, 60], [36, 48], [12, 72]].map(([x, y], i) => `<path style="--i:${i}" d="M${x} ${y} c-5 7 -5 11 0 11 c5 0 5 -4 0 -11 Z" fill="#6cc7ec"/>`).join("")}</g>` +
      `<path class="trunk" d="M100 98 C100 126 96 146 76 150" fill="none" stroke="#94abc5" stroke-width="19" stroke-linecap="round"><animate class="trunk-up" attributeName="d" begin="indefinite" dur="2.2s" values="M100 98 C100 126 96 146 76 150;M100 98 C102 134 58 132 46 92;M100 98 C102 134 58 132 46 92;M100 98 C100 126 96 146 76 150" keyTimes="0;.28;.76;1" calcMode="spline" keySplines=".4 0 .2 1;0 0 1 1;.4 0 .2 1"/></path>`, "--a:3deg;--d:4.4s"),

  fish: () => shadow(90) + shape("M10 74 C24 62 38 62 52 72 C66 82 80 82 96 72 C112 62 126 62 142 72 C156 82 174 80 190 68 V160 C190 178 180 186 162 186 H38 C20 186 10 178 10 160 Z", "#4fb3d9") + shape("M10 96 C40 84 60 104 96 94 C132 84 156 104 190 92 V160 C190 178 180 186 162 186 H38 C20 186 10 178 10 160 Z", "#74c9e6") +
    part("bob", 100, 100, `<g transform="translate(76 98) scale(.92)">${swimmer("#ff9a3d", "#e8712a", "#fff")}</g>`, "--h:-9px;--d:2.4s") +
    part("bob", 100, 100, `<g transform="translate(126 150) scale(-.74 .74)">${swimmer("#35b9b0", "#1f8f91", "#ffe28a")}</g>`, "--h:8px;--d:2.9s") +
    [[34, 0], [26, 1], [168, 2], [176, 3]].map(([x, i]) => `<circle class="bubble" style="--i:${i}" cx="${x}" cy="118" r="${4 + (i % 3)}" fill="none" stroke="#fff" stroke-width="2"/>`).join(""),

  owl: () => line("M78 186 V178 M88 186 V178 M112 186 V178 M122 186 V178", "#e99a2b", 6) + part("puff", 100, 180, oval(100, 134, 46, 48, "#8e6fc0") + oval(100, 142, 31, 36, "#e8dbf7") + [[88, 128], [112, 128], [100, 140], [84, 150], [116, 150], [100, 160]].map(([x, y]) => line(`M${x - 7} ${y} q7 8 14 0`, "#b79ddd", 3)).join("")) +
    mirror(part("rock", 62, 110, shape("M60 104 C38 118 40 156 58 170 C68 152 70 124 60 104 Z", "#7455a6"), "--a:5deg;--d:2.8s")) +
    part("rock", 100, 116, mirror(shape("M60 58 C54 40 56 28 58 20 C74 28 84 36 90 46 Z", "#7455a6")) + oval(100, 80, 46, 39, "#8e6fc0") +
      `<g class="faceturn">${dot(81, 80, 21, "#fff6e6")}${dot(119, 80, 21, "#fff6e6")}${eyes([82, 118], 80, 10.5)}${shape("M93 88 h14 l-7 13 Z", "#f6a21c")}</g>`, "--a:3deg;--d:4s"),

  turtle: () => shadow(70, 108) + part("peek", 60, 150, line("M62 156 C48 156 44 146 40 142", "#a9d68c", 17) + dot(36, 132, 21, "#a9d68c") + eyes([28, 45], 129, 4.8) + smile(35, 138, 6) + cheeks(22, 50, 137, 4.5)) +
    `<rect x="62" y="160" width="24" height="26" rx="11" fill="#8cc06f"/><rect x="130" y="160" width="24" height="26" rx="11" fill="#8cc06f"/>` + shape("M160 164 C176 160 184 168 186 174 C176 176 166 176 158 174 Z", "#a9d68c") +
    part("puff", 108, 172, shape("M50 166 C46 92 170 92 166 166 Z", "#4f9a5b") + [[108, 128, 18], [78, 144, 13], [138, 144, 13]].map(([x, y, r]) => `<polygon points="${[0, 1, 2, 3, 4, 5].map((i) => `${(x + r * Math.cos(i * 1.0472)).toFixed(1)},${(y + r * Math.sin(i * 1.0472)).toFixed(1)}`).join(" ")}" fill="#7cc07f" stroke="#3d8049" stroke-width="3" stroke-linejoin="round"/>`).join("") + `<rect x="44" y="158" width="128" height="14" rx="7" fill="#ffd97a"/>`),

  butterfly: () => mirror(part("flutter", 96, 100, shape("M96 98 C70 40 22 44 26 82 C28 108 70 112 96 104 Z", "#f57fa5") + shape("M96 104 C66 106 44 124 54 146 C66 164 92 140 98 110 Z", "#ffb64d") + dot(52, 76, 10, "#ffe28a") + dot(68, 134, 7, "#fff1cf"))) +
    oval(100, 108, 7.5, 36, "#5b3a52") + dot(100, 70, 13, "#5b3a52") + line("M94 60 C88 46 80 44 76 46 M106 60 C112 46 120 44 124 46", "#5b3a52", 3) + dot(75, 47, 4, "#ffb64d") + dot(125, 47, 4, "#ffb64d") +
    `<g class="eyes-open">${dot(95, 69, 4.4, "#fff")}${dot(105, 69, 4.4, "#fff")}${dot(95, 70, 2.4, INK)}${dot(105, 70, 2.4, INK)}</g><g class="eyes-shut">${line("M91 69 q4 4 7 0 M102 69 q4 4 7 0", "#fff", 2)}</g>` + line("M96 76 q4 4 8 0", "#fff", 1.8),

  panda: () => shadow() + part("puff", 100, 184, oval(100, 146, 40, 40, "#fffdf6") + shape("M62 128 C78 116 122 116 138 128 C134 144 124 146 100 146 C76 146 66 144 62 128 Z", "#36313a")) +
    mirror(oval(72, 176, 19, 13, "#36313a") + oval(70, 177, 9, 6.5, "#f0a9b4")) + line("M70 132 C56 142 60 160 76 160", "#36313a", 15) +
    part("rock", 128, 130, line("M142 84 L122 160", "#6fae4a", 7) + line("M137 104 l5 2 M130 130 l5 2", "#4d8743", 3) + shape("M142 86 C152 70 164 70 170 74 C164 86 152 90 142 86 Z", "#8ccb5e") + shape("M140 84 C134 68 138 58 144 54 C152 64 150 76 140 84 Z", "#79bb4e") + line("M130 132 C146 142 144 154 126 146", "#36313a", 15), "--a:4deg;--d:1.1s") +
    part("rock", 100, 116, mirror(dot(62, 46, 16, "#36313a") + dot(62, 47, 7.5, "#5b5360")) + oval(100, 80, 46, 40, "#fffdf6") + mirror(oval(80, 80, 13, 15, "#36313a", 24)) +
      `<g class="eyes-open">${dot(82, 79, 7.5, "#fff")}${dot(118, 79, 7.5, "#fff")}${dot(83, 80, 5, INK)}${dot(117, 80, 5, INK)}${dot(85, 78, 1.8, "#fff")}${dot(119, 78, 1.8, "#fff")}</g><g class="eyes-shut">${line("M75 80 q7 6 14 0 M111 80 q7 6 14 0", "#fff", 2.6)}</g>` +
      `<g class="munch">${oval(100, 94, 6.5, 4.6, INK)}${smile(94, 101, 6)}${smile(106, 101, 6)}</g>` + cheeks(66, 134, 98, 8), "--a:5deg;--d:3.6s"),

  penguin: () => shadow(44) + mirror(oval(82, 182, 17, 7, "#ffa733")) + part("rock", 100, 184, mirror(part("rock", 62, 104, shape("M66 98 C44 112 36 140 46 154 C60 148 70 130 72 112 Z", "#2f4160"), "--a:16deg;--d:.9s")) +
      shape("M100 34 C144 34 150 84 150 122 C150 164 132 182 100 182 C68 182 50 164 50 122 C50 84 56 34 100 34 Z", "#3a4f74") + shape("M100 66 C112 50 138 58 136 86 C142 132 132 174 100 174 C68 174 58 132 64 86 C62 58 88 50 100 66 Z", "#fff") +
      eyes([83, 117], 84, 6.4) + shape("M90 92 Q100 86 110 92 L100 106 Z", "#ffa733") + cheeks(74, 126, 98, 8) + shape("M60 114 C84 126 116 126 140 114 L141 126 C116 138 84 138 59 126 Z", "#f0607a") + part("rock", 122, 128, shape("M114 128 L132 126 L136 154 L118 156 Z", "#f0607a"), "--a:7deg;--d:1.8s"), "--a:5deg;--d:1.8s"),

  bunny: () => shadow(46) + dot(138, 164, 13, "#fff") + part("puff", 100, 184, oval(100, 148, 33, 37, "#f7ece4") + oval(100, 154, 20, 26, "#fff")) + mirror(oval(78, 178, 19, 9.5, "#f7ece4") + part("rock", 84, 138, line("M82 138 C80 150 86 156 92 156", "#eadbd0", 12), "--a:4deg;--d:.8s")) +
    shape("M92 158 L108 158 L100 184 Z", "#ff9440") + line("M100 158 C92 146 88 148 86 144 M100 158 V142 M100 158 C108 146 112 148 114 144", "#6fae4a", 4) +
    part("rock", 100, 114, part("rock", 84, 58, oval(79, 30, 12, 34, "#f7ece4", -8) + oval(79, 32, 6, 25, "#f8b7c2", -8), "--a:6deg;--d:1.7s") + part("rock", 116, 58, shape("M106 54 C104 24 112 4 122 4 C134 6 134 22 130 30 C150 26 152 42 140 46 C132 50 126 48 126 56 Z", "#f7ece4") + shape("M114 46 C112 26 116 14 122 13 C127 16 124 28 122 46 Z", "#f8b7c2"), "--a:7deg;--d:2.2s") +
      oval(100, 84, 39, 34, "#fbf3ec") + eyes([83, 117], 82, 6.6) + oval(100, 93, 4.5, 3.2, "#f0607a") + `<g class="munch">${smile(95, 98, 5)}${smile(105, 98, 5)}<rect x="95" y="101" width="10" height="7" rx="2" fill="#fff" stroke="#e2d2c6"/></g>` + cheeks(72, 128, 95, 8), "--a:4deg;--d:3s"),

  koala: () => shadow(48) + `<rect x="128" y="10" width="22" height="176" rx="9" fill="#a9764b"/>` + line("M136 40 v24 M142 90 v30 M135 138 v22", "#8c5e39", 3) + shape("M148 34 C160 14 180 16 188 24 C178 42 160 44 148 34 Z", "#7dbb6a") + shape("M148 60 C164 48 182 56 186 66 C172 76 156 74 148 60 Z", "#94cc7e") +
    part("puff", 100, 184, oval(98, 144, 36, 38, "#9aa7b8") + oval(92, 148, 22, 26, "#dfe6ee")) + oval(80, 178, 18, 10, "#8593a6") + oval(122, 172, 20, 11, "#8593a6") + line("M118 124 C134 120 144 122 148 130", "#8593a6", 14) + line("M70 130 C62 144 68 156 80 158", "#8593a6", 13) +
    part("rock", 96, 114, [44, 148].map((x, i) => part("rock", x + (i ? -14 : 14), 64, dot(x, 58, 23, "#9aa7b8") + dot(x, 60, 13, "#f3c3cb"), "--a:6deg;--d:2.4s")).join("") + oval(96, 80, 42, 37, "#a9b5c5") + eyes([76, 116], 76, 6.2) + oval(96, 87, 9, 13, "#3d3a45") + oval(93, 80, 2.6, 3.4, "#7a7685") + smile(96, 104, 8) + cheeks(68, 124, 92, 8), "--a:5deg;--d:4.4s"),

  tiger: () => shadow() + part("rock", 134, 166, line("M132 168 C168 172 170 138 158 118", "#f39a3c", 11) + line("M164 150 l-9 -4 M165 136 l-10 -1 M158 118 l-2 -4", "#4a3128", 6), "--a:9deg;--d:2.2s") +
    part("puff", 100, 184, oval(100, 146, 38, 39, "#f39a3c") + oval(100, 152, 22, 28, "#fff3df") + mirror(line("M63 138 l12 3 M62 152 l12 1 M66 165 l10 -2", "#4a3128", 5))) + mirror(oval(78, 178, 19, 9.5, "#f39a3c") + line("M72 180 v5 M79 181 v5", "#c46f1e", 2)) +
    part("rock", 100, 116, mirror(dot(65, 48, 15, "#f39a3c") + dot(65, 49, 7.5, "#ffd9c0")) + oval(100, 80, 44, 39, "#f39a3c") + mirror(oval(85, 97, 17, 13, "#fff3df") + oval(80, 64, 9, 6, "#fff3df") + line("M58 74 l13 3 M57 87 l12 1", "#4a3128", 5)) + line("M100 42 V56 M88 44 l3 10 M112 44 l-3 10", "#4a3128", 5) +
      eyes([83, 117], 78, 6.4) + shape("M93 88 h14 q-2 8 -7 9 q-5 -1 -7 -9 Z", "#e2606a") + smile(94, 100, 6) + smile(106, 100, 6) + cheeks(70, 130, 97, 7), "--a:5deg;--d:3.3s"),

  zebra: () => shadow(58) + part("rock", 142, 132, line("M140 130 C160 132 164 148 162 158", "#fff", 6) + oval(162, 164, 5.5, 11, "#3b3642"), "--a:14deg;--d:1.8s") + mirror(`<rect x="66" y="146" width="16" height="40" rx="8" fill="#fff"/><rect x="66" y="156" width="16" height="6" fill="#3b3642"/><rect x="66" y="176" width="16" height="10" rx="4" fill="#3b3642"/>`) +
    part("puff", 100, 184, oval(100, 138, 46, 34, "#fff") + mirror(shape("M56 128 C68 130 74 136 78 146 C68 142 60 140 54 140 Z M70 112 C80 118 86 126 88 138 C80 130 72 124 62 122 Z M60 154 C70 152 76 156 82 164 C74 164 68 162 63 161 Z", "#3b3642"))) +
    part("nod", 100, 126, shape("M80 128 C78 104 82 84 86 70 L114 70 C118 84 122 104 120 128 Z", "#fff") + line("M80 116 q20 8 40 0 M82 102 q18 7 36 0", "#3b3642", 6) + shape("M90 34 C94 10 106 10 110 34 L106 56 H94 Z", "#3b3642") + mirror(part("rock", 82, 50, shape("M76 56 C68 38 72 24 78 18 C90 28 92 42 90 52 Z", "#fff") + shape("M79 50 C75 38 77 30 80 26 C86 36 87 44 86 50 Z", "#f2b7c0"), "--a:9deg;--d:1.7s")) +
      oval(100, 74, 29, 33, "#fff") + mirror(line("M73 64 l12 4 M71 78 l9 2 M84 46 l6 9", "#3b3642", 5)) + line("M100 42 V58", "#3b3642", 5) + oval(100, 104, 24, 17, "#5d5666") + eyes([84, 116], 74, 6) + oval(91, 101, 2.8, 3.6, "#2c2832") + oval(109, 101, 2.8, 3.6, "#2c2832") + smile(100, 108, 7, "#fff") + cheeks(76, 124, 88)),

  fox: () => shadow() + part("rock", 134, 172, shape("M126 176 C172 186 196 150 176 104 C172 128 150 126 140 146 C134 156 130 166 126 176 Z", "#ee7f3b") + shape("M186 138 C188 124 184 112 176 104 C174 118 164 122 156 126 C166 134 178 136 186 138 Z", "#fff6ea"), "--a:8deg;--d:2.1s") +
    part("puff", 100, 184, oval(98, 148, 33, 37, "#ee7f3b") + shape("M78 126 Q98 116 118 126 Q120 158 98 172 Q76 158 78 126 Z", "#fff6ea")) + mirror(oval(80, 179, 16, 8.5, "#5b3a33")) +
    part("rock", 98, 114, [0, 1].map((i) => `<g transform="${i ? "translate(196 0) scale(-1 1)" : ""}">${part("rock", 70, 54, shape("M54 66 C48 40 52 22 58 14 C76 24 86 36 90 50 Z", "#ee7f3b") + shape("M61 54 C58 40 59 32 62 27 C72 34 76 42 78 48 Z", "#5b3a33"), "--a:5deg;--d:1.9s")}</g>`).join("") +
      shape("M52 74 C54 48 142 48 144 74 C142 96 116 114 98 114 C80 114 54 96 52 74 Z", "#ee7f3b") + shape("M52 76 C68 74 84 82 98 98 C112 82 128 74 144 76 C140 98 116 114 98 114 C80 114 56 98 52 76 Z", "#fff6ea") + eyes([78, 118], 76, 6.2) + oval(98, 98, 6.5, 5, INK) + smile(98, 104, 5) + cheeks(66, 130, 90, 7), "--a:6deg;--d:3.1s"),

  hippo: () => shadow(66) + part("rock", 148, 146, line("M146 146 q14 -2 12 -14", "#8c7fb0", 6), "--a:18deg;--d:.8s") + mirror(`<rect x="58" y="150" width="27" height="36" rx="11" fill="#8c7fb0"/>` + dot(65, 183, 3.4, "#efeaf8") + dot(74, 184, 3.4, "#efeaf8")) + part("puff", 100, 184, oval(100, 140, 55, 40, "#a497c8") + oval(100, 152, 34, 25, "#c5bbe0")) +
    part("rock", 100, 118, mirror(part("rock", 72, 48, dot(68, 42, 11, "#a497c8") + dot(68, 43, 5.5, "#f2b7c6"), "--a:14deg;--d:1.300s")) + oval(100, 70, 39, 33, "#a497c8") + shape("M56 104 C56 126 78 130 100 130 C122 130 144 126 144 104 Z", "#d5657c") + part("yawn", 100, 104, `<rect x="76" y="104" width="10" height="12" rx="3" fill="#fff"/><rect x="114" y="104" width="10" height="12" rx="3" fill="#fff"/>` + oval(100, 97, 48, 23, "#b9add8")) + oval(82, 88, 4, 5, "#7c6fa3") + oval(118, 88, 4, 5, "#7c6fa3") + eyes([82, 118], 62, 6.4) + cheeks(64, 136, 100, 8), "--a:3deg;--d:4s"),

  parrot: () => line("M30 176 H170", "#a9764b", 11) + shape("M150 172 C158 156 176 156 182 162 C176 176 162 180 150 172 Z", "#7dbb6a") + part("rock", 106, 150, shape("M94 146 L86 198 Q98 206 106 198 L112 148 Z", "#2c8fd1") + shape("M104 146 L106 196 Q118 200 122 190 L118 146 Z", "#ffcf3f"), "--a:4deg;--d:1.6s") +
    part("puff", 100, 172, shape("M62 96 C62 50 138 50 138 96 C140 140 126 172 100 172 C74 172 60 140 62 96 Z", "#ea4f4a") + oval(100, 142, 22, 26, "#ff8a6b")) + mirror(part("rock", 68, 106, shape("M68 98 C44 112 44 146 62 164 C76 148 80 122 68 98 Z", "#2c8fd1") + shape("M66 104 C52 114 50 132 54 142 C68 134 74 120 66 104 Z", "#ffcf3f"), "--a:10deg;--d:.7s")) +
    part("rock", 100, 110, shape("M88 70 C80 44 90 32 96 30 C99 40 105 36 112 34 C114 48 112 60 110 70 Z", "#ffcf3f") + mirror(oval(82, 82, 14, 16, "#fff")) + eyes([83, 117], 82, 6) + shape("M88 90 C90 80 110 80 112 90 C112 104 104 112 100 112 C96 112 88 104 88 90 Z", "#ffb02e") + line("M89 97 Q100 102 111 97", "#c97a12", 2.4) + cheeks(72, 128, 100, 7), "--a:8deg;--d:2.4s") + line("M88 170 v8 M94 170 v8 M106 170 v8 M112 170 v8", "#5d5666", 5),

  bee: () => part("bob", 100, 100, mirror(part("flutter", 88, 76, oval(58, 56, 34, 21, "rgba(214,240,252,.92)", 32) + oval(58, 82, 24, 14, "rgba(190,228,246,.92)", -6), "")) + shape("M92 156 L108 156 L100 174 Z", "#4a3128") + oval(100, 112, 45, 47, "#ffc933") + shape("M57 98 Q100 116 143 98 L145 114 Q100 132 55 114 Z M60 130 Q100 148 140 130 Q134 143 126 149 Q100 158 74 149 Q66 143 60 130 Z", "#4a3128") + line("M86 66 C84 50 76 44 70 44 M114 66 C116 50 124 44 130 44", "#4a3128", 4) + dot(69, 43, 5.5, "#4a3128") + dot(131, 43, 5.5, "#4a3128") + eyes([84, 116], 86, 6.4) + smile(100, 93, 7) + cheeks(72, 128, 96, 7), "--h:-10px;--d:1.8s"),
};

// Taller characters bring their own stage.
const TALL = {
  giraffe: { box: "0 0 200 340", art: () => {
    const spots = (list) => list.map(([x, y, r]) => shape(`M${x - r} ${y} Q${x - r * 0.8} ${y - r} ${x} ${y - r * 0.9} Q${x + r} ${y - r * 0.7} ${x + r * 0.9} ${y + r * 0.2} Q${x + r * 0.6} ${y + r} ${x - r * 0.2} ${y + r * 0.8} Q${x - r} ${y + r * 0.7} ${x - r} ${y} Z`, "#cf7c36")).join("");
    return shadow(66, 100, 328) + part("rock", 58, 226, line("M58 224 C38 236 40 258 42 268", "#f0bf55", 6) + oval(42, 274, 5, 10, "#7a4a28"), "--a:12deg;--d:2.6s") +
      [64, 84, 116, 136].map((x, i) => `<rect x="${x - 8}" y="238" width="16" height="88" rx="8" fill="${i % 2 ? "#f9d272" : "#eebc53"}"/><rect x="${x - 8}" y="315" width="16" height="12" rx="4" fill="#7a4a28"/>`).join("") +
      part("puff", 100, 270, oval(100, 232, 52, 33, "#f9d272") + spots([[74, 222, 11], [98, 238, 12], [74, 246, 7], [122, 246, 9]])) +
      part("graze", 128, 230, shape("M100 232 C110 180 112 130 112 84 L144 84 C146 134 150 184 152 236 Z", "#f9d272") + line("M145 84 C147 130 150 166 152 200", "#b5652b", 8) + spots([[128, 118, 9], [122, 148, 9], [134, 172, 10], [120, 196, 10], [136, 214, 8]]) +
        part("rock", 126, 88, line("M116 40 V22 M136 40 V22", "#eebc53", 6) + dot(116, 19, 6.5, "#7a4a28") + dot(136, 19, 6.5, "#7a4a28") + part("rock", 96, 48, oval(86, 46, 16, 7.5, "#eebc53", 16), "--a:12deg;--d:1.8s") + part("rock", 156, 48, oval(166, 46, 16, 7.5, "#eebc53", -16), "--a:12deg;--d:1.8s") +
          oval(126, 62, 33, 30, "#f9d272") + spots([[142, 42, 6]]) + `<g class="munch">${oval(122, 82, 27, 18, "#fff0cf")}${oval(113, 77, 2.4, 3, "#a86f3a")}${oval(131, 77, 2.4, 3, "#a86f3a")}${smile(122, 86, 9)}</g>` + eyes([110, 140], 57, 5.8) + cheeks(100, 148, 72), "--a:4deg;--d:3.6s"));
  } },
  monkeyswing: { box: "0 0 200 300", art: () => part("swing", 100, 0,
    line("M116 4 C120 60 118 110 112 170", "#8a5a3c", 13) + dot(116, 8, 10, "#f0cfa8") +
    `<g transform="translate(0 92)">${part("rock", 128, 160, line("M126 160 C160 170 170 136 150 128", "#754a30", 9), "--a:14deg;--d:1.6s")}${oval(100, 142, 31, 34, "#8a5a3c")}${oval(100, 146, 20, 24, "#f0cfa8")}` +
    part("rock", 78, 128, line("M78 128 C54 132 44 116 44 100", "#8a5a3c", 12) + dot(44, 97, 8.5, "#f0cfa8"), "--a:16deg;--d:1.5s") +
    part("rock", 84, 168, line("M84 168 L74 190", "#8a5a3c", 13) + oval(70, 194, 13, 7.5, "#f0cfa8"), "--a:12deg;--d:1.7s") + part("rock", 116, 168, line("M116 168 L126 190", "#8a5a3c", 13) + oval(130, 194, 13, 7.5, "#f0cfa8"), "--a:-12deg;--d:1.7s") + monkeyHead() + `</g>`) },
};

const SOUNDS = {
  ram: "Baa!", bull: "Moo!", monkey: "Ooh ooh!", monkeyswing: "Wheee!", crab: "Snip snap!", lion: "Rawr!", peacock: "Ta-da!", flamingo: "Honk!",
  scorpion: "Boo!", horse: "Neigh!", crocodile: "Chomp!", elephant: "Pawooo!", fish: "Blub blub!", owl: "Hoo hoo!", turtle: "Peekaboo!", butterfly: "Flutter!", giraffe: "Munch!",
  panda: "Nom nom!", penguin: "Brrr!", bunny: "Boing!", koala: "Cuddle?", tiger: "Grrr!", zebra: "Yee-haw!", fox: "Yip yip!", hippo: "Splosh!", parrot: "Hello! Hello!", bee: "Bzzz!",
};

function characterSVG(key) {
  const tall = TALL[key];
  const art = tall ? tall.art() : ART[key]();
  return `<svg class="zoo-svg z-${key}" viewBox="${tall ? tall.box : "0 0 200 200"}" aria-hidden="true" focusable="false">${art}</svg>`;
}
