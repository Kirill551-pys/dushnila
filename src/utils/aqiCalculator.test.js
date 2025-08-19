import { calculateAqiFromPm25 } from './aqiCalculator';

test('PM2.5 0 → AQI 0', () => {
  expect(calculateAqiFromPm25(0)).toBe(0);
});

test('PM2.5 12 → AQI 50', () => {
  expect(calculateAqiFromPm25(12)).toBe(50);
});

test('PM2.5 24 → AQI ~75', () => {
  const result = calculateAqiFromPm25(24);
  expect(result).toBeGreaterThanOrEqual(70);
  expect(result).toBeLessThanOrEqual(80);
});

test('PM2.5 40 → AQI 101–150', () => {
  const result = calculateAqiFromPm25(40);
  expect(result).toBeGreaterThanOrEqual(101);
  expect(result).toBeLessThanOrEqual(150);
});