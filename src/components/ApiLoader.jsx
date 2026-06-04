// Partie 7 - Appels API avec useEffect
// Demontre : useEffect, fetch, Promise, loading state, gestion erreurs

import UserCard from './UserCard'
import PropTypes from 'prop-types'

function ApiLoader({ users, loading, error, loaded, apiUrl, onReload }) {
  return (
    <div>
      {/* Infos API */}
      <div className="panel">
        <div className="panel__title">Source de donn&eacute;es</div>
        <p style={{ fontSize: 13, color: '#6b6b67', marginBottom: 12 }}>
          URL : <code>{apiUrl}</code>
        </p>

        {error && <div className="msg msg--error">{error}</div>}

        <button className="btn-primary" onClick={onReload} disabled={loading}>
          {loading ? 'Chargement...' : loaded ? 'Recharger' : "Charger depuis l'API"}
        </button>
      </div>

      {/* Etat de chargement */}
      {loading && (
        <div className="panel loading-state">
          <div className="loading-spinner" />
          <p>R&eacute;cup&eacute;ration des donn&eacute;es...</p>
        </div>
      )}

      {/* Resultats */}
      {!loading && users.length > 0 && (
        <div className="panel">
          <div className="panel__title">Utilisateurs API ({users.length})</div>
          <div className="user-grid">
            {users.map((user, index) => (
              <UserCard
                key={user.id || `api-${index}`}
                name={user.name}
                email={user.email}
                city={user.city}
                phone={user.phone}
                colorIndex={index + 3}
                isLocal={false}
              />
            ))}
          </div>
        </div>
      )}

      {/* API indisponible / vide */}
      {!loading && loaded && users.length === 0 && !error && (
        <div className="panel">
          <div className="empty-state">Aucune donn&eacute;e re&ccedil;ue de l&apos;API.</div>
        </div>
      )}
    </div>
  )
}

ApiLoader.propTypes = {
  users: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
  loaded: PropTypes.bool,
  apiUrl: PropTypes.string,
  onReload: PropTypes.func
}

export default ApiLoader
