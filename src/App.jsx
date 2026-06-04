// App.jsx - Composant racine
// Demontre : organisation des composants, state global, useEffect, props drilling

import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import UserList from './components/UserList'
import Counter from './components/Counter'
import ApiLoader from './components/ApiLoader'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

// Onglets de navigation
const TABS = [
  { id: 'users', label: 'Utilisateurs' },
  { id: 'counter', label: 'Compteur' },
  { id: 'api', label: 'API' },
]

function App() {
  // State : onglet actif
  const [activeTab, setActiveTab] = useState('users')
  const [apiUsers, setApiUsers] = useState([])
  const [apiLoading, setApiLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const [apiLoaded, setApiLoaded] = useState(false)
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('mini-user-manager-theme') === 'dark'
  })

  const loadApiUsers = useCallback(() => {
    setApiLoading(true)
    setApiError('')

    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`Erreur HTTP : ${response.status}`)
        return response.json()
      })
      .then((data) => {
        const normalizedUsers = data.map((user) => ({
          id: `api-${user.id}`,
          name: user.name,
          email: user.email,
          city: user.address?.city || '',
          phone: user.phone || '',
        }))

        setApiUsers(normalizedUsers)
        setApiLoaded(true)
      })
      .catch((requestError) => {
        setApiUsers([])
        setApiError("API indisponible : " + requestError.message)
      })
      .finally(() => {
        setApiLoading(false)
      })
  }, [])

  useEffect(() => {
    loadApiUsers()
  }, [loadApiUsers])

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode)
    localStorage.setItem('mini-user-manager-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <div className="app">
      {/* Composant Header - Partie 3 */}
      <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />

      {/* Navigation par onglets */}
      <div className="tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab ${activeTab === tab.id ? 'tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Affichage conditionnel selon l'onglet */}
      {activeTab === 'users' && (
        <UserList
          apiUsers={apiUsers}
          apiLoading={apiLoading}
          apiError={apiError}
          onReloadApi={loadApiUsers}
        />
      )}
      {activeTab === 'counter' && <Counter />}
      {activeTab === 'api' && (
        <ApiLoader
          users={apiUsers}
          loading={apiLoading}
          error={apiError}
          loaded={apiLoaded}
          apiUrl={API_URL}
          onReload={loadApiUsers}
        />
      )}
    </div>
  )
}

export default App
