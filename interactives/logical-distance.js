import { chartSvg, panelShadow, staticImage } from "./bv-figure-style.js";

const A = 0.1;
const MIN_DISTANCE = 3;
const MAX_DISTANCE = 41;
const RATIOS = [0.1, 0.2, 0.4, 0.8];
const LOCATION_LOGS = [4, 6, 8, 10];
const TARGET_LOGS = [-2, -3, -5];
const BASELINE = { distance: 17, ratio: 0.1, locationsLog: 8, targetLog: -2 };
const TITLE = "从逻辑错误率读出码距开销";
const MODEL = "奇数码距的示意标度，A = 0.1";
const DISTANCES = Array.from(
  { length: (MAX_DISTANCE - MIN_DISTANCE) / 2 + 1 },
  (_, i) => MIN_DISTANCE + 2 * i,
);

function numbers(distance, ratio, locationsLog) {
  const logLogical = Math.log10(A) + ((distance + 1) / 2) * Math.log10(ratio);
  return { logLogical, logUnionBound: Math.min(0, locationsLog + logLogical) };
}

function withinBudget(logUnionBound, targetLog) {
  // The comparison is in log space to retain the equality case at the budget boundary.
  return logUnionBound <= targetLog + 1e-12;
}

export function distanceReadings({ distance, ratio, locationsLog, targetLog }) {
  const { logLogical, logUnionBound } = numbers(distance, ratio, locationsLog);
  const minDistanceInRange = DISTANCES.find((candidate) =>
    withinBudget(numbers(candidate, ratio, locationsLog).logUnionBound, targetLog),
  ) ?? null;

  return {
    logicalErrorPerLocation: 10 ** logLogical,
    unionBoundEstimate: 10 ** logUnionBound,
    physicalQubitsInIsolatedPatch: 2 * distance ** 2 - 1,
    withinBudget: withinBudget(logUnionBound, targetLog),
    minDistanceInRange,
  };
}

function power(exponent) {
  const superscript = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  return `10${String(exponent).split("").map((item) => superscript[item]).join("")}`;
}

function probability(value) {
  if (value >= 1) return "1";
  const [mantissa, exponent] = value.toExponential(2).split("e");
  return `${mantissa} × ${power(Number(exponent))}`;
}

function distancePlot({ distance, ratio, locationsLog, targetLog }) {
  const left = 51;
  const right = 396;
  const top = 20;
  const bottom = 169;
  const points = DISTANCES.map((d) => [d, numbers(d, ratio, locationsLog).logUnionBound]);
  const floor = 3 * Math.floor(Math.min(points.at(-1)[1], targetLog) / 3);
  const x = (d) => left + (right - left) * (d - MIN_DISTANCE) / (MAX_DISTANCE - MIN_DISTANCE);
  const y = (logRisk) => top + (bottom - top) * logRisk / floor;
  const current = numbers(distance, ratio, locationsLog).logUnionBound;
  const yTicks = [0, floor / 3, 2 * floor / 3, floor];
  const xTicks = [3, 13, 23, 33, 41];
  const series = points.map(([d, rate]) => `${x(d)},${y(rate)}`).join(" ");

  return `
    ${yTicks.map((value) => `
      <line x1="${left}" y1="${y(value)}" x2="${right}" y2="${y(value)}" class="grid"/>
      <text x="${left - 7}" y="${y(value) + 4.5}" text-anchor="end" class="ticks">${value === 0 ? "1" : power(value)}</text>
    `).join("")}
    <line x1="${left}" y1="${y(targetLog)}" x2="${right}" y2="${y(targetLog)}" class="limit"/>
    <path class="axis" d="M ${left} ${top} V ${bottom} H ${right}"/>
    ${xTicks.map((d) => `
      <path class="axis" d="M ${x(d)} ${bottom} v 4"/>
      <text x="${x(d)}" y="${bottom + 19}" text-anchor="middle" class="ticks">${d}</text>
    `).join("")}
    <polyline points="${series}" class="series"/>
    ${points.map(([d, rate]) => `<circle cx="${x(d)}" cy="${y(rate)}" r="2.4" class="sample"/>`).join("")}
    <path class="cursor" d="M ${x(distance)} ${bottom} V ${y(current)}"/>
    <circle cx="${x(distance)}" cy="${y(current)}" r="5" class="selected"/>
    <text x="${left}" y="${top - 6}" font-weight="600">合并界估值（对数刻度）</text>
    <text x="${(left + right) / 2}" y="210" text-anchor="middle" class="ticks">码距 d</text>
  `;
}

function savedConfiguration(props, session) {
  const saved = session?.load();
  const source = saved?.version === 1 ? saved : props;
  return {
    distance: DISTANCES.includes(source.distance) ? source.distance : BASELINE.distance,
    ratio: RATIOS.includes(source.ratio) ? source.ratio : BASELINE.ratio,
    locationsLog: LOCATION_LOGS.includes(source.locationsLog) ? source.locationsLog : BASELINE.locationsLog,
    targetLog: TARGET_LOGS.includes(source.targetLog) ? source.targetLog : BASELINE.targetLog,
  };
}

function options(values, formatter) {
  return values.map((value) => `<option value="${value}">${formatter(value)}</option>`).join("");
}

export function mount({ element, props = {}, signal, session }) {
  const configuration = savedConfiguration(props, session);
  const { shadow, cleanup } = panelShadow(element, `
    <section class="panel" aria-labelledby="ld-title">
      <h3 id="ld-title">${TITLE}</h3>
      <p class="model">${MODEL}。用 min(1, N p<sub>L</sub>) 估算总失败概率的合并界。</p>
      <figure>
        <div id="ld-chart"></div>
        <figcaption class="legend"><span><i></i>总失败合并界的估值</span><span><i class="dashed"></i>目标上限 ε</span></figcaption>
      </figure>
      <label for="ld-distance">
        <span>码距 d <b id="ld-value"></b></span>
        <input id="ld-distance" type="range" min="${MIN_DISTANCE}" max="${MAX_DISTANCE}" step="2">
      </label>
      <div class="controls">
        <label for="ld-ratio"><span>物理错误率比 r = p/p<sub>th</sub></span>
          <select id="ld-ratio">${options(RATIOS, (ratio) => ratio.toFixed(2))}</select>
        </label>
        <label for="ld-locations">逻辑位置数 N
          <select id="ld-locations">${options(LOCATION_LOGS, power)}</select>
        </label>
        <label for="ld-target">目标上限 ε
          <select id="ld-target">${options(TARGET_LOGS, power)}</select>
        </label>
      </div>
      <dl class="measurements">
        <div><dt>每逻辑位置的 p<sub>L</sub> 估值</dt><dd id="ld-logical"></dd></div>
        <div><dt>总失败合并界的估值</dt><dd id="ld-union"></dd></div>
        <div><dt>孤立补丁物理比特数</dt><dd id="ld-qubits"></dd></div>
      </dl>
      <p id="ld-conclusion" class="conclusion"></p>
      <p class="note">标度仅作示意。逻辑位置取每个补丁的一轮同质存储。2d²−1 计入孤立旋转补丁的数据与检查比特。</p>
    </section>`);
  const plot = shadow.querySelector("#ld-chart");
  const controls = {
    distance: shadow.querySelector("#ld-distance"),
    ratio: shadow.querySelector("#ld-ratio"),
    locationsLog: shadow.querySelector("#ld-locations"),
    targetLog: shadow.querySelector("#ld-target"),
  };
  const distanceOutput = shadow.querySelector("#ld-value");
  const logical = shadow.querySelector("#ld-logical");
  const risk = shadow.querySelector("#ld-union");
  const qubits = shadow.querySelector("#ld-qubits");
  const conclusion = shadow.querySelector("#ld-conclusion");

  function render() {
    const current = distanceReadings(configuration);
    distanceOutput.textContent = configuration.distance;
    logical.textContent = probability(current.logicalErrorPerLocation);
    risk.textContent = probability(current.unionBoundEstimate);
    qubits.textContent = String(current.physicalQubitsInIsolatedPatch);
    const selectedStatus = current.withinBudget ? "合并界估值已达到目标。" : "合并界估值高于目标。";
    const minimum = current.minDistanceInRange === null
      ? "画出的码距均未达到目标。"
      : `图中最小达标码距 d = ${current.minDistanceInRange}。`;
    conclusion.textContent = `当前 d = ${configuration.distance}，${selectedStatus}${minimum}`;
    controls.distance.setAttribute("aria-valuetext", `${configuration.distance}。${selectedStatus}`);
    plot.innerHTML = chartSvg(
      distancePlot(configuration),
      `横轴为奇数码距，纵轴为合并界估值的对数刻度。当前估值 ${risk.textContent}，目标 ${power(configuration.targetLog)}。`,
    );
  }

  for (const [key, input] of Object.entries(controls)) {
    input.value = String(configuration[key]);
    const event = key === "distance" ? "input" : "change";
    input.addEventListener(event, () => {
      configuration[key] = Number(input.value);
      render();
      session?.save({ version: 1, ...configuration });
    }, { signal });
  }
  session?.describe(() => ({
    title: TITLE,
    conditions: "奇数码距的示意标度 p_L = A r^((d+1)/2)。每个逻辑位置取一个补丁的一轮同质存储，总风险使用合并界。物理比特数只含孤立旋转补丁内的比特。",
    units: "错误率和概率无量纲，N 以逻辑位置计，孤立补丁开销以物理比特计",
    parameters: {
      d: configuration.distance,
      r: configuration.ratio,
      A,
      N: 10 ** configuration.locationsLog,
      epsilon: 10 ** configuration.targetLog,
    },
    readings: distanceReadings(configuration),
  }));
  render();
  return cleanup;
}

export function logicalDistanceFallback() {
  const { distance, locationsLog, targetLog } = BASELINE;
  const readings = distanceReadings(BASELINE);
  return staticImage({
    title: TITLE,
    model: `${MODEL}，r = 0.10，N = ${power(locationsLog)}`,
    description: "奇数码距下合并界估值的对数图。实线为总失败合并界估值，虚线为目标上限。标记点是模型中的最小达标码距。",
    chart: distancePlot(BASELINE),
    lines: [
      `虚线为目标上限 ε = ${power(targetLog)}。标记点 d = ${distance} 首次达标。`,
      `每逻辑位置 ${probability(readings.logicalErrorPerLocation)}，总失败界 ${probability(readings.unionBoundEstimate)}。`,
      `孤立旋转补丁需 ${readings.physicalQubitsInIsolatedPatch} 个物理比特。`,
    ],
  });
}
