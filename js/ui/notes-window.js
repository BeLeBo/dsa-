/**
 * notes-window.js – Kleines Notizfenster, das über allem schwebt (auch über der Karte im Vollbild).
 *
 *  - Öffnen und Schließen über das Menü; das Fenster bleibt offen, während man weiterspielt.
 *  - Kopfzeile ziehen verschiebt es, die Ecke unten rechts ändert die Größe, ▾ klappt es ein.
 *  - Der Text wird nur auf diesem Gerät gespeichert – je Raum bzw. für „Ohne Raum“ getrennt.
 *    Niemand sonst sieht ihn (auch nicht der Meister).
 *  - Lage, Größe und ob es offen ist, merkt sich das Gerät (für alle Räume gleich).
 */
import { h, icon, ICONS } from './dom.js';
import { readJson, writeJson } from '../storage.js';

const WINDOW_KEY = 'dsa5.ui.notizfenster';
const TEXT_KEY_PREFIX = 'dsa5.notizen.';
const SAVE_DELAY_MS = 400;

export const NOTES_DEFAULT_SIZE = Object.freeze({ width: 300, height: 240 });
export const NOTES_MIN_SIZE = Object.freeze({ width: 200, height: 140 });
/** Abstand zum Bildschirmrand. */
const MARGIN = 8;
/** Platz für die Tab-Leiste unten, wenn das Fenster zum ersten Mal aufgeht. */
const DEFAULT_BOTTOM_GAP = 62 + 16;

/** Speicherschlüssel für den Text: „raum-<id>“ bzw. „lokal“. */
export function notesTextKey(scope) {
  return `${TEXT_KEY_PREFIX}${scope}`;
}

const finite = (value) => typeof value === 'number' && Number.isFinite(value);

/**
 * Lage und Größe so anpassen, dass das Fenster ganz im sichtbaren Bereich liegt (bei zu kleinem
 * Bildschirm wird es kleiner). Ohne gespeicherte Lage: unten rechts über der Tab-Leiste.
 * @param {{ x?, y?, width?, height? }} box  gespeicherte Werte (dürfen fehlen oder unsinnig sein)
 * @param {{ left, top, width, height }} viewport  sichtbarer Bereich
 * @param {{ collapsed?: boolean, headerHeight?: number }} [options]  eingeklappt: nur die Kopfzeile zählt
 * @returns {{ x, y, width, height }}
 */
export function fitNotesBox(box, viewport, { collapsed = false, headerHeight = 48 } = {}) {
  const maxWidth = Math.max(viewport.width - 2 * MARGIN, 0);
  const maxHeight = Math.max(viewport.height - 2 * MARGIN, 0);
  const width = Math.min(
    Math.max(finite(box?.width) ? box.width : NOTES_DEFAULT_SIZE.width, NOTES_MIN_SIZE.width),
    maxWidth,
  );
  const height = Math.min(
    Math.max(finite(box?.height) ? box.height : NOTES_DEFAULT_SIZE.height, NOTES_MIN_SIZE.height),
    maxHeight,
  );
  const shownHeight = collapsed ? Math.min(headerHeight, maxHeight) : height;
  const x = finite(box?.x) ? box.x : viewport.left + viewport.width - width - 2 * MARGIN;
  const y = finite(box?.y) ? box.y : viewport.top + viewport.height - shownHeight - DEFAULT_BOTTOM_GAP;
  const minX = viewport.left + MARGIN;
  const minY = viewport.top + MARGIN;
  return {
    x: Math.round(Math.min(Math.max(x, minX), Math.max(viewport.left + viewport.width - width - MARGIN, minX))),
    y: Math.round(Math.min(Math.max(y, minY), Math.max(viewport.top + viewport.height - shownHeight - MARGIN, minY))),
    width: Math.round(width),
    height: Math.round(height),
  };
}

/** Sichtbarer Bereich – mit eingeblendeter Bildschirmtastatur kleiner als das Fenster. */
function visibleViewport() {
  const visual = window.visualViewport;
  if (visual) return { left: visual.offsetLeft, top: visual.offsetTop, width: visual.width, height: visual.height };
  return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
}

/**
 * Baut das Notizfenster (anfangs so, wie es zuletzt war: offen oder zu).
 * @param {object} options
 * @param {string} options.scope  wessen Notizen: „raum-<id>“ oder „lokal“
 * @returns {{ open(): void, close(): void, toggle(): void, isOpen(): boolean }}
 */
export function createNotesWindow({ scope }) {
  const textKey = notesTextKey(scope);
  const stored = readJson(WINDOW_KEY, null);
  /** Gewünschte Lage und Größe (wie zuletzt gezogen); angezeigt wird sie an den Bildschirm angepasst. */
  const state = {
    open: stored?.open === true,
    collapsed: stored?.collapsed === true,
    box: { x: stored?.x, y: stored?.y, width: stored?.width, height: stored?.height },
  };
  let saveTimer = null;

  const text = h('textarea', {
    class: 'notes-text',
    'aria-label': 'Notizen',
    placeholder: 'Namen, Hinweise, offene Fragen … – nur auf diesem Gerät gespeichert, niemand sonst sieht sie.',
    spellcheck: 'true',
    value: String(readJson(textKey, '') ?? ''),
    oninput: () => scheduleSave(),
    onblur: () => saveText(),
  });
  const warning = h(
    'p',
    { class: 'notes-warning', hidden: true, role: 'status' },
    'Nicht gespeichert – der Browser erlaubt kein Speichern (privater Modus oder Speicher voll).',
  );
  const collapseButton = h(
    'button',
    {
      type: 'button',
      class: 'icon-button notes-collapse',
      onclick: () => setCollapsed(!state.collapsed),
    },
    icon(ICONS.chevronDown),
  );
  const header = h(
    'div',
    { class: 'notes-header' },
    icon(ICONS.notes),
    h('h2', { class: 'notes-title', id: 'notes-title' }, 'Notizen'),
    collapseButton,
    h(
      'button',
      { type: 'button', class: 'icon-button', 'aria-label': 'Notizen schließen', title: 'Schließen', onclick: close },
      icon(ICONS.close),
    ),
  );
  const grip = h('div', { class: 'notes-grip', 'aria-hidden': 'true', title: 'Größe ändern' });
  const element = h(
    'section',
    { class: 'notes-window', role: 'dialog', 'aria-labelledby': 'notes-title', hidden: true },
    header,
    h('div', { class: 'notes-body' }, text, warning),
    grip,
  );
  document.body.append(element);

  // ---------- Text speichern ----------

  function saveText() {
    clearTimeout(saveTimer);
    saveTimer = null;
    warning.hidden = writeJson(textKey, text.value);
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveText, SAVE_DELAY_MS);
  }

  // Beim Verlassen oder Wechseln der App sofort speichern.
  window.addEventListener('pagehide', () => saveTimer && saveText());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && saveTimer) saveText();
  });
  // In einem zweiten Tab desselben Browsers geändert: übernehmen, solange hier niemand tippt.
  window.addEventListener('storage', (event) => {
    if (event.key !== textKey || document.activeElement === text || saveTimer) return;
    text.value = String(readJson(textKey, '') ?? '');
  });

  // ---------- Lage, Größe, Zustand ----------

  function rememberWindow() {
    writeJson(WINDOW_KEY, { open: state.open, collapsed: state.collapsed, ...state.box });
  }

  /** Zeigt das Fenster an der gewünschten Stelle – passend zum gerade sichtbaren Bereich. */
  function layout() {
    if (!state.open) return;
    const fitted = fitNotesBox(state.box, visibleViewport(), {
      collapsed: state.collapsed,
      headerHeight: header.offsetHeight || 48,
    });
    element.style.left = `${fitted.x}px`;
    element.style.top = `${fitted.y}px`;
    element.style.width = `${fitted.width}px`;
    element.style.height = state.collapsed ? '' : `${fitted.height}px`;
    return fitted;
  }

  function showCollapsed() {
    element.classList.toggle('is-collapsed', state.collapsed);
    collapseButton.setAttribute('aria-expanded', String(!state.collapsed));
    collapseButton.setAttribute('aria-label', state.collapsed ? 'Notizen aufklappen' : 'Notizen einklappen');
    collapseButton.title = state.collapsed ? 'Aufklappen' : 'Einklappen';
  }

  function setCollapsed(collapsed) {
    state.collapsed = collapsed;
    showCollapsed();
    layout();
    rememberWindow();
    if (!collapsed) text.focus({ preventScroll: true });
  }

  function open() {
    state.open = true;
    element.hidden = false;
    setCollapsed(false);
  }

  function close() {
    if (saveTimer) saveText();
    state.open = false;
    element.hidden = true;
    rememberWindow();
  }

  /**
   * Ziehen mit Finger oder Maus: an der Kopfzeile verschieben, an der Ecke die Größe ändern.
   * Die neue Lage wird erst beim Loslassen gespeichert.
   */
  function startDrag(event, apply) {
    if (event.button !== 0) return;
    event.preventDefault();
    const start = { x: event.clientX, y: event.clientY, box: layout() };
    const target = event.currentTarget;
    target.setPointerCapture(event.pointerId);
    element.classList.add('is-dragging');
    const move = (moveEvent) => {
      apply(start.box, moveEvent.clientX - start.x, moveEvent.clientY - start.y);
      layout();
    };
    const end = () => {
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerup', end);
      target.removeEventListener('pointercancel', end);
      element.classList.remove('is-dragging');
      state.box = layout(); // so, wie es jetzt zu sehen ist
      rememberWindow();
    };
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerup', end);
    target.addEventListener('pointercancel', end);
  }

  header.addEventListener('pointerdown', (event) => {
    if (event.target.closest('button')) return; // Knöpfe in der Kopfzeile bleiben Knöpfe
    startDrag(event, (box, dx, dy) => {
      state.box = { ...box, x: box.x + dx, y: box.y + dy };
    });
  });
  grip.addEventListener('pointerdown', (event) => {
    startDrag(event, (box, dx, dy) => {
      state.box = { ...box, width: box.width + dx, height: box.height + dy };
    });
  });
  // Doppelt auf die Kopfzeile tippen klappt ein und aus.
  header.addEventListener('dblclick', (event) => {
    if (!event.target.closest('button')) setCollapsed(!state.collapsed);
  });

  // Bildschirm gedreht, Fenster verkleinert oder Tastatur eingeblendet: im sichtbaren Bereich halten.
  window.addEventListener('resize', layout);
  window.visualViewport?.addEventListener('resize', layout);
  window.visualViewport?.addEventListener('scroll', layout);

  // War es beim letzten Mal offen, steht es gleich wieder da (ohne die Tastatur aufzurufen).
  showCollapsed();
  if (state.open) {
    element.hidden = false;
    layout();
  }

  return {
    open,
    close,
    toggle: () => (state.open ? close() : open()),
    isOpen: () => state.open,
  };
}
