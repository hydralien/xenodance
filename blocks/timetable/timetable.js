const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

export default function decorate(block) {
  // Authored rows: day | time | class | studio
  const rows = [...block.children].map((r) => [...r.children].map((c) => c.textContent.trim()));

  const scroll = document.createElement('div');
  scroll.className = 'timetable-scroll';
  const table = document.createElement('table');

  const head = table.createTHead().insertRow();
  ['Day', 'Time', 'Class', 'Studio'].forEach((label) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = label;
    head.append(th);
  });

  const body = table.createTBody();
  rows.forEach((cells) => {
    const tr = body.insertRow();
    tr.dataset.key = slug(cells[2] || '');
    Array.from({ length: 4 }, (_, i) => cells[i] || '').forEach((text, i) => {
      const td = tr.insertCell();
      if (i === 2) td.className = 'timetable-class';
      td.textContent = text;
    });
  });

  scroll.append(table);
  block.textContent = '';
  block.append(scroll);

  const highlight = (key) => {
    body.querySelectorAll('tr').forEach((tr) => tr.classList.toggle('on', tr.dataset.key === key));
  };
  highlight(document.documentElement.dataset.xenoClass);
  document.addEventListener('xeno:class', (e) => highlight(e.detail.key));
}
