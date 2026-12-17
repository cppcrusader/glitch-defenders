// Applies course "steps" to code. Every step has one or more edits:
//   { insertAfter:  'anchor', code }   add code on the line(s) after the anchor
//   { insertBefore: 'anchor', code }   add code on the line(s) before the anchor
//   { replace: { from, to } }          swap exact text for other text
// An anchor/from must match EXACTLY ONE place in the current code, so a
// handout can never point at an ambiguous spot. Anchors may span lines.

export function normalize(s) {
  return s.replace(/\r\n/g, '\n');
}

function findOnce(text, needle, label) {
  const first = text.indexOf(needle);
  if (first < 0) throw new Error(`${label}: text not found:\n---\n${needle}\n---`);
  if (text.indexOf(needle, first + 1) >= 0) throw new Error(`${label}: text matches more than once:\n---\n${needle}\n---`);
  return first;
}

function lineStart(text, index) {
  return text.lastIndexOf('\n', index - 1) + 1;
}
const withNewline = (s) => (s.endsWith('\n') ? s : s + '\n');

export function applyEdit(text, edit, label = 'edit') {
  if (edit.insertAfter !== undefined) {
    if (edit.insertAfter.endsWith('\n')) throw new Error(label + ': anchor must not end with a newline');
    const i = findOnce(text, edit.insertAfter, label + ' insertAfter');
    const nl = text.indexOf('\n', i + edit.insertAfter.length);
    const at = nl < 0 ? text.length : nl + 1;
    const head = text.slice(0, at);
    return (head.endsWith('\n') ? head : head + '\n') + withNewline(edit.code) + text.slice(at);
  }
  if (edit.insertBefore !== undefined) {
    const i = findOnce(text, edit.insertBefore, label + ' insertBefore');
    const at = lineStart(text, i);
    return text.slice(0, at) + withNewline(edit.code) + text.slice(at);
  }
  if (edit.replace) {
    const i = findOnce(text, edit.replace.from, label + ' replace');
    return text.slice(0, i) + edit.replace.to + text.slice(i + edit.replace.from.length);
  }
  throw new Error(label + ': unknown edit type');
}

export function applyStep(text, step, label) {
  const edits = step.edits || [step.edit];
  return edits.reduce((t, e, k) => applyEdit(t, e, `${label} edit ${k + 1}`), text);
}

export function applyWeek(text, week) {
  return week.steps.reduce((t, step, i) => applyStep(t, step, `week ${week.n} step ${i + 1} (${step.id})`), text);
}
