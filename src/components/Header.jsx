function Header({ search, setSearch }) {
  return (
    <header className="header">

      <div className="navigation-buttons">
        <button>‹</button>
        <button>›</button>
      </div>

      <div className="search-container">

        <span className="search-icon">
          ⌕
        </span>

        <input
          type="text"
          placeholder="Search songs, artists or albums..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button
            className="clear-button"
            onClick={() => setSearch("")}
          >
            ×
          </button>
        )}

      </div>

      <div className="header-right">

        <button className="premium-button">
          Upgrade
        </button>

        <button className="notification-button">
          ♡
        </button>

        <div className="header-avatar">
          R
        </div>

      </div>

    </header>
  );
}

export default Header;