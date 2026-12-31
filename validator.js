// Checking logic. No screen code here.
(function (global) {
// Every code carries its source, so the page can say how far to trust it.
const MOSPI = 'MoSPI ASI instructions 2016-17 (government)';
const PRIVATE = 'Private secondary source (not confirmed by government)';

const states = {
  AN:'Andaman and Nicobar Islands', AP:'Andhra Pradesh', AR:'Arunachal Pradesh', AS:'Assam', BR:'Bihar',
  CH:'Chandigarh', CT:'Chhattisgarh', DN:'Dadra and Nagar Haveli', DD:'Daman and Diu', DL:'Delhi',
  GA:'Goa', GJ:'Gujarat', HR:'Haryana', HP:'Himachal Pradesh', JK:'Jammu and Kashmir', JH:'Jharkhand',
  KA:'Karnataka', KL:'Kerala', LH:'Ladakh', LD:'Lakshadweep', MP:'Madhya Pradesh', MH:'Maharashtra',
  MN:'Manipur', ML:'Meghalaya', MZ:'Mizoram', NL:'Nagaland', OR:'Odisha', OD:'Odisha', PY:'Puducherry',
  PB:'Punjab', RJ:'Rajasthan', SK:'Sikkim', TN:'Tamil Nadu', TG:'Telangana', TS:'Telangana', TR:'Tripura',
  UP:'Uttar Pradesh', UR:'Uttarakhand', UT:'Uttarakhand', WB:'West Bengal',
};
// These name a Registrar office, not a state. We never infer a state from them.
const registrars = { PN:'RoC Pune', TZ:'RoC Coimbatore', DC:'RoC Delhi-II', MR:'RoC Mumbai-II',
  ME:'RoC Nagpur', UW:'RoC Uttar Pradesh-II', WR:'RoC Kolkata-II' };

const REGIONS = Object.fromEntries([
  ...Object.entries(states).map(([c, label]) => [c, { label, type: 'state', source: PRIVATE }]),
  ...Object.entries(registrars).map(([c, label]) => [c, { label, type: 'registrar', source: PRIVATE }]),
]);

const t = (label, source = MOSPI, note = null) => ({ label, source, note });
const COMPANY_TYPES = {
  PTC: t('Private company (Indian, non-government)'),
  PLC: t('Public company (Indian, non-government)'),
  GOI: t('Union government company'),
  SGC: t('State government company'),
  FTC: t('Private foreign company incorporated in India'),
  FLC: t('Public foreign company incorporated in India', MOSPI, 'Some sites read FLC as "Financial Lease Company".'),
  ULT: t('Private company with unlimited liability'),
  ULL: t('Public company with unlimited liability'),
  GAT: t('Private company limited by guarantee and association'),
  GAP: t('Public company limited by guarantee and association'),
  NPL: t('Not-for-profit company (Section 8, earlier Section 25)'),
  OPC: t('One Person Company', PRIVATE),
};
const MESSAGES = {
  empty: () => 'Paste at least one CIN or LLPIN, one per line.',
  overLimit: ({ count }) => `You pasted ${count} lines. We check up to 10,000 at a time. Please split the list.`,
  unreadable: () => "This isn't close to a CIN or an LLPIN. A CIN looks like L17110MH1973PLC019786. An LLPIN looks like AAA-1234.",
  tooShort: ({ n }) => `Too short: ${n} characters. A CIN has 21, so ${21 - n} ${21 - n === 1 ? 'is' : 'are'} missing.`,
  tooLong: ({ n }) => `Too long: ${n} characters. A CIN has 21, so remove ${n - 21}.`,
  twoJoined: () => 'This looks like two CINs joined together. Put each on its own line.',
  symbol: ({ pos, char }) => `Character ${pos} is "${char}". A CIN uses only letters A–Z and digits 0–9.`,
  lookalike: ({ pos, char }) => `Character ${pos} looks like "${char}" but comes from another alphabet. Please retype it.`,
  first: ({ value }) => `The first character must be L (listed) or U (unlisted). Yours is "${value}".`,
  industry: ({ value }) => `Characters 2–6 (industry code) must be 5 digits. Yours are "${value}".`,
  stateLetters: ({ value }) => `Characters 7–8 (state code) must be two letters. Yours are "${value}".`,
  unknownState: ({ value }) => `"${value}" (characters 7–8) is not a state or registrar code on our list. Please check the MCA record.`,
  yearDigits: ({ value }) => `Characters 9–12 (year) must be 4 digits. Yours are "${value}".`,
  yearFuture: ({ value }) => `The year of incorporation (characters 9–12) reads ${value}, which is in the future.`,
  yearEarly: ({ value }) => `The year (characters 9–12) reads ${value}, which is too early. Please check it.`,
  typeLetters: ({ value }) => `Characters 13–15 (company type) must be three letters. Yours are "${value}".`,
  unknownType: ({ value }) => `"${value}" (characters 13–15) is not a company type code on our list. Please check the MCA record.`,
  regDigits: ({ value }) => `Characters 16–21 (registration number) must be 6 digits. Yours are "${value}".`,
  regZeros: () => 'The registration number (characters 16–21) is 000000. Please check the MCA record.',
  llpin: ({ n }) => `An LLPIN looks like AAA-1234 (3 letters, a hyphen, 4 digits). ${
    n < 8 ? `This one is ${8 - n} ${8 - n === 1 ? 'character' : 'characters'} short.`
    : n > 8 ? `This one has ${n - 8} ${n - 8 === 1 ? 'character' : 'characters'} too many, so check for extra or wrong characters.`
    : 'This one has wrong characters.'}`,
  llpinChar: ({ pos, char, need }) => `Character ${pos} is "${char}"; it must be ${need}.`,
  letterForDigit: ({ pos, char }) => `Character ${pos} is the letter ${char} where a digit belongs.`,
  fcrn: () => "This looks like a foreign company registration number (FCRN). This page doesn't decode those.",
  otherId: ({ name }) => `This looks like a ${name}, not a CIN or LLPIN.`,
};
// Cleans pasted text. It only removes formatting noise; it never changes a letter or digit.
const HIDDEN = /[\u00AD\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF\u0000-\u0008\u000B\u000C\u000E-\u001F]/g;
const DASHES = /[\u2010-\u2015\u2212]/g;

const CIN_SHAPE = /^[LU][A-Z0-9]{20}$/;
const LLPIN_SHAPE = /^[A-Z]{3}-?[0-9]{4}$/;

/** Character-level cleanup of one cell. */
function clean(text) {
  const notes = new Set();
  let s = text;
  const step = (next, note) => { if (next !== s) { if (note) notes.add(note); s = next; } };
  step(s.replace(HIDDEN, ''), 'Removed hidden characters.');
  step(s.normalize('NFKC').replace(DASHES, '-'), 'Converted unusual characters.');
  step(s.replace(/[a-z]+/g, m => m.toUpperCase()), 'Converted to capitals.');
  s = s.trim();
  step(s.replace(/^\d{1,5}[.)]\s+/, ''), 'Removed list numbering.');
  step(s.replace(/^(?:CIN|LLPIN)(?:\s*(?:NO|NUMBER)\b\.?)?\s*[:#=-]\s*/, ''), 'Removed the label.');
  step(s.replace(/^["'“”‘’(\[<]+|["'“”‘’)\]>.:]+$/g, '').trim(), 'Removed quotes or punctuation.');
  return { value: s, notes: [...notes] };
}

/** Removes spaces (and hyphens typed inside a CIN). */
function compact(value) {
  const notes = [];
  let s = value.replace(/\s+/g, '');
  if (s !== value) notes.push('Removed spaces.');
  const bare = s.replace(/-/g, '');
  if (bare !== s && CIN_SHAPE.test(bare)) { s = bare; notes.push('Removed hyphens.'); }
  return { value: s, notes };
}

const complete = v => CIN_SHAPE.test(v.replace(/-/g, '')) || LLPIN_SHAPE.test(v);
const attempt = v => { const c = v.replace(/\s+/g, ''); return c.length >= 6 && /[A-Z]/.test(c) && (c.match(/\d/g) || []).length >= 3; };

/** Splits one line into the identifiers on it, plus any text that was set aside. */
function splitLine(line) {
  const cells = line.split(/[,;\t|]/).map(clean).filter(c => c.value !== '');
  const hasId = cells.some(c => complete(c.value.replace(/\s+/g, '')) || attempt(c.value));
  const items = [], ignored = [];
  for (const cell of cells) {
    const tokens = cell.value.split(/\s+/);
    if (hasId && !attempt(cell.value) && !complete(cell.value.replace(/\s+/g, ''))) { ignored.push(cell.value); continue; }
    if (tokens.some(complete)) {
      for (const tok of tokens) (complete(tok) || attempt(tok) ? items.push({ value: tok, notes: cell.notes }) : ignored.push(tok));
      continue;
    }
    // A nearly complete number among plain words, e.g. a company name and a mistyped CIN.
    const near = tokens.filter(x => x.length >= 17 && attempt(x));
    const rest = tokens.filter(x => !near.includes(x));
    if (near.length === 1 && rest.every(x => !/\d/.test(x))) { items.push({ value: near[0], notes: cell.notes }); ignored.push(...rest); }
    else items.push(cell);
  }
  return { items, ignored };
}

const MAX_LINES = 10000;
const MAX_ANALYSE = 100; // beyond this it is not a mistyped CIN; report the length only
const DISCLAIMER = 'Format valid means the number is correctly formed. It does not confirm that the entity exists.';

const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const problem = (code, positions = [], data = {}, severity = 'invalid') =>
  ({ code, severity, positions, message: MESSAGES[code](data) });

function checkCin(id, year) {
  const c = Array.from(id), n = c.length, out = [];
  if (n === 42 && CIN_SHAPE.test(id.slice(0, 21)) && CIN_SHAPE.test(id.slice(21))) return [problem('twoJoined')];
  // With the wrong length we cannot know which position is which, so report the length only.
  if (n !== 21) {
    const impossible = n > MAX_ANALYSE ? [] : c.map((ch, i) => (/^[A-Z0-9]$/.test(ch) ? 0 : i + 1)).filter(Boolean);
    return [problem(n < 21 ? 'tooShort' : 'tooLong', impossible, { n })];
  }

  const symbols = new Set();
  c.forEach((char, i) => {
    if (/^[A-Z0-9]$/.test(char)) return;
    symbols.add(i + 1);
    out.push(problem(/\p{L}/u.test(char) ? 'lookalike' : 'symbol', [i + 1], { pos: i + 1, char }));
  });

  // Checks one segment. Returns its text only if it is complete and well formed.
  const segment = (from, to, pattern, code) => {
    const chars = c.slice(from - 1, to);
    const value = chars.join('');
    const bad = chars.map((ch, i) => (pattern.test(ch) ? 0 : from + i)).filter(Boolean);
    const missing = range(from + chars.length, to);
    if (bad.some(p => !symbols.has(p))) out.push(problem(code, bad, { value }));
    if (pattern.source === '[0-9]') for (const p of bad) {
      if (c[p - 1] === 'O' || c[p - 1] === 'I') out.push(problem('letterForDigit', [p], { pos: p, char: c[p - 1] }));
    }
    return bad.length || missing.length ? null : value;
  };

  if (n && !/^[LU]$/.test(c[0]) && !symbols.has(1)) out.push(problem('first', [1], { value: c[0] }));
  segment(2, 6, /[0-9]/, 'industry');
  const state = segment(7, 8, /[A-Z]/, 'stateLetters');
  if (state && !Object.hasOwn(REGIONS, state)) out.push(problem('unknownState', [7, 8], { value: state }, 'check'));
  const y = segment(9, 12, /[0-9]/, 'yearDigits');
  if (y && +y > year) out.push(problem('yearFuture', range(9, 12), { value: y }));
  if (y && +y < 1850) out.push(problem('yearEarly', range(9, 12), { value: y }));
  const type = segment(13, 15, /[A-Z]/, 'typeLetters');
  if (type && !Object.hasOwn(COMPANY_TYPES, type)) out.push(problem('unknownType', range(13, 15), { value: type }, 'check'));
  const reg = segment(16, 21, /[0-9]/, 'regDigits');
  if (reg === '000000') out.push(problem('regZeros', range(16, 21), {}, 'check'));
  return out;
}

function checkLlpin(id) {
  const c = Array.from(id), n = c.length;
  if (n !== 8) {
    const impossible = n > MAX_ANALYSE ? [] : c.map((ch, i) => (/^[A-Z0-9-]$/.test(ch) ? 0 : i + 1)).filter(Boolean);
    return [problem('llpin', impossible, { n })];
  }
  const out = [];
  c.forEach((char, i) => {
    const pos = i + 1;
    const need = pos <= 3 ? 'a letter' : pos === 4 ? 'a hyphen' : 'a digit';
    const ok = pos <= 3 ? /^[A-Z]$/.test(char) : pos === 4 ? char === '-' : /^[0-9]$/.test(char);
    if (ok) return;
    const code = pos > 4 && (char === 'O' || char === 'I') ? 'letterForDigit' : 'llpinChar';
    out.push(problem(code, [pos], { pos, char, need }));
  });
  if (out.length) out.unshift(problem('llpin', [], { n }));
  return out;
}

function kindOf(id) {
  if (/^F[0-9]{5}$/.test(id)) return 'fcrn';
  if (/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(id)) return 'PAN';
  if (/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/.test(id)) return 'GSTIN';
  // A CIN can never start with three letters and then a hyphen or only digits.
  if (/^[A-Z]{3}(-|[0-9]{1,8}$)/.test(id)) return 'llpin';
  if (/^[A-Z0-9]{1,5}-[A-Z0-9]{1,6}$/.test(id) || (/^[A-Z]{3}[A-Z0-9]{4}$/.test(id) && /[0-9]/.test(id))) return 'llpin';
  const n = Array.from(id).length;
  if ((n >= 17 && n <= 25 && (/^[LU]/.test(id) || (id.match(/[0-9]/g) || []).length >= 8)) || (n >= 10 && /^[LU][0-9]/.test(id))) return 'cin';
  return 'unknown';
}

const statusOf = problems =>
  problems.some(p => p.severity === 'invalid') ? 'invalid' : problems.length ? 'check' : 'valid';

// Only called when nothing is invalid. LLPs deliberately get no state, year or listing fields.
function decode(kind, id) {
  if (kind === 'llpin') return { entity: 'LLP' };
  const code = id.slice(6, 8), type = id.slice(12, 15);
  return {
    entity: 'Company',
    listing: id[0] === 'L' ? 'Listed' : 'Unlisted',
    industryCode: id.slice(1, 6),
    region: { code, known: false, label: `Unknown code "${code}"`, ...(Object.hasOwn(REGIONS, code) && { ...REGIONS[code], known: true }) },
    year: Number(id.slice(8, 12)),
    companyType: { code: type, known: false, label: `Unknown code "${type}"`, ...(Object.hasOwn(COMPANY_TYPES, type) && { ...COMPANY_TYPES[type], known: true }) },
    registrationNumber: id.slice(15),
  };
}

/** Validates one identifier that has already been separated from its line. */
function validateOne(input, { year = new Date().getFullYear() } = {}) {
  const first = clean(input), second = compact(first.value);
  let id = second.value;
  const notes = [...first.notes, ...second.notes];
  const found = kindOf(id);
  let kind = found, problems;
  if (found === 'llpin') {
    if (/^[A-Z]{3}[0-9]{4}$/.test(id)) { id = `${id.slice(0, 3)}-${id.slice(3)}`; notes.push('We added the hyphen.'); }
    else if (/^[A-Z]{3}([A-Z0-9]{4}|[0-9]{1,8})$/.test(id)) id = `${id.slice(0, 3)}-${id.slice(3)}`;
    problems = checkLlpin(id);
  } else if (found === 'cin') problems = checkCin(id, year);
  else {
    kind = found === 'unknown' ? 'unknown' : 'other';
    problems = [found === 'fcrn' ? problem('fcrn') : found === 'unknown' ? problem('unreadable') : problem('otherId', [], { name: found })];
  }
  const status = statusOf(problems);
  const fields = status !== 'invalid' ? decode(kind, id) : null;

  // Offer O->0 / I->1 only if the corrected number then passes. Never applied for the user.
  let suggestion = null;
  const slips = problems.filter(p => p.code === 'letterForDigit').flatMap(p => p.positions);
  if (slips.length) {
    const chars = Array.from(id);
    for (const p of slips) chars[p - 1] = chars[p - 1] === 'O' ? '0' : '1';
    const fixed = chars.join('');
    if (validateOne(fixed, { year }).status !== 'invalid') suggestion = fixed;
  }
  // One main message first; the screen lists any further details under it.
  const headline = !problems.length ? null
    : problems.length === 1 || kind === 'llpin' ? problems[0].message
    : status === 'invalid' ? "This CIN isn't valid. Fix the highlighted characters:" : 'Please check these points:';
  return { id, kind, status, headline, problems, fields, suggestion, notes };
}

/** Validates a whole pasted list, merging duplicates into one row. */
function validateList(text, options = {}) {
  const lines = String(text).split(/\r\n|\r|\n|\u2028|\u2029/);
  const filled = lines.map((raw, i) => ({ raw, line: i + 1 })).filter(l => clean(l.raw).value !== '');
  const fail = (code, data) => ({ error: { code, message: MESSAGES[code](data) }, rows: [] });
  if (!filled.length) return fail('empty');
  if (filled.length > MAX_LINES) return fail('overLimit', { count: filled.length.toLocaleString('en-IN') });

  const rows = new Map();
  for (const { raw, line } of filled) {
    const { items, ignored } = splitLine(raw);
    for (const item of items) {
      const result = validateOne(item.value, options);
      const notes = [...new Set([...item.notes, ...result.notes])];
      if (ignored.length) notes.push(`Ignored other text: ${ignored.join(' ').slice(0, 80)}`);
      const seen = rows.get(result.id);
      if (seen) { seen.count++; seen.lines.push(line); }
      else rows.set(result.id, { ...result, notes, input: raw, lines: [line], count: 1 });
    }
  }
  return rows.size ? { error: null, rows: [...rows.values()] } : fail('empty');
}

// Spreadsheet cells starting = + - @ can run as formulas, so they are prefixed.
function toCsv(rows) {
  const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const head = ['Number', 'Status', 'Type', 'Listing', 'State or RoC', 'Year', 'Company type', 'Industry code', 'Registration number', 'Count', 'Lines', 'Problems', 'Notes'];
  const body = rows.map(r => { const f = r.fields || {}; return [r.id, STATUS_LABEL[r.status], f.entity, f.listing, f.region?.label, f.year,
    f.companyType?.label, f.industryCode, f.registrationNumber, r.count, r.lines.join(' '), r.problems.map(p => p.message).join(' '), r.notes.join(' ')]; });
  return [head, ...body].map(r => r.map(cell).join(',')).join('\r\n');
}
const STATUS_LABEL = { valid: 'Format valid', check: 'Check this', invalid: 'Invalid' };
global.Validator = { validateOne, validateList, toCsv, STATUS_LABEL, MESSAGES, MAX_LINES, DISCLAIMER };
})(globalThis);
