const STORAGE_KEY = 'int335_p24_saved_checks_v2';

export function loadSavedChecks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCheckToHistory(evaluation) {
  const list = loadSavedChecks();
  const entry = {
    ...evaluation,
    updatedAt: new Date().toISOString(),
  };
  const existingIndex = list.findIndex((item) => item.id === entry.id);
  const nextList =
    existingIndex >= 0
      ? list.map((item, idx) => (idx === existingIndex ? entry : item))
      : [entry, ...list];

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return nextList;
}

export function deleteCheckFromHistory(id) {
  const list = loadSavedChecks();
  const nextList = list.filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
  } catch {
    // Ignore storage errors gracefully
  }
  return nextList;
}
