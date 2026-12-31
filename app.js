// Screen code only. All checking is in validator.js. Pasted text is only ever set as text, never as HTML.
(function () {
  const { validateOne, validateList, toCsv, STATUS_LABEL, DISCLAIMER } = Validator;
  const $ = id => document.getElementById(id);
  const PER_PAGE = 100;
  let rows = [], filter = 'all', page = 0;

  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const shown = () => rows.filter(r => filter === 'all' || r.status === filter);

  function run() {
    let result;
    try { result = validateList($('input').value); }
    catch (e) { result = { error: { message: 'Something went wrong while checking. Try a shorter list.' }, rows: [] }; }
    rows = result.rows; filter = 'all'; page = 0;
    $('error').hidden = !result.error;
    $('error').textContent = result.error ? result.error.message : '';
    $('results').hidden = !!result.error;
    $('guide').hidden = !result.error;
    if (!result.error) { render(); $('summary').scrollIntoView(); }
  }

  function number(r) {
    const p = el('p', undefined, 'number');
    const bad = new Set(r.problems.flatMap(x => x.positions));
    const chars = Array.from(r.id);
    chars.slice(0, 60).forEach((c, i) => p.append(bad.has(i + 1) ? el('mark', c) : c));
    if (chars.length > 60) p.append(`… (${chars.length} characters)`);
    return p;
  }

  function card(r) {
    const li = el('li', undefined, r.status);
    li.append(el('div', STATUS_LABEL[r.status], 'status'), number(r));
    const f = r.fields;
    if (f) {
      const list = el('dl');
      const add = (name, value) => { const d = el('div'); d.append(el('dt', name), el('dd', value)); list.append(d); };
      add('Type', f.entity);
      if (f.entity === 'Company') {
        add('Listing', f.listing);
        add(f.region.type === 'registrar' ? 'Registrar office' : 'State', f.region.label);
        add('Year of incorporation', f.year);
        add('Company type', f.companyType.label);
        add('Industry code', f.industryCode);
        add('Registration number', f.registrationNumber);
      }
      li.append(list);
      if (f.entity === 'LLP') li.append(el('p', 'An LLPIN does not encode state, year or listing status.', 'meta'));
      if (f.companyType?.note) li.append(el('p', f.companyType.note, 'meta'));
    }
    if (r.headline) {
      li.append(el('p', r.headline, 'headline'));
      const details = r.problems.filter(x => x.message !== r.headline);
      if (details.length) {
        const ul = el('ul', undefined, 'details');
        details.forEach(x => ul.append(el('li', x.message)));
        li.append(ul);
      }
    }
    if (r.suggestion) {
      const box = el('div', `Did you mean ${r.suggestion}? `, 'actions');
      const use = el('button', 'Use this');
      use.onclick = () => accept(r);
      box.append(use);
      li.append(box);
    }
    const where = r.lines.slice(0, 10).join(', ') + (r.lines.length > 10 ? '…' : '');
    const info = r.count > 1 ? `Appears ${r.count} times, on lines ${where}.` : `Line ${where}.`;
    li.append(el('p', [info, ...r.notes].join(' '), 'meta'));
    return li;
  }

  // Replaces a row with the correction the user chose, merging it if that number is already listed.
  function accept(old) {
    const fixed = validateOne(old.suggestion);
    const same = rows.find(r => r !== old && r.id === fixed.id);
    const note = `Corrected from ${old.id} at your request.`;
    if (same) {
      same.count += old.count;
      same.lines = [...same.lines, ...old.lines].sort((a, b) => a - b);
      same.notes.push(note);
      rows.splice(rows.indexOf(old), 1);
    } else rows[rows.indexOf(old)] = { ...fixed, lines: old.lines, count: old.count, notes: [...old.notes, note] };
    render();
  }

  function render() {
    const count = s => rows.filter(r => r.status === s).length;
    $('summary').textContent = `${rows.length} unique ${rows.length === 1 ? 'number' : 'numbers'} checked`;
    $('filters').replaceChildren(...['all', 'valid', 'check', 'invalid'].map(s => {
      const b = el('button', s === 'all' ? `All (${rows.length})` : `${STATUS_LABEL[s]} (${count(s)})`);
      b.setAttribute('aria-pressed', filter === s);
      b.onclick = () => { filter = s; page = 0; render(); };
      return b;
    }));
    const list = shown();
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    page = Math.min(page, pages - 1);
    $('rows').replaceChildren(...list.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map(card));
    if (!list.length) $('rows').append(el('p', 'No numbers have this status.'));
    $('page').textContent = `Page ${page + 1} of ${pages}`;
    $('prev').disabled = page === 0;
    $('next').disabled = page === pages - 1;
    $('copy').disabled = $('csv').disabled = !list.length;
    $('copied').textContent = '';
  }

  $('check').onclick = run;
  $('input').onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) run(); };
  $('example').onclick = () => {
    $('input').value = 'L17110MH1973PLC019786\nAAA-1234\nl1711omh1973plc019786\nU72200ZZ2015PTC000001\nL17110MH1973PLC019786';
    run();
  };
  $('clear').onclick = () => {
    $('input').value = ''; rows = [];
    $('results').hidden = $('error').hidden = true;
    $('guide').hidden = false;
    $('input').focus();
  };
  $('prev').onclick = () => { page--; render(); $('summary').scrollIntoView(); };
  $('next').onclick = () => { page++; render(); $('summary').scrollIntoView(); };
  $('copy').onclick = async () => {
    const text = shown().map(r => [r.id, STATUS_LABEL[r.status], r.fields
      ? [r.fields.entity, r.fields.listing, r.fields.region?.label, r.fields.year, r.fields.companyType?.label].filter(Boolean).join(', ')
      : r.problems.map(p => p.message).join(' ')].join('\t')).join('\n');
    try { await navigator.clipboard.writeText(text); $('copied').textContent = 'Results copied.'; }
    catch (e) { $('copied').textContent = 'Copy failed. Use Download CSV instead.'; }
  };
  $('csv').onclick = () => {
    const link = el('a');
    link.href = URL.createObjectURL(new Blob(['\uFEFF' + toCsv(shown())], { type: 'text/csv' }));
    link.download = 'cin-llpin-results.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  $('disclaimer').textContent = DISCLAIMER;
})();
