const panelStyle = `
  :host { display: block; color: inherit; }
  .lab { border: 1px solid #8296a266; border-radius: 14px; padding: clamp(12px, 3vw, 22px); font: inherit; }
  .chart { display: grid; place-items: center; }
  .chart svg { display: block; width: 100%; max-width: 560px; height: auto; }
  .controls { margin-top: 14px; display: grid; gap: 12px; }
  .control { display: grid; gap: 4px; min-width: 0; }
  .fields, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
  .fields > .control { flex: 1 1 9rem; }
  input, select, button { color: inherit; font: inherit; }
  input[type=range] { width: 100%; min-width: 0; margin: 3px 0; accent-color: #148478; }
  button, select, input[type=number] { border: 1px solid #8296a2a0; border-radius: 7px; background: #8296a21a; min-height: 36px; padding: 3px 10px; }
  button { cursor: pointer; }
  button[aria-pressed=true] { border-color: #148478; outline: 1px solid #148478; }
  button:disabled { opacity: .55; cursor: default; }
  button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid #148478; outline-offset: 3px; }
  output { font-variant-numeric: tabular-nums; }
  .readout { margin: 12px 0 0; line-height: 1.6; font-variant-numeric: tabular-nums; }
`;

export const ink = "#173342";
export const grid = "#c9d9de";
export const teal = "#087b70";
export const violet = "#6c4bc0";

export function panel(element, controlsHtml) {
  const host = document.createElement("div");
  const view = host.attachShadow({ mode: "open" });
  view.innerHTML = `<style>${panelStyle}</style>
    <div class="lab">
      <div class="chart"></div>
      <div class="controls">${controlsHtml}</div>
      <p class="readout"></p>
    </div>`;
  element.append(host);
  return {
    query: (selector) => view.querySelector(selector),
    chart: view.querySelector(".chart"),
    readout: view.querySelector(".readout"),
    cleanup: () => host.remove(),
  };
}

export function svg(width, height, description, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${description}">
    <title>${description}</title>
    <rect width="${width}" height="${height}" rx="12" fill="#f4f8fa"/>
    <g fill="${ink}" font-size="17" font-family="system-ui, -apple-system, sans-serif">${body}</g>
  </svg>`;
}

export function savedState(session, defaults, isValid) {
  const saved = session?.load();
  return saved?.version === 1 && isValid(saved) ? saved : defaults;
}
