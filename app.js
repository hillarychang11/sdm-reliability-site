'use strict';

async function initializeClassChart() {
  const host = document.getElementById('class-chart');
  if (!host) return;
  const controls = [...document.querySelectorAll('[data-alpha]')];
  try {
    const response = await fetch('assets/results.json');
    if (!response.ok) throw new Error('Saved results are unavailable.');
    const data = await response.json();
    const counts = [2, 3, 4, 5, 10, 25];
    const svgNS = 'http://www.w3.org/2000/svg';
    const element = (name, attributes, value) => {
      const item = document.createElementNS(svgNS, name);
      Object.entries(attributes || {}).forEach(([key, val]) => item.setAttribute(key, val));
      if (value !== undefined) item.textContent = value;
      return item;
    };
    function render(alpha) {
      controls.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.alpha) === alpha)));
      const summaries = data.classSummary.filter(row => Number(row.target_alpha) === alpha).sort((a, b) => Number(a.n_classes) - Number(b.n_classes));
      const policies = data.classPolicies.filter(row => Number(row.target_alpha) === alpha);
      const width = Math.max(300, Math.min(900, Math.round(host.getBoundingClientRect().width)));
      const height = 355, left = width < 600 ? 40 : 55, right = 15, top = 30, bottom = 64;
      const plotHeight = height - top - bottom;
      const endSpace = width < 600 ? 18 : 65;
      const spacing = (width - left - right - endSpace * 2) / 5;
      const x = index => left + endSpace + index * spacing;
      const y = percent => top + (100 - percent) / 100 * plotHeight;
      const svg = element('svg', {viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-labelledby': 'coverage-title coverage-description'});
      svg.append(element('title', {id: 'coverage-title'}, `Coverage by class count at minimum alpha ${alpha.toFixed(2)}`));
      svg.append(element('desc', {id: 'coverage-description'}, summaries.map(row => `${row.n_classes} classes: ${row.nonzero_admission} of ${row.subsets} configurations admit examples; mean coverage ${(Number(row.mean_coverage) * 100).toFixed(2)} percent.`).join(' ')));
      svg.append(element('text', {x: 0, y: 16, fill: '#586e76', 'font-size': 13}, 'Coverage (%)'));
      [0, 20, 40, 60, 80, 100].forEach(tick => {
        svg.append(element('line', {x1: left, x2: width - right, y1: y(tick), y2: y(tick), stroke: '#e4ebe5', 'stroke-width': 1}));
        svg.append(element('text', {x: left - 14, y: y(tick) + 5, 'text-anchor': 'end', fill: '#586e76', 'font-size': 14}, String(tick)));
      });
      counts.forEach((count, index) => {
        const group = policies.filter(row => Number(row.n_classes) === count).sort((a, b) => Number(a.selection_seed) - Number(b.selection_seed));
        group.forEach((row, point) => {
          const cx = x(index) + (point - (group.length - 1) / 2) * Math.min(5, spacing / 12);
          const circle = element('circle', {cx, cy: y(Number(row.coverage) * 100), r: 6.5, fill: '#3e8966', opacity: .65, stroke: '#fff', 'stroke-width': 1});
          circle.append(element('title', {}, `${count} classes · selection seed ${row.selection_seed}: ${(Number(row.coverage) * 100).toFixed(1)}% coverage, ${row.accepted_errors} accepted errors`));
          svg.append(circle);
        });
        const summary = summaries.find(row => Number(row.n_classes) === count);
        const mean = Number(summary.mean_coverage) * 100;
        const meanHalfWidth = Math.min(27, spacing * .28);
        svg.append(element('line', {x1: x(index) - meanHalfWidth, x2: x(index) + meanHalfWidth, y1: y(mean), y2: y(mean), stroke: '#102c36', 'stroke-width': 4}));
        svg.append(element('text', {x: x(index), y: height - 36, 'text-anchor': 'middle', fill: '#102c36', 'font-size': 17, 'font-weight': 600}, String(count)));
        svg.append(element('text', {x: x(index), y: height - 16, 'text-anchor': 'middle', fill: '#586e76', 'font-size': 13}, `n=${summary.subsets}`));
      });
      host.replaceChildren(svg);
      const caption = document.querySelector('#coverage-table caption');
      caption.textContent = `Class-selection results at α ≥ ${alpha.toFixed(2)}`;
      const tbody = document.querySelector('#coverage-table tbody');
      tbody.replaceChildren(...summaries.map(row => {
        const tr = document.createElement('tr');
        const th = document.createElement('th'); th.scope = 'row'; th.textContent = row.n_classes; tr.append(th);
        [`${row.nonzero_admission}/${row.subsets}`, `${(Number(row.mean_coverage) * 100).toFixed(2)}%`].forEach(value => {const td = document.createElement('td'); td.textContent = value; tr.append(td);});
        return tr;
      }));
      const three = summaries.find(row => Number(row.n_classes) === 3);
      const ten = summaries.find(row => Number(row.n_classes) === 10);
      document.getElementById('chart-summary').textContent = `At α ≥ ${alpha.toFixed(2)}, mean coverage was ${(Number(three.mean_coverage) * 100).toFixed(1)}% for three classes and ${(Number(ten.mean_coverage) * 100).toFixed(1)}% for ten classes. Means include configurations with zero admission.`;
    }
    let selectedAlpha = .95;
    controls.forEach(button => button.addEventListener('click', () => {
      selectedAlpha = Number(button.dataset.alpha);
      render(selectedAlpha);
    }));
    let lastWidth = 0;
    new ResizeObserver(entries => {
      const width = Math.round(entries[0].contentRect.width);
      if (width !== lastWidth) {lastWidth = width; render(selectedAlpha);}
    }).observe(host);
    render(selectedAlpha);
  } catch (error) {
    host.replaceChildren();
    const message = document.createElement('p');
    message.textContent = 'The interactive chart could not load. Use the summary table below or open the original figure.';
    host.append(message);
    controls.forEach(button => button.disabled = true);
    console.warn(error.message);
  }
}

initializeClassChart();
