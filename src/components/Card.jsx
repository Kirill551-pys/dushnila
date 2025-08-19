const formatTimeAgo = (timestamp) => {
  const diff = Math.floor((Date.now() - timestamp) / 60000); // мин
  if (diff < 1) return 'только что';
  if (diff === 1) return '1 мин назад';
  return `${diff} мин назад`;
};





export const Card = ({ title, subtitle, value, unit, timestamp, className = '', style }) => {
  const timeAgo = timestamp ? formatTimeAgo(timestamp) : null;


  return (
    <div className={`card ${className}` .trim()} style={style} >
      <h3>{title}</h3>
      {subtitle && <p className="subtitle">{subtitle}</p>}
      {value !== null ? (
        <>
          <p className="value">
            {value} <span className="unit">{unit}</span>
          </p>
          {timeAgo && <small>обновлено {timeAgo}</small>}
        </>
      ) : (
        <p>Нет данных</p>
      )}
    </div>
  );
};
