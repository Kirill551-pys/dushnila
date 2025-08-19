import { useAirQuality } from './hooks/useAirQuality';
import { Card } from './components/Card';
import { StatusIndicator } from './components/StatusIndicator';
import { LoadingSpinner } from './components/LoadingSpinner';

export default function App() {
  const { data, loading, error, refetch } = useAirQuality();

  if (loading) return <LoadingSpinner />;
  if (error)
    return (
      <div className="error">
        <p>{error}</p>
        <button onClick={refetch}>Повторить</button>
      </div>
    );

  const { aqi, pm25, temp, pm10, humidity, lastUpdate } = data;

  const aqiLevel = aqi <= 100 ? 'good' : aqi <= 150 ? 'moderate' : 'unhealthy';

  const getGradient = () => {
    if (aqi <= 100) {
      return 'linear-gradient(125.57deg, rgba(255, 255, 255, 0) 0%, rgba(0, 255, 87, 0.6) 100%)';
    } else if (aqi <= 150) {
      return 'linear-gradient(125.57deg, rgba(255, 255, 255, 0) 0%, rgba(255, 193, 7, 0.6) 100%)';
    } else {
      return 'linear-gradient(125.57deg, rgba(255, 255, 255, 0) 0%, rgba(255, 138, 122, 0.6) 100%)';
    }
  };

  const getStatusText = () => {
    if (aqi <= 100) return 'Душнила доволен вами';
    if (aqi <= 150) return 'Душнила напряжён';
    return 'Душнила недоволен вами';
  };

  const getStatusIcon = () => {
    if (aqi <= 100) return '😊';
    if (aqi <= 150) return '😐';
    return '😡';
  };

  // Вторичный показатель: приоритет PM2.5 → temp → pm10 → humidity
  const secondary = [
    { key: 'pm25', label: 'PM2.5 ', subtitle: 'Загрязнение воздуха', value: pm25, unit: 'µg/m³' },
    { key: 'temp', label: 'Температура', value: temp, unit: '°C' },
    { key: 'pm10', label: 'PM10',  value: pm10, unit: 'µg/m³' },
    { key: 'humidity', label: 'Влажность',subtitle: 'Загрязнение воздуха', value: humidity, unit: '%' },
  ].find((item) => item.value !== null);

  return (
    <div className="app">
      <header className="heading">
        <h1 className="header-text">Душнила</h1>
      </header>

      <main className="content">
        <div className={`status-container status-${aqiLevel}`}>
          <p className="content-headline">
            <span className="text">{getStatusText()}</span>
             <span className="icon">{getStatusIcon()}</span>{' '}
          </p>
          <StatusIndicator className="text-comment" aqi={aqi} />
          <button 
            onClick={refetch} 
            aria-label="Обновить данные"
            className="refresh-btn icon-only-btn"
            >
            <img src="/icons/button.svg" alt="Обновить данные" className="update-icon" />
          </button>
        </div>
        {secondary && (
          <Card
            title={secondary.label}
            subtitle={secondary.subtitle}
            value={secondary.value}
            unit={secondary.unit}
            timestamp={lastUpdate}
            style={{background: getGradient()}}
            className="secondary-card"
          />
        )}

        <div className="content-history">
          <p className='text-history'>Дней без душноты 2</p>
          <button className='button-history'>
            <p className='text-button'>История</p>
            <div className='vector-container'>
              <img src="./public/icons/Vector.svg" alt="Поворот" className='vector' />
            </div>
          </button>
        </div>
        <div className='icon-container'>
          <img src="./public/icons/Logo.svg" alt="Logo" className='logo'/>  
         </div>
      </main>
    </div>
  );
}