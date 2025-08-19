import { useState, useEffect } from 'react';
import axios from 'axios';
import { findNearestSensor } from '../utils/sensorUtils';
import { calculateAqiFromPm25 } from '../utils/aqiCalculator';

const SAMARA_LAT = 53.1959;
const SAMARA_LON = 50.1000;

export const useAirQuality = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //  Вспомогательные функции 
  const processWaqiData = (d) => {
    const aqi = d.aqi || null;
    const lastUpdate = new Date(d.time?.s).getTime() || Date.now();

    const pm25 = d.iaqi?.pm25?.v || null;
    const temp = d.iaqi?.t?.v || null;
    const pm10 = d.iaqi?.pm10?.v || null;
    const humidity = d.iaqi?.h?.v || null;

    return { aqi, pm25, temp, pm10, humidity, lastUpdate };
  };

  const processSensorCommunityData = (sensor) => {
    const values = {};
    for (const v of sensor.sensordatavalues) {
      values[v.value_type] = parseFloat(v.value);
    }

    const pm25 = values['P2'] || null;
    const temp = values['temperature'] || null;
    const pm10 = values['P1'] || null;
    const humidity = values['humidity'] || null;

    let aqi = null;
    if (pm25 !== null) {
      aqi = calculateAqiFromPm25(pm25);
    }

    return {
      aqi,
      pm25,
      temp,
      pm10,
      humidity,
      lastUpdate: sensor.timestamp ? new Date(sensor.timestamp).getTime() : Date.now(),
    };
  };

  //  Основная функция загрузки
  const fetchData = async () => {
    setLoading(true);
    setError(null);

    //  WAQI
    try {
      const waqiRes = await axios.get(
        `${import.meta.env.VITE_WAQI_URL}?token=${import.meta.env.VITE_WAQI_TOKEN}`
      );

      const payload = waqiRes.data;
      if (payload.status === 'ok') {
        setData(processWaqiData(payload.data));
        setLoading(false);
        return;
      }
    } catch (err) {
      console.warn('WAQI failed:', err.message);
    }

    //  Sensor.Community
    try {
      const sensorRes = await axios.get(import.meta.env.VITE_SENSOR_COMMUNITY_URL);
      const sensorData = sensorRes.data;

      const nearest = findNearestSensor(sensorData, SAMARA_LAT, SAMARA_LON);
      if (nearest) {
        setData(processSensorCommunityData(nearest));
        setLoading(false);
        return;
      }
    } catch (err) {
      console.warn('Sensor.Community failed:', err.message);
    }

    //  Fallback
    try {
      const fallbackRes = await axios.get('/sample.json');
      setData(processWaqiData(fallbackRes.data));
      setLoading(false);
      return;
    } catch (err) {
      setError('Не удалось загрузить данные');
      setLoading(false);
    }
  };

  //  useEffect после всех функций
  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  //  Возвращаем данные
  return { data, loading, error, refetch: fetchData };
};