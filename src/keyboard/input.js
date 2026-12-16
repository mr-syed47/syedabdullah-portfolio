// Ported from Naresh Khatri's 3d-portfolio, src/components/keyboard/input.ts (MIT License).
const PHYSICAL_ROWS = [
  [..."1234567890"].map((key) => `Digit${key}`),
  ...["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"].map((row) => [...row].map((key) => `Key${key}`)),
];

/** Rendered grid -> physical rows, bottom-aligned so the last rendered row is always Z-row. */
export function defaultShortcut(index, columns, total) {
  const rows = Math.ceil(total / columns);
  const row = PHYSICAL_ROWS.length - rows + Math.floor(index / columns);
  return PHYSICAL_ROWS[row]?.[index % columns];
}

/** A key stays down until every input holding it has released. */
export function createKeyInput(keys, columns) {
  const listeners = new Set();
  const onChange = (key, pressed) => listeners.forEach((listener) => listener(key, pressed));
  const byId = new Map(keys.map((key) => [key.id, key]));
  const heldBySource = new Map();
  const held = new Map();
  const shortcuts = new Map();
  keys.forEach((key, index) => {
    const code = key.skill.shortcut ?? defaultShortcut(index, columns, keys.length);
    if (code) shortcuts.set(code, key);
  });
  const release = (source, id) => {
    const current = heldBySource.get(source);
    if (!current || (id !== undefined && current !== id)) return;
    heldBySource.delete(source);
    const sources = held.get(current);
    sources?.delete(source);
    if (sources?.size === 0) { held.delete(current); onChange(byId.get(current), false); }
  };
  const press = (source, id) => {
    if (!byId.has(id)) return;
    if (heldBySource.get(source) === id) return;
    release(source);
    heldBySource.set(source, id);
    const sources = held.get(id) ?? new Set();
    const wasUp = sources.size === 0;
    sources.add(source);
    held.set(id, sources);
    if (wasUp) onChange(byId.get(id), true);
  };
  const releaseAll = () => { for (const source of [...heldBySource.keys()]) release(source); };
  return {
    shortcuts, press, release, releaseAll,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
  };
}

export const isTypingTarget = (target) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
