/**
 * run.js – Lädt alle Testdateien, führt sie aus und zeigt die Ergebnisse an.
 */
import { runTests, renderResults } from './harness.js';
import './rules.test.js';
import './sheet.test.js';
import './sync.test.js';
import './combat.test.js';
import './map.test.js';
import './optolith.test.js';
import './check-search.test.js';
import './map-editor.test.js';
import './detail.test.js';
import './draw-tools.test.js';
import './notes.test.js';

const results = await runTests();
window.testResults = results;
renderResults(results, document.getElementById('results'), document.getElementById('summary'));
