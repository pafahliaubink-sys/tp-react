// Partie 6, 7 & 8 - Liste dynamique + API + recherche
// Demontre : useState, localStorage, tableaux, map(), filter(), spread operator

import { useEffect, useMemo, useState } from 'react'
import StatsBar from './StatsBar'
import UserCard from './UserCard'

const LOCAL_STORAGE_KEY = 'mini-user-manager-local-users'
const PAGE_SIZE = 6

const DEFAULT_USERS = [
  {
    id: 'local-ali',
    name: 'Ali Hassan',
    email: 'ali@email.com',
    city: "N'Djamena",
    phone: '+235 66 10 20 30',
  },
  {
    id: 'local-sara',
    name: 'Sara Mahamat',
    email: 'sara@email.com',
    city: 'Moundou',
    phone: '+235 99 40 50 60',
  },
]

function readSavedUsers() {
  const savedUsers = localStorage.getItem(LOCAL_STORAGE_KEY)
  if (!savedUsers) return DEFAULT_USERS

  try {
    const parsedUsers = JSON.parse(savedUsers)
    return Array.isArray(parsedUsers) ? parsedUsers : DEFAULT_USERS
  } catch {
    return DEFAULT_USERS
  }
}

function UserList({ apiUsers = [], apiLoading = false, apiError = '', onReloadApi }) {
  // State : liste des utilisateurs locaux
  const [localUsers, setLocalUsers] = useState(readSavedUsers)

  // Regroupement du state du formulaire
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: '',
    phone: ''
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('none')
  const [currentPage, setCurrentPage] = useState(1)

  // Tous les utilisateurs combines
  const allUsers = useMemo(
    () => [
      ...localUsers.map((user) => ({ ...user, isLocal: true })),
      ...apiUsers.map((user) => ({ ...user, isLocal: false })),
    ],
    [apiUsers, localUsers],
  )

  // Filtrage temps reel (Partie 8)
  const filtered = useMemo(() => {
    return allUsers
      .filter((user) => {
        if (!searchQuery.trim()) return true

        const query = searchQuery.toLowerCase()
        return (
          user.name.toLowerCase().includes(query) ||
          (user.email || '').toLowerCase().includes(query) ||
          (user.city || '').toLowerCase().includes(query) ||
          (user.phone || '').toLowerCase().includes(query)
        )
      })
      .sort((a, b) => {
        if (sortBy === 'alpha') return a.name.localeCompare(b.name)
        if (sortBy === 'alpha-desc') return b.name.localeCompare(a.name)
        if (sortBy === 'source') return Number(b.isLocal) - Number(a.isLocal)
        return 0
      })
  }, [allUsers, searchQuery, sortBy])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageUsers = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localUsers))
  }, [localUsers])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, sortBy, apiUsers.length, localUsers.length])

  useEffect(() => {
    if (currentPage > pageCount) setCurrentPage(pageCount)
  }, [currentPage, pageCount])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // Ajouter un utilisateur
  const handleAdd = () => {
    const { name, email, city, phone } = formData
    const trimmedName = name.trim()

    setError('')
    setSuccess('')

    // Validation
    if (!name) {
      setError('Le nom est obligatoire.')
      return
    }

    // Anti-doublons
    const allNames = allUsers.map((user) => user.name.toLowerCase())
    if (allNames.includes(trimmedName.toLowerCase())) {
      setError('Cet utilisateur existe d\u00e9j\u00e0.')
      return
    }

    // Spread operator : creer un nouveau tableau sans muter l'ancien
    const newUser = {
      id: `local-${Date.now()}`,
      name: trimmedName,
      email: email.trim(),
      city: city.trim(),
      phone: phone.trim(),
    }

    setLocalUsers([
      ...localUsers,
      newUser
    ])
    setSuccess(`"${trimmedName}" a \u00e9t\u00e9 ajout\u00e9 avec succ\u00e8s !`)
    setFormData({ name: '', email: '', city: '', phone: '' })
  }

  // Supprimer un utilisateur
  const handleDelete = (id) => {
    setLocalUsers(localUsers.filter((user) => user.id !== id))
    setSuccess('')
  }

  return (
    <div>
      <StatsBar
        totalUsers={allUsers.length}
        filteredCount={filtered.length}
        apiCount={apiUsers.length}
        localCount={localUsers.length}
      />

      {(apiLoading || apiError) && (
        <div className="panel api-strip">
          {apiLoading && (
            <div className="api-strip__status">
              <span className="loading-spinner loading-spinner--small" />
              Chargement des utilisateurs API...
            </div>
          )}
          {apiError && <div className="msg msg--error">{apiError}</div>}
          <button className="btn-primary" onClick={onReloadApi} disabled={apiLoading}>
            Recharger API
          </button>
        </div>
      )}

      {/* === Barre de recherche (Partie 8) === */}
      <div className="panel">
        <div className="panel__title">Rechercher</div>
        <div className="search-row">
          <input
            type="text"
            placeholder="Rechercher par nom, email, ville..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>
        <div className="sort-row">
          <label>Tri :</label>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="none">Par d&eacute;faut</option>
            <option value="alpha">A - Z</option>
            <option value="alpha-desc">Z - A</option>
            <option value="source">Locaux d'abord</option>
          </select>
          <span style={{ fontSize: 12, color: '#6b6b67' }}>
            {filtered.length} r&eacute;sultat(s)
          </span>
        </div>
      </div>

      {/* === Formulaire d'ajout (Partie 6) === */}
      <div className="panel">
        <div className="panel__title">Ajouter un utilisateur</div>
        {error && <div className="msg msg--error">{error}</div>}
        {success && <div className="msg msg--success">{success}</div>}
        <div className="add-row">
          <input
            type="text"
            name="name"
            placeholder="Nom complet *"
            value={formData.name}
            onChange={handleInputChange}
            onKeyDown={(event) => event.key === 'Enter' && handleAdd()}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="city"
            placeholder="Ville"
            value={formData.city}
            onChange={handleInputChange}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Telephone"
            value={formData.phone}
            onChange={handleInputChange}
          />
          <button className="btn-primary" onClick={handleAdd}>
            + Ajouter
          </button>
        </div>
      </div>

      {/* === Liste des utilisateurs === */}
      <div className="panel">
        <div className="panel__title">Utilisateurs ({filtered.length})</div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            {searchQuery
              ? 'Aucun utilisateur ne correspond \u00e0 la recherche.'
              : "Aucun utilisateur. Ajoutez-en un ou chargez l'API."}
          </div>
        ) : (
          <div className="user-grid">
            {/* map() : generer une liste de composants (Partie 6) */}
            {pageUsers.map((user, index) => (
              <UserCard
                key={user.id || `${user.isLocal ? 'local' : 'api'}-${user.email || user.name}`}
                id={user.id}
                name={user.name}
                email={user.email}
                city={user.city}
                phone={user.phone}
                colorIndex={(currentPage - 1) * PAGE_SIZE + index}
                isLocal={user.isLocal}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {filtered.length > PAGE_SIZE && (
          <div className="pagination">
            <button onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}>
              Precedent
            </button>
            <span>
              Page {currentPage} / {pageCount}
            </span>
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === pageCount}
            >
              Suivant
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserList
