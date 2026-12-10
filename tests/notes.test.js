/**
 * notes.test.js – Tests für das Notizfenster (notes-window.js): Speicherschlüssel und Lage im
 * sichtbaren Bereich.
 */
import { test, assertEqual } from './harness.js';
import { notesTextKey, fitNotesBox, NOTES_DEFAULT_SIZE, NOTES_MIN_SIZE } from '../js/ui/notes-window.js';

const NOTES = 'Notizfenster (notes-window.js)';
const PHONE = { left: 0, top: 0, width: 375, height: 667 };
const DESKTOP = { left: 0, top: 0, width: 1280, height: 800 };

test(NOTES, 'Text je Raum bzw. ohne Raum getrennt gespeichert', () => {
  assertEqual(notesTextKey('lokal'), 'dsa5.notizen.lokal');
  assertEqual(notesTextKey('raum-abc'), 'dsa5.notizen.raum-abc');
});

test(NOTES, 'Erstes Öffnen: Standardgröße unten rechts über der Tab-Leiste', () => {
  const box = fitNotesBox({}, DESKTOP);
  assertEqual(box.width, NOTES_DEFAULT_SIZE.width);
  assertEqual(box.height, NOTES_DEFAULT_SIZE.height);
  assertEqual(box.x, 1280 - 300 - 16);
  assertEqual(box.y, 800 - 240 - 78);
});

test(NOTES, 'Gespeicherte Lage bleibt, solange sie auf den Bildschirm passt', () => {
  assertEqual(fitNotesBox({ x: 100, y: 50, width: 400, height: 300 }, DESKTOP), {
    x: 100,
    y: 50,
    width: 400,
    height: 300,
  });
});

test(NOTES, 'Außerhalb des Bildschirms: zurück an den Rand (8 px Abstand)', () => {
  assertEqual(fitNotesBox({ x: -50, y: -20, width: 300, height: 240 }, DESKTOP), {
    x: 8,
    y: 8,
    width: 300,
    height: 240,
  });
  const box = fitNotesBox({ x: 5000, y: 5000, width: 300, height: 240 }, DESKTOP);
  assertEqual([box.x, box.y], [1280 - 300 - 8, 800 - 240 - 8]);
});

test(NOTES, 'Zu groß fürs Handy: schrumpft auf die Bildschirmbreite, nie unter die Mindestgröße', () => {
  const box = fitNotesBox({ x: 0, y: 0, width: 900, height: 2000 }, PHONE);
  assertEqual([box.width, box.height], [375 - 16, 667 - 16]);
  const tiny = fitNotesBox({ width: 10, height: 10 }, DESKTOP);
  assertEqual([tiny.width, tiny.height], [NOTES_MIN_SIZE.width, NOTES_MIN_SIZE.height]);
});

test(NOTES, 'Tastatur eingeblendet: Fenster rückt in den sichtbaren Bereich', () => {
  const keyboardOpen = { left: 0, top: 0, width: 375, height: 350 };
  const box = fitNotesBox({ x: 40, y: 400, width: 300, height: 240 }, keyboardOpen);
  assertEqual([box.x, box.y], [40, 350 - 240 - 8]);
  // Herausgezoomter bzw. verschobener sichtbarer Bereich (iPhone): Versatz zählt mit
  const scrolled = fitNotesBox(
    { x: 40, y: 0, width: 300, height: 240 },
    { left: 0, top: 120, width: 375, height: 350 },
  );
  assertEqual(scrolled.y, 128);
});

test(NOTES, 'Eingeklappt zählt nur die Kopfzeile – darf weiter nach unten', () => {
  const box = fitNotesBox({ x: 40, y: 780, width: 300, height: 240 }, DESKTOP, { collapsed: true, headerHeight: 48 });
  assertEqual(box.y, 800 - 48 - 8);
  assertEqual(box.height, 240, 'aufgeklappt kommt die alte Höhe zurück');
});

test(NOTES, 'Unsinnige gespeicherte Werte: Standard statt NaN', () => {
  const box = fitNotesBox({ x: 'a', y: null, width: NaN, height: undefined }, DESKTOP);
  assertEqual(box, fitNotesBox({}, DESKTOP));
});
