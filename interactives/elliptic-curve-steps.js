import { grid, ink, panel, savedState, svg, teal, violet } from "./math-lab.js";

const prime = 17;
const order = 19;
const generator = [5, 1];
const initialStep = 3;
const mod = (value) => ((value % prime) + prime) % prime;

function inverse(value) {
  for (let candidate = 1; candidate < prime; candidate += 1) {
    if (mod(value * candidate) === 1) return candidate;
  }
  throw new Error("模 17 下零没有乘法逆元");
}

export function addToGenerator(left) {
  if (left === null) return { point: generator, kind: "identity" };
  const [x1, y1] = left;
  const [x2, y2] = generator;
  if (x1 === x2 && mod(y1 + y2) === 0) return { point: null, kind: "opposites" };
  const double = x1 === x2;
  const numerator = mod(double ? 3 * x1 * x1 + 2 : y2 - y1);
  const denominator = mod(double ? 2 * y1 : x2 - x1);
  const reciprocal = inverse(denominator);
  const slope = mod(numerator * reciprocal);
  const x3 = mod(slope * slope - x1 - x2);
  const y3 = mod(slope * (x1 - x3) - y1);
  return { point: [x3, y3], kind: double ? "tangent" : "chord", numerator, denominator, reciprocal, slope };
}

export const walk = [{ point: null }];
for (let step = 1; step <= order; step += 1) {
  walk.push(addToGenerator(walk[step - 1].point));
}

const affinePoints = [];
for (let x = 0; x < prime; x += 1) {
  for (let y = 0; y < prime; y += 1) {
    if (mod(y * y - (x * x * x + 2 * x + 2)) === 0) affinePoints.push([x, y]);
  }
}

const pointLabel = (point) => point === null ? "𝒪" : `(${point[0]}, ${point[1]})`;

export function curveFigure(step = initialStep) {
  const p = walk[step].point;
  const previous = step === 0 ? null : walk[step - 1].point;
  const x = (value) => 62 + value * 16;
  const y = (value) => 320 - value * 16;
  const lines = [0, 4, 8, 12, 16].map((value) => `
    <path d="M ${x(value)} ${y(16)} V ${y(0)} M ${x(0)} ${y(value)} H ${x(16)}" stroke="${grid}"/>
    <text x="${x(value)}" y="345" text-anchor="middle">${value}</text>
    <text x="48" y="${y(value) + 6}" text-anchor="end">${value}</text>`).join("");
  const mark = (point, color, radius, stroke) => point === null ? "" :
    `<circle cx="${x(point[0])}" cy="${y(point[1])}" r="${radius}" fill="${color}" stroke="${stroke}" stroke-width="2.5"/>`;
  const points = affinePoints.map(([a,b]) => `<circle cx="${x(a)}" cy="${y(b)}" r="4.3" fill="#617889"/>`).join("");
  const [gx, gy] = generator.map((value, index) => index === 0 ? x(value) : y(value));
  const diamond = `M ${gx} ${gy - 10} l 10 10 -10 10 -10 -10 Z`;
  const lastDescriptor = step === 0 ? "从零倍点开始" : `(${step - 1})G = ${pointLabel(previous)}`;
  return svg(495, 364, `模 17 的椭圆曲线有十八个仿射点。第 ${step} 步，${step}G = ${pointLabel(p)}。`, `
    <text x="21" y="32" font-weight="650">y² ≡ x³ + 2x + 2（mod 17）</text>
    ${lines}
    <rect x="${x(0)}" y="${y(16)}" width="256" height="256" fill="none" stroke="${ink}" stroke-width="1.3"/>
    <text x="28" y="69" font-style="italic">y</text>
    <text x="332" y="344" font-style="italic">x</text>
    ${points}
    <path d="${diamond}" fill="#f4f8fa" stroke="${teal}" stroke-width="2.5"/>
    ${mark(previous, "none", 12, teal)}
    ${mark(p, violet, 7.5, "white")}
    <text x="342" y="96" font-weight="650" fill="${violet}">${step}G = ${pointLabel(p)}</text>
    <text x="342" y="127" font-size="16">${lastDescriptor}</text>
    <path d="M 352 164 l 7 7 -7 7 -7 -7 Z" fill="none" stroke="${teal}" stroke-width="2"/>
    <text x="369" y="177" font-size="16">生成元 G</text>
    <circle cx="352" cy="202" r="8" fill="none" stroke="${teal}" stroke-width="2"/>
    <text x="369" y="208" font-size="16">上一步</text>
    <circle cx="352" cy="234" r="6" fill="${violet}"/>
    <text x="369" y="240" font-size="16">当前点</text>
    <text x="342" y="293" font-size="16">𝒪 为无穷远点</text>
  `);
}

function derivation(step) {
  const { point, kind, denominator, reciprocal, numerator, slope } = walk[step];
  if (step === 0) return "0G = 𝒪。无穷远点是群运算的单位元。";
  if (kind === "identity") return "𝒪 + G = G。第一个仿射点是 G = (5, 1)。";
  const [x1, y1] = walk[step - 1].point;
  if (kind === "opposites") return `(${x1}, ${y1}) = −G，与 G 相加得 𝒪。`;
  const [x3, y3] = point;
  const method = kind === "tangent" ? "切线" : "割线";
  return `${method}斜率 λ ≡ ${numerator} × ${reciprocal} ≡ ${slope}（${denominator} × ${reciprocal} ≡ 1）。x₃ ≡ ${slope}² − ${x1} − 5 ≡ ${x3}，y₃ ≡ ${slope} × (${x1} − ${x3}) − ${y1} ≡ ${y3}。余数均模 17。`;
}

export function mount({ element, signal, session }) {
  const isValid = ({ step }) => Number.isInteger(step) && step >= 0 && step <= order;
  let { step } = savedState(session, { step: initialStep }, isValid);
  const lab = panel(element, `
    <label class="control" for="multiple">
      <span>倍数 k <output for="multiple"></output></span>
      <input id="multiple" type="range" min="0" max="${order}" step="1">
    </label>
    <div class="actions">
      <button id="previous" type="button">上一个倍数</button>
      <button id="next" type="button">加一次 G</button>
    </div>`);
  const slider = lab.query("#multiple");
  const previous = lab.query("#previous");
  const next = lab.query("#next");
  const snapshot = () => ({
    title: "有限域椭圆曲线的逐点相加",
    model: "在 𝔽₁₇ 上沿生成元做点加法，无穷远点为单位元",
    parameters: { field: prime, curve: "y² = x³ + 2x + 2", generator, multiple: step },
    readings: { point: pointLabel(walk[step].point), arithmetic: derivation(step) },
  });
  const render = () => {
    slider.value = String(step);
    slider.setAttribute("aria-valuetext", `${step} 倍，${pointLabel(walk[step].point)}`);
    lab.query("output").textContent = String(step);
    previous.disabled = step === 0;
    next.disabled = step === order;
    lab.chart.innerHTML = curveFigure(step);
    lab.readout.textContent = derivation(step);
  };
  const setStep = (value) => {
    step = value;
    render();
    session?.save({ version: 1, step });
  };
  slider.addEventListener("input", () => setStep(Number(slider.value)), { signal });
  previous.addEventListener("click", () => setStep(step - 1), { signal });
  next.addEventListener("click", () => setStep(step + 1), { signal });
  session?.describe(snapshot);
  render();
  return lab.cleanup;
}
