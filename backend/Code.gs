/**
 * Baby Shah name suggestions: a tiny backend that lives inside a Google Sheet.
 * Setup steps are in SETUP.md.
 *
 * To hide a name from the website, type "no" in its Show column.
 * To move a name, change its Rashi. You can also add rows by hand.
 *
 * @OnlyCurrentDoc
 */
const TAB = 'Suggestions';
const HEADERS = ['Time', 'Name', 'For', 'Rashi', 'Letter', 'Meaning', 'Suggested by', 'Show', 'Hearts'];
const RASHI_NAMES = ['Mesh', 'Vrushabh', 'Mithun', 'Kark', 'Sinh', 'Kanya', 'Tula', 'Vrushik', 'Dhanu', 'Makar', 'Kumbh', 'Meen'];
const MAX_ROWS = 2000;

// The website asks for the list of names.
function doGet() {
  const names = readRows_()
    .filter(function (r) { return r.name && !r.hidden; })
    .map(function (r) {
      return { name: r.name, for: r.for, rashi: r.rashi, letter: r.letter, meaning: r.meaning, by: r.by, hearts: r.hearts };
    });
  return json_({ ok: true, names: names });
}

// Someone sends a suggestion, or taps a heart.
function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return json_({ ok: true });  // hidden field that only bots fill in
  return p.action === 'heart' ? heart_(p) : suggest_(p);
}

// Adds a heart (on=1) or takes it back (on=0). Each device remembers its own hearts.
function heart_(p) {
  return withLock_(function () {
    const i = readRows_().findIndex(function (r) {
      return r.name.toLowerCase() === clean_(p.name, 40).toLowerCase() && r.for === for_(p.for) && !r.hidden;
    });
    if (i < 0) return { ok: false, error: 'That name is no longer on the list.' };
    const cell = sheet_().getRange(i + 2, HEADERS.indexOf('Hearts') + 1);
    const hearts = Math.max(0, (Number(cell.getValue()) || 0) + (p.on === '1' ? 1 : -1));
    cell.setValue(hearts);
    return { ok: true, hearts: hearts };
  });
}

function suggest_(p) {
  const name = clean_(p.name, 40);
  if (!/^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u.test(name)) {
    return json_({ ok: false, error: 'Please enter a name using letters only.' });
  }
  const who = ['Boy', 'Girl', 'Either'].indexOf(p.for) >= 0 ? p.for : '';
  if (!who) return json_({ ok: false, error: 'Please choose boy, girl or either.' });
  const rashi = RASHI_NAMES.indexOf(p.rashi) >= 0 ? p.rashi : '';
  const letter = /^[\u0900-\u097F]$/.test(p.letter || '') ? p.letter : '';

  return withLock_(function () {
    const rows = readRows_();
    if (rows.length >= MAX_ROWS) return { ok: false, error: 'The list is full.' };
    const same = rows.filter(function (r) { return r.name.toLowerCase() === name.toLowerCase(); });
    if (same.some(function (r) { return r.for === who || r.for === 'Either'; })) return { ok: true, duplicate: true };
    if (who === 'Either' && same.length) {
      // It was only for a boy or only for a girl: widen that row instead of listing the name twice.
      if (same.length === 1) sheet_().getRange(rows.indexOf(same[0]) + 2, HEADERS.indexOf('For') + 1).setValue('Either');
      return { ok: true, duplicate: true };
    }
    sheet_().appendRow([new Date(), name, who, rashi, letter, text_(p.meaning, 200), text_(p.by, 40), 'yes', 0]);
    return { ok: true };
  });
}

// One change at a time, so two people tapping together never lose a row or a heart.
function withLock_(work) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (err) {
    return json_({ ok: false, error: 'Lots of people are here right now. Please try again.' });
  }
  try {
    return json_(work());
  } finally {
    SpreadsheetApp.flush();
    lock.releaseLock();
  }
}

function sheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(TAB);
  if (!sheet) {
    sheet = book.insertSheet(TAB, 0);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#FCE7A0');
  }
  return sheet;
}

function readRows_() {
  return sheet_().getDataRange().getValues().slice(1).map(function (r) {
    const s = r.map(function (v) { return String(v).trim(); });
    return { name: s[1], for: for_(s[2]), rashi: s[3], letter: s[4], meaning: s[5], by: s[6], hidden: /^(no|n|hide)$/i.test(s[7]), hearts: Number(s[8]) || 0 };
  });
}

// Rows typed by hand may say "boy", "G" or "both".
function for_(value) {
  return /^(b|boys?|m|male)$/i.test(value) ? 'Boy' : /^(g|girls?|f|female)$/i.test(value) ? 'Girl' : 'Either';
}

// Also drops the invisible joiners some keyboards add inside Gujarati and Hindi letters.
function clean_(value, max) {
  return String(value || '').replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
}

// Stops typed text such as "=IMPORTXML(...)" from running as a formula in the sheet.
function text_(value, max) {
  const s = clean_(value, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
