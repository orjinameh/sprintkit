export const PRE_REVEAL_MARKER = 'No pre-released problem statements.';

export function isBoilerplate(text) {
  return typeof text === 'string' && text.includes(PRE_REVEAL_MARKER);
}

export function unique(candidates) {
  const seen = new Set();
  return candidates.filter(({ text }) => {
    const normalized = text.replace(/\s+/g, ' ').trim().slice(0, 400);
    if (seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });
}

export function escapeTable(text) {
  return String(text).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').slice(0, 4000);
}
