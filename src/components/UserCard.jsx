// Partie 4 - Composant UserCard avec props
// Demontre : props, composant reutilisable, rendu conditionnel

import PropTypes from 'prop-types'

const COLORS = [
  { bg: '#E6F1FB', color: '#0C447C' },
  { bg: '#E1F5EE', color: '#085041' },
  { bg: '#FAEEDA', color: '#633806' },
  { bg: '#FBEAF0', color: '#72243E' },
  { bg: '#EAF3DE', color: '#27500A' },
  { bg: '#FAECE7', color: '#712B13' },
  { bg: '#EEEDFE', color: '#3C3489' },
  { bg: '#FCEBEB', color: '#791F1F' },
  { bg: '#F1EFE8', color: '#444441' },
  { bg: '#E6F1FB', color: '#185FA5' },
]

function getInitials(name) {
  return name
    .split(' ')
    .map((word) => word[0] || '')
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// Props : id, name, email, city, phone, colorIndex, isLocal, onDelete
function UserCard({ id, name, email, city, phone, colorIndex = 0, isLocal = false, onDelete }) {
  const color = COLORS[colorIndex % COLORS.length]

  return (
    <div
      className="user-card"
      style={{ '--card-color': color.bg, '--card-accent': color.color }}
    >
      {/* Avatar + nom */}
      <div className="user-card__top">
        <div className="avatar" style={{ background: color.bg, color: color.color }}>
          {getInitials(name)}
        </div>
        <div>
          <div className="user-card__name">{name}</div>
        </div>
      </div>

      {/* Infos */}
      <div className="user-card__info">
        {email && <span>Email : {email}</span>}
        {city && <span>Ville : {city}</span>}
        {phone && <span>T&eacute;l. : {phone}</span>}
      </div>

      {/* Footer */}
      <div className="user-card__footer">
        <span className={`badge ${isLocal ? 'badge--local' : 'badge--api'}`}>
          {isLocal ? 'Local' : 'API'}
        </span>

        {/* Rendu conditionnel : bouton supprimer seulement pour les utilisateurs locaux */}
        {isLocal && onDelete && (
          <button className="btn-danger" onClick={() => onDelete(id)}>
            Supprimer
          </button>
        )}
      </div>
    </div>
  )
}

UserCard.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  name: PropTypes.string.isRequired,
  email: PropTypes.string,
  city: PropTypes.string,
  phone: PropTypes.string,
  colorIndex: PropTypes.number,
  isLocal: PropTypes.bool,
  onDelete: PropTypes.func
}

export default UserCard
