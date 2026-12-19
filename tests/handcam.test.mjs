// Kamera-Hilfen fürs Cajón. Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { homography, zoneOf, pickHit } from '../js/handcam.js';

test('homography bildet die vier Ecken auf das Einheitsquadrat ab, auch schräg', () => {
  const c = [[0.3, 0.2], [0.7, 0.25], [0.75, 0.8], [0.25, 0.75]];
  const m = homography(c);
  [[0, 0], [1, 0], [1, 1], [0, 1]].forEach((q, i) => m(c[i]).forEach((v, k) => assert.ok(Math.abs(v - q[k]) < 1e-9)));
  const mid = m([0.5, 0.5]);
  assert.ok(mid[0] > 0.3 && mid[0] < 0.7 && mid[1] > 0.3 && mid[1] < 0.7);
  assert.equal(homography([[0, 0], [0, 0], [0, 0], [0, 0]]), null);
});
test('zoneOf: Kante oben, Mitte, Rand, daneben', () => {
  assert.equal(zoneOf(0.5, 0.1), 'kante');
  assert.equal(zoneOf(0.5, 0.5), 'mitte');
  assert.equal(zoneOf(0.1, 0.9), 'rand');
  assert.equal(zoneOf(1.5, 0.5), 'daneben');
});
test('pickHit nimmt die Hand, die sich vor dem Anschlag bewegt hat', () => {
  const hand = (side, x, y) => ({ side, pts: Array.from({ length: 21 }, () => [x, y]) });
  const hist = [];
  for (let t = 0; t <= 200; t += 33) hist.push({ t, hands: [hand('L', 0.3, 0.5), hand('R', 0.7, 0.2 + t / 1000)] });
  const h = pickHit(hist, 190);
  assert.equal(h.side, 'R');
  assert.equal(pickHit(hist, 900), null);
});
