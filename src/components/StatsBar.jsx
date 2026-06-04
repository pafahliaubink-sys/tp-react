// Composant StatsBar - Statistiques en temps reel
// Demontre : props, rendu dynamique

function StatsBar({ totalUsers, filteredCount, apiCount, localCount }) {
  return (
    <div className="stats-row">
      <div className="stat-card">
        <div className="stat-card__label">Total utilisateurs</div>
        <div className="stat-card__value">{totalUsers}</div>
      </div>
      <div className="stat-card">
        <div className="stat-card__label">R&eacute;sultats filtr&eacute;s</div>
        <div className="stat-card__value">{filteredCount}</div>
      </div>
      <div className="stat-card">
        <div className="stat-card__label">Depuis l&apos;API</div>
        <div className="stat-card__value">{apiCount}</div>
      </div>
      <div className="stat-card">
        <div className="stat-card__label">Locaux</div>
        <div className="stat-card__value">{localCount}</div>
      </div>
    </div>
  )
}

export default StatsBar
