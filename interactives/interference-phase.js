import { grid, ink, panel, savedState, svg, teal, violet } from "./math-lab.js";

const degrees = [0, 90, 180, 270];
const initialAngle = 90;

export function probabilities(angle) {
  const radians = angle * Math.PI / 180;
  const pZero = (1 + Math.cos(radians)) / 2;
  return { pZero, pOne: 1 - pZero };
}

export function phaseFigure(angle = initialAngle) {
  const { pZero, pOne } = probabilities(angle);
  const theta = angle * Math.PI / 180;
  const x = 122 + 68 * Math.cos(theta);
  const y = 132 - 68 * Math.sin(theta);
  const percent = (probability) => (100 * probability).toFixed(1) + "%";
  const bars = [
    { y: 111, label: "0", value: pZero, color: teal },
    { y: 169, label: "1", value: pOne, color: violet },
  ].map(({ y: top, label, value, color }) => `
    <text x="251" y="${top + 20}" font-size="20">${label}</text>
    <rect x="284" y="${top}" width="141" height="26" rx="5" fill="#e1e9ed"/>
    <rect x="284" y="${top}" width="${141 * value}" height="26" rx="5" fill="${color}"/>
    <text x="484" y="${top + 20}" text-anchor="end" font-size="19">${percent(value)}</text>`).join("");
  return svg(502, 244, `相位 ${angle} 度。经过第二次 H 后，读到 0 的概率为 ${percent(pZero)}，读到 1 的概率为 ${percent(pOne)}。`, `
    <text x="24" y="32" font-weight="650">相对相位</text>
    <text x="251" y="32" font-weight="650">第二个 H 门后</text>
    <circle cx="122" cy="132" r="68" fill="white" stroke="${grid}" stroke-width="2"/>
    <path d="M 40 132 H 199 M 122 54 V 211" stroke="${grid}" stroke-width="2"/>
    <text x="186" y="155" font-size="15">实</text>
    <text x="133" y="70" font-size="15">虚</text>
    <line x1="122" y1="132" x2="190" y2="132" stroke="${ink}" stroke-width="3" stroke-dasharray="4 5"/>
    <line x1="122" y1="132" x2="${x}" y2="${y}" stroke="${violet}" stroke-width="4"/>
    <circle cx="122" cy="132" r="4" fill="${ink}"/>
    <circle cx="${x}" cy="${y}" r="6" fill="${violet}" stroke="white" stroke-width="2"/>
    <text x="24" y="228" fill="${violet}" font-size="18">φ = ${angle}°</text>
    <text x="251" y="75">读数与概率</text>
    ${bars}
  `);
}

export function mount({ element, signal, session }) {
  const isValid = ({ angle }) => Number.isInteger(angle) && angle >= 0 && angle <= 360;
  let { angle } = savedState(session, { angle: initialAngle }, isValid);
  const lab = panel(element, `
    <label class="control" for="phase">
      <span>相位角 φ <output for="phase"></output></span>
      <input id="phase" type="range" min="0" max="360" step="1">
    </label>
    <div class="actions">${degrees.map((degree) => `
      <button type="button" data-angle="${degree}">${degree}°</button>`).join("")}</div>`);
  const slider = lab.query("#phase");
  const presets = degrees.map((degree) => lab.query(`[data-angle="${degree}"]`));
  const snapshot = () => ({
    title: "相位与干涉",
    model: "理想单比特，从 |0⟩ 依次经过 H、相位门、H 后在计算基测量",
    parameters: { phaseDegrees: angle },
    readings: probabilities(angle),
  });
  const render = () => {
    slider.value = String(angle);
    slider.setAttribute("aria-valuetext", `${angle} 度`);
    lab.query("output").textContent = `${angle}°`;
    presets.forEach((button, index) => button.setAttribute("aria-pressed", String(degrees[index] === angle)));
    lab.chart.innerHTML = phaseFigure(angle);
    lab.readout.textContent = "P(0) = (1 + cos φ) / 2，P(1) = (1 − cos φ) / 2。";
  };
  const setAngle = (value) => {
    angle = value;
    render();
    session?.save({ version: 1, angle });
  };
  slider.addEventListener("input", () => setAngle(Number(slider.value)), { signal });
  presets.forEach((button, index) => button.addEventListener("click", () => setAngle(degrees[index]), { signal }));
  session?.describe(snapshot);
  render();
  return lab.cleanup;
}
