export const findNearestSensor = (data, targetLat, targetLon) => {
  let nearest = null;
  let minDist = Infinity;

  for (const item of data) {
    const sensor = item?.sensordatavalues?.[0];
    if (!sensor?.lat || !sensor?.lon) continue;

    const dist = Math.hypot(
      parseFloat(sensor.lat) - targetLat,
      parseFloat(sensor.lon) - targetLon
    );

    if (dist < minDist) {
      minDist = dist;
      nearest = item;
    }
  }

  return nearest;
};