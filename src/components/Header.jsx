// Partie 3 - Composant Header
// Demontre : composant fonctionnel, JSX, export default

function Header({ darkMode, onToggleDarkMode }) {
  return (
    <header className="header">
      <div className="header__logo">U</div>
      <div>
        <h1 className="header__title">Mini User Manager</h1>
        <p className="header__subtitle">TP React - Composants &middot; State &middot; Hooks &middot; API</p>
      </div>
      <button className="theme-toggle" onClick={onToggleDarkMode}>
        {darkMode ? 'Mode clair' : 'Mode sombre'}
      </button>
    </header>
  )
}

export default Header
