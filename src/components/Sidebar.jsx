function Sidebar({
  activePage,
  setActivePage,
  user,
  onLogout
}) {

  return (
    <aside className="sidebar">

      <div className="brand">

        <div className="brand-logo">
          ♪
        </div>

        <span>
          Melody
        </span>

      </div>

      <div className="menu-section">

        <div className="menu-title">
          MENU
        </div>

        <button
          className={`menu-item ${
            activePage === "home"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("home")
          }
        >
          <span className="menu-icon">
            ⌂
          </span>

          Home
        </button>

        <button
          className={`menu-item ${
            activePage === "search"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("search")
          }
        >
          <span className="menu-icon">
            ⌕
          </span>

          Search
        </button>

        <button
          className={`menu-item ${
            activePage === "library"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("library")
          }
        >
          <span className="menu-icon">
            ▣
          </span>

          Your Library
        </button>

      </div>

      <div className="menu-section">

        <div className="menu-title">
          YOUR MUSIC
        </div>

        <button
          className={`menu-item ${
            activePage === "liked"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage("liked")
          }
        >
          <span className="menu-icon heart-icon">
            ♥
          </span>

          Liked Songs
        </button>

        <button
          className="menu-item"
          onClick={() =>
            alert(
              "Playlist creation will be added in the next update."
            )
          }
        >
          <span className="menu-icon">
            ＋
          </span>

          Create Playlist
        </button>

      </div>

      <div className="playlist-section">

        <div className="playlist-title">
          PLAYLISTS
        </div>

        <p>Chill Vibes</p>
        <p>Workout Mix</p>
        <p>Late Night</p>
        <p>Favorites</p>

      </div>

      <div className="sidebar-user">

        <div className="user-avatar">
          {user?.name
            ?.charAt(0)
            .toUpperCase()}
        </div>

        <div className="user-details">

          <strong>
            {user?.name}
          </strong>

          <span>
            Free Account
          </span>

        </div>

        <button
          className="logout-button"
          onClick={onLogout}
          title="Logout"
        >
          ↪
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;