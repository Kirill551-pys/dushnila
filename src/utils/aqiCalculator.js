export const calculateAqiFromPm25 = (pm25) => {
  if (pm25 < 0 || isNaN(pm25)) return null;

  const breakpoints = [
    { c: [0.0, 12.0], i: [0, 50] },
    { c: [12.1, 35.4], i: [51, 100] },
    { c: [35.5, 55.4], i: [101, 150] },
    { c: [55.5, 150.4], i: [151, 200] },
    { c: [150.5, 250.4], i: [201, 300] },
    { c: [250.5, 350.4], i: [301, 400] },
    { c: [350.5, 500.4], i: [401, 500] },
  ];

  for (const bp of breakpoints) {
    if (pm25 >= bp.c[0] && pm25 <= bp.c[1]) {
      const [cLow, cHigh] = bp.c;
      const [iLow, iHigh] = bp.i;
      return Math.round(((iHigh - iLow) / (cHigh - cLow)) * (pm25 - cLow) + iLow);
    }
  }

  return 500; 
};