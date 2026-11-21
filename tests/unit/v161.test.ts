import { describe, expect, test } from 'vitest';
import { exportFileName } from '../../src/core/download';

describe('V1.6.1 — export daté', () => {
  test('EXG-091 · le nom du fichier d’export porte la date au format AAAA.MM.JJ avant l’extension', () => {
    expect(exportFileName(new Date(2026, 10, 21, 9, 30))).toBe('filactu-abonnements-2026.11.21.opml');
  });

  test('EXG-091 · mois et jour sur deux chiffres, date locale de l’appareil', () => {
    expect(exportFileName(new Date(2027, 0, 5, 0, 0))).toBe('filactu-abonnements-2027.01.05.opml');
    expect(exportFileName(new Date(2026, 11, 31, 23, 59))).toBe('filactu-abonnements-2026.12.31.opml');
  });
});
