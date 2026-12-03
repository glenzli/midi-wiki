import { chartSvg, panelShadow, staticImage } from "./bv-figure-style.js";

const DEFAULT_VISIBILITY = 0.6;
const ENTANGLEMENT_THRESHOLD = 1 / 3;
const CHSH_THRESHOLD = 1 / Math.SQRT2;
const QUANTUM_BOUND = 2 * Math.SQRT2;
const MODEL = "ρ(v) = v|Φ⁺⟩⟨Φ⁺| + (1−v)I/4";
const TITLE = "同一噪声模型下的两道门槛";

export function bellReadings(visibility) {
  const chsh = QUANTUM_BOUND * visibility;
  return {
    visibility,
    chsh,
    winProbability: (4 + chsh) / 8,
    partialTransposeMinEigenvalue: (1 - 3 * visibility) / 4,
    entangled: visibility > ENTANGLEMENT_THRESHOLD,
    violatesCHSH: visibility > CHSH_THRESHOLD,
  };
}

function bellPlot(visibility) {
  const left = 50;
  const right = 397;
  const top = 19;
  const bottom = 166;
  const x = (v) => left + (right - left) * v;
  const y = (s) => bottom - (bottom - top) * s / QUANTUM_BOUND;
  const chartHeight = bottom - top;
  const entanglementX = x(ENTANGLEMENT_THRESHOLD);
  const chshX = x(CHSH_THRESHOLD);
  const ticks = [[0, "0"], [ENTANGLEMENT_THRESHOLD, "1/3"], [CHSH_THRESHOLD, "1/√2"], [1, "1"]];
  const yTicks = [[0, "0"], [1, "1"], [2, "2"], [QUANTUM_BOUND, "2√2"]];
  const point = bellReadings(visibility);

  return `
    <rect class="band-a" x="${left}" y="${top}" width="${entanglementX - left}" height="${chartHeight}"/>
    <rect class="band-b" x="${entanglementX}" y="${top}" width="${chshX - entanglementX}" height="${chartHeight}"/>
    <rect class="band-c" x="${chshX}" y="${top}" width="${right - chshX}" height="${chartHeight}"/>
    ${yTicks.map(([value, label]) => `
      <line x1="${left}" y1="${y(value)}" x2="${right}" y2="${y(value)}" class="grid"/>
      <text x="${left - 7}" y="${y(value) + 4.5}" text-anchor="end" class="ticks">${label}</text>
    `).join("")}
    <line x1="${left}" y1="${y(2)}" x2="${right}" y2="${y(2)}" class="limit"/>
    <path class="axis" d="M ${left} ${top} V ${bottom} H ${right}"/>
    ${ticks.map(([value, label]) => `
      <path class="axis" d="M ${x(value)} ${bottom} v 4"/>
      <text x="${x(value)}" y="${bottom + 19}" text-anchor="middle" class="ticks">${label}</text>
    `).join("")}
    <line x1="${left}" y1="${bottom}" x2="${right}" y2="${top}" class="series"/>
    <path class="cursor" d="M ${x(visibility)} ${bottom} V ${y(point.chsh)}"/>
    <circle cx="${x(visibility)}" cy="${y(point.chsh)}" r="5" class="selected"/>
    <text x="${left}" y="${top - 6}" font-weight="600">S</text>
    <text x="${(left + right) / 2}" y="209" text-anchor="middle" class="ticks">可见度 v</text>
  `;
}

function classification({ entangled, violatesCHSH }) {
  if (violatesCHSH) return "已纠缠，当前设置违反 CHSH。";
  if (entangled) return "已纠缠，当前设置给出的 S ≤ 2。";
  return "在该噪声模型下为可分态。";
}

function selectVisibility(props, session) {
  const saved = session?.load();
  const value = saved?.version === 1 ? saved.visibility : props.initialVisibility;
  if (!Number.isFinite(value) || value < 0 || value > 1) return DEFAULT_VISIBILITY;
  return Math.round(value * 1000) / 1000;
}

export function mount({ element, props = {}, signal, session }) {
  let visibility = selectVisibility(props, session);
  const { shadow, cleanup } = panelShadow(element, `
    <section class="panel" aria-labelledby="bell-title">
      <h3 id="bell-title">${TITLE}</h3>
      <p class="model">${MODEL}</p>
      <figure>
        <div id="bell-chart"></div>
        <figcaption class="legend"><span><i></i>固定四组测量的 S</span><span><i class="dashed"></i>局域上界 2</span></figcaption>
      </figure>
      <label for="bell-v">
        <span>可见度 v <b id="bell-value"></b></span>
        <input id="bell-v" type="range" min="0" max="1" step="0.001">
      </label>
      <dl class="measurements">
        <div><dt>CHSH 值 S</dt><dd id="bell-s"></dd></div>
        <div><dt>均匀设定下的游戏胜率</dt><dd id="bell-win"></dd></div>
        <div><dt>部分转置最小特征值</dt><dd id="bell-eigenvalue"></dd></div>
      </dl>
      <p id="bell-conclusion" class="conclusion"></p>
      <p class="note">可分边界 v = 1/3。用本章的固定测量设置超过局域上界，需要 v &gt; 1/√2。</p>
    </section>`);
  const input = shadow.querySelector("#bell-v");
  const chart = shadow.querySelector("#bell-chart");
  const value = shadow.querySelector("#bell-value");
  const chshResult = shadow.querySelector("#bell-s");
  const win = shadow.querySelector("#bell-win");
  const eigenvalue = shadow.querySelector("#bell-eigenvalue");
  const conclusion = shadow.querySelector("#bell-conclusion");
  input.value = String(visibility);

  function render() {
    const current = bellReadings(visibility);
    value.textContent = visibility.toFixed(3);
    chshResult.textContent = current.chsh.toFixed(4);
    win.textContent = `${(100 * current.winProbability).toFixed(2)}%`;
    eigenvalue.textContent = current.partialTransposeMinEigenvalue.toFixed(4);
    conclusion.textContent = classification(current);
    input.setAttribute("aria-valuetext", `${visibility.toFixed(3)}。${classification(current)}`);
    chart.innerHTML = chartSvg(bellPlot(visibility), `CHSH 值随可见度增长。当前 v = ${visibility.toFixed(3)}，S = ${current.chsh.toFixed(4)}，局域上界为 2。`);
  }

  input.addEventListener("input", () => {
    visibility = input.valueAsNumber;
    render();
    session?.save({ version: 1, visibility });
  }, { signal });
  session?.describe(() => ({
    title: TITLE,
    conditions: "各测量设定独立、均匀。两端测量方向固定为本章的 CHSH 构造。模型为 Bell 态与均匀随机噪声的混合。",
    units: "可见度、CHSH 值、概率和特征值均无量纲",
    readings: bellReadings(visibility),
  }));
  render();
  return cleanup;
}

export function bellFallback() {
  const v = DEFAULT_VISIBILITY;
  const result = bellReadings(v);
  return staticImage({
    title: TITLE,
    model: MODEL,
    description: "紫色实线 S = 2√2 v，绿色虚线 S = 2。横轴标出可分边界 1/3 和固定测量的 CHSH 边界 1/√2。",
    chart: bellPlot(v),
    lines: [
      `标记点 v = ${v.toFixed(2)}，S = ${result.chsh.toFixed(4)}，胜率 ${(100 * result.winProbability).toFixed(2)}%。`,
      `部分转置最小特征值 ${result.partialTransposeMinEigenvalue.toFixed(4)}。${classification(result)}`,
      "实线为固定设置下的 S，虚线为局域上界 2。",
    ],
  });
}
