import "./StatCard.css";

function StatCard({ titulo, valor, descripcion, icono }) {
  return (
    <div className="stat-card-custom">
      <div className="stat-icon">{icono}</div>

      <div>
        <p>{titulo}</p>
        <h2>{valor}</h2>
        <span>{descripcion}</span>
      </div>
    </div>
  );
}

export default StatCard;