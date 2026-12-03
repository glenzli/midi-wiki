import { grid, ink, panel, savedState, svg, teal, violet } from "./math-lab.js";

const sizes = [4, 16, 64, 256];
const defaults = { size: 16, marked: 1, steps: 3 };

export function groverModel(size, marked, steps) {
  const theta = Math.asin(Math.sqrt(marked / size));
  const angle = (2 * steps + 1) * theta;
  const firstPeak = Math.max(0, Math.round(Math.PI / (4 * theta) - 0.5));
  const lastStep = Math.max(8, Math.ceil(Math.PI / (2 * theta)));
  return { theta, angle, probability: Math.sin(angle) ** 2, firstPeak, lastStep };
}

export function groverFigure({ size, marked, steps } = defaults) {
  const { lastStep, probability } = groverModel(size, marked, steps);
  const left = 63;
  const right = 468;
  const top = 51;
  const bottom = 234;
  const x = (k) => left + (right - left) * k / lastStep;
  const y = (p) => bottom - (bottom - top) * p;
  const points = Array.from({ length: lastStep + 1 }, (_, k) => ({
    x: x(k),
    y: y(groverModel(size, marked, k).probability),
  }));
  const horizontal = [0, 0.5, 1].map((p) => `
    <line x1="${left}" y1="${y(p)}" x2="${right}" y2="${y(p)}" stroke="${grid}"/>
    <text x="51" y="${y(p) + 6}" text-anchor="end">${p}</text>`).join("");
  const stepInterval = Math.ceil(lastStep / 5);
  const ticks = Array.from({ length: lastStep + 1 }, (_, k) => k)
    .filter((k) => k === lastStep || (k % stepInterval === 0 && lastStep - k >= stepInterval / 2));
  const labels = ticks.map((k) => `
    <line x1="${x(k)}" x2="${x(k)}" y1="${bottom}" y2="${bottom + 5}" stroke="${ink}"/>
    <text x="${x(k)}" y="${bottom + 24}" text-anchor="middle">${k}</text>`).join("");
  const markers = points.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="3" fill="${teal}"/>`).join("");
  const selected = points[steps];
  const pLabel = (100 * probability).toFixed(2);
  return svg(500, 290, `${size} 个候选中有 ${marked} 个标记项。迭代 ${steps} 次后的成功率为 ${pLabel}%。`, `
    <text x="22" y="30" font-weight="650">成功概率</text>
    <text x="468" y="30" text-anchor="end">k = ${steps}，${pLabel}%</text>
    ${horizontal}
    <path d="M ${left} ${top} V ${bottom} H ${right}" fill="none" stroke="${ink}" stroke-width="1.5"/>
    ${labels}
    <polyline points="${points.map((point) => `${point.x},${point.y}`).join(" ")}" fill="none" stroke="${teal}" stroke-width="2" opacity=".73"/>
    ${markers}
    <line x1="${selected.x}" x2="${selected.x}" y1="${selected.y}" y2="${bottom}" stroke="${violet}" stroke-width="2" stroke-dasharray="5 4"/>
    <circle cx="${selected.x}" cy="${selected.y}" r="7" fill="${violet}" stroke="white" stroke-width="2"/>
    <text x="270" y="281" text-anchor="middle">Grover 迭代次数 k</text>
  `);
}

export function mount({ element, signal, session }) {
  const isValid = ({ size, marked, steps }) => sizes.includes(size) &&
    Number.isInteger(marked) && marked >= 1 && marked < size &&
    Number.isInteger(steps) && steps >= 0 && steps <= groverModel(size, marked, 0).lastStep;
  let { size, marked, steps } = savedState(session, defaults, isValid);
  const lab = panel(element, `
    <div class="fields">
      <label class="control" for="size">候选数 N
        <select id="size">${sizes.map((value) => `<option value="${value}">${value}</option>`).join("")}</select>
      </label>
      <label class="control" for="marked">标记数 M
        <input id="marked" type="number" min="1" step="1">
      </label>
    </div>
    <label class="control" for="steps">
      <span>迭代次数 k <output for="steps"></output></span>
      <input id="steps" type="range" min="0" step="1">
    </label>
    <div class="actions"><button id="peak" type="button"></button></div>`);
  const sizeSelect = lab.query("#size");
  const markedInput = lab.query("#marked");
  const stepSlider = lab.query("#steps");
  const peakButton = lab.query("#peak");
  const snapshot = () => ({
    title: "Grover 振幅放大",
    model: "理想 Grover 迭代，所有候选在初态中振幅相同，且 1 ≤ M < N",
    parameters: { candidates: size, marked, iterations: steps },
    readings: groverModel(size, marked, steps),
  });
  const render = () => {
    const model = groverModel(size, marked, steps);
    sizeSelect.value = String(size);
    markedInput.max = String(size - 1);
    markedInput.value = String(marked);
    stepSlider.max = String(model.lastStep);
    stepSlider.value = String(steps);
    stepSlider.setAttribute("aria-valuetext", `${steps} 次`);
    lab.query("output").textContent = String(steps);
    peakButton.textContent = `到首个峰值附近（k = ${model.firstPeak}）`;
    lab.chart.innerHTML = groverFigure({ size, marked, steps });
    lab.readout.textContent = `初始夹角 θ = ${model.theta.toFixed(3)} rad，每步增加 2θ。当前成功概率 sin²((2k + 1)θ) = ${(model.probability * 100).toFixed(2)}%。`;
  };
  const update = () => {
    steps = Math.min(steps, groverModel(size, marked, 0).lastStep);
    render();
    session?.save({ version: 1, size, marked, steps });
  };
  sizeSelect.addEventListener("change", () => {
    size = Number(sizeSelect.value);
    marked = Math.min(marked, size - 1);
    update();
  }, { signal });
  markedInput.addEventListener("change", () => {
    const chosen = markedInput.valueAsNumber;
    if (Number.isFinite(chosen)) marked = Math.max(1, Math.min(size - 1, Math.round(chosen)));
    update();
  }, { signal });
  stepSlider.addEventListener("input", () => {
    steps = Number(stepSlider.value);
    update();
  }, { signal });
  peakButton.addEventListener("click", () => {
    steps = groverModel(size, marked, 0).firstPeak;
    update();
  }, { signal });
  session?.describe(snapshot);
  render();
  return lab.cleanup;
}
