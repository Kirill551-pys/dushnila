export const StatusIndicator = ({ aqi }) => {
  if (aqi === null || aqi === undefined) {
    return <div className="status status-unknown">Нет данных</div>;
  }

  let text;
  if (aqi <= 100) {
    text = 'Все показатели в норме';
  } else if (aqi <= 150) {
    text = 'Повышено';
  } else {
    text = 'CO2 превышает норму';
  }

  return (
    <div>
      {text}
    </div>
  );
};