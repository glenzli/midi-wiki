const palette = `
  --ink: light-dark(#20263a, #e8ecf5);
  --subtle: light-dark(#485570, #b5bfd4);
  --rule: light-dark(#cbd2de, #56617a);
  --paper: light-dark(#fafbfe, #1b2030);
  --purple: light-dark(#6735a5, #c5a2ff);
  --teal: light-dark(#006955, #68d8b7);
  --band-a: light-dark(#ecf0f7, #262e44);
  --band-b: light-dark(#ede5f7, #32244c);
  --band-c: light-dark(#e2f4ee, #173d3a);
`;

const chartStyle = `
  svg { color: var(--ink); font: 14px system-ui, sans-serif; }
  text { fill: currentColor; }
  .ticks { fill: var(--subtle); }
  .axis { fill: none; stroke: var(--subtle); stroke-width: 1.2; }
  .grid { stroke: var(--rule); stroke-width: 0.85; }
  .limit { stroke: var(--teal); stroke-width: 1.9; stroke-dasharray: 5 4; fill: none; }
  .series { fill: none; stroke: var(--purple); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .sample { fill: var(--purple); }
  .cursor { fill: none; stroke: var(--ink); stroke-dasharray: 2 3; stroke-width: 1.3; }
  .selected { fill: var(--paper); stroke: var(--purple); stroke-width: 3; }
  .band-a { fill: var(--band-a); }
  .band-b { fill: var(--band-b); }
  .band-c { fill: var(--band-c); }
`;

const panelStyle = `
  :host { display: block; min-width: 0; color-scheme: inherit; ${palette} }
  *, *::before, *::after { box-sizing: border-box; }
  .panel {
    color: var(--ink); background: var(--paper);
    border: 1px solid var(--rule); border-radius: 12px;
    padding: clamp(0.65rem, 3vw, 1.15rem);
    font: 0.92rem/1.5 system-ui, sans-serif; min-width: 0;
  }
  h3 { font-size: 1.08rem; line-height: 1.35; margin: 0; }
  p { margin: 0; }
  .model, .note { color: var(--subtle); font-size: 0.86rem; }
  .model { margin-top: 0.22rem; }
  figure { margin: 0.65rem 0; }
  .chart { display: block; width: 100%; max-width: 36rem; height: auto; margin-inline: auto; }
  .legend { display: flex; flex-wrap: wrap; gap: 0.2rem 1rem; color: var(--subtle); font-size: 0.84rem; }
  .legend span { display: inline-flex; align-items: center; gap: 0.4rem; }
  .legend i { display: block; flex: 0 0 1.25rem; width: 1.25rem; border-top: 3px solid var(--purple); }
  .legend .dashed { border-top: 2px dashed var(--teal); }
  .controls { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.6rem), 1fr)); gap: 0.55rem; margin: 0.65rem 0; }
  label { display: grid; gap: 0.3rem; font-size: 0.88rem; min-width: 0; }
  label b, .measurements dd { font-variant-numeric: tabular-nums; }
  input, select { width: 100%; margin: 0; min-width: 0; font: inherit; }
  input[type="range"] { min-height: 2rem; accent-color: var(--purple); }
  select { color: var(--ink); background: var(--paper); border: 1px solid var(--rule); border-radius: 6px; min-height: 2rem; padding-inline: 0.35rem; }
  :focus-visible { outline: 2px solid var(--teal); outline-offset: 2px; }
  .measurements {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.6rem), 1fr));
    gap: 0.5rem; margin: 0.6rem 0 0;
  }
  .measurements div { border-top: 1px solid var(--rule); padding-top: 0.35rem; min-width: 0; }
  .measurements dt { color: var(--subtle); font-size: 0.8rem; }
  .measurements dd { font-weight: 650; margin: 0.15rem 0 0; }
  .conclusion { margin: 0.55rem 0 0.25rem; font-weight: 570; }
  ${chartStyle}
`;

export function panelShadow(element, contents) {
  const panelHost = document.createElement("div");
  const shadow = panelHost.attachShadow({ mode: "open" });
  shadow.innerHTML = `<style>${panelStyle}</style>${contents}`;
  element.append(panelHost);
  return { shadow, cleanup: () => panelHost.remove() };
}

export function chartSvg(markup, label) {
  return `<svg class="chart" viewBox="0 0 416 216" role="img" aria-label="${label}">${markup}</svg>`;
}

export function staticImage({ title, model, description, chart, lines }) {
  const chartTop = 64;
  const chartHeight = 216;
  const notes = lines.map((line, i) => `<text x="18" y="${302 + i * 22}" class="caption">${line}</text>`).join("\n");
  const height = 297 + 22 * lines.length;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="436" height="${height}" viewBox="0 0 436 ${height}">
<style>
  :root { color-scheme: light dark; ${palette} }
  ${chartStyle}
  .heading { font-weight: 650; font-size: 18px; }
  .caption { fill: var(--subtle); font-size: 14px; }
</style>
<title>${title}</title>
<desc>${description}</desc>
<rect x="0.5" y="0.5" width="435" height="${height - 1}" rx="12" fill="var(--paper)" stroke="var(--rule)"/>
<text x="18" y="30" class="heading">${title}</text>
<text x="18" y="52" class="caption">${model}</text>
<svg x="10" y="${chartTop}" width="416" height="${chartHeight}" viewBox="0 0 416 216">${chart}</svg>
${notes}
</svg>
`;
}
