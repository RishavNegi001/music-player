import { useMemo, useState } from "react";

import songs from "./data/songs";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SongCard from "./components/SongCard";
import Player from "./components/Player";
import Auth from "./components/Auth";

import "./App.css";

function App() {

  const [user, setUser] = useState(() => {

    const loggedIn =
      localStorage.getItem(
        "musicPlayerLoggedIn"
      );

    const savedUser =
      localStorage.getItem(
        "musicPlayerUser"
      );

    if (
      loggedIn === "true" &&
      savedUser
    ) {
      return JSON.parse(savedUser);
    }

    return null;
  });

  const [currentSong, setCurrentSong] =
    useState(songs[0]);

  const [search, setSearch] =
    useState("");

  const [activePage, setActivePage] =
    useState("home");

  const [likedSongs, setLikedSongs] =
    useState(() => {

      const saved =
        localStorage.getItem(
          "likedSongs"
        );

      return saved
        ? JSON.parse(saved)
        : [];
    });

  const handleLogin = (loggedInUser) => {

    setUser(loggedInUser);

    localStorage.setItem(
      "musicPlayerLoggedIn",
      "true"
    );
  };

  const handleLogout = () => {

    localStorage.removeItem(
      "musicPlayerLoggedIn"
    );

    setUser(null);
  };

  const toggleLike = (id) => {

    setLikedSongs((previous) => {

      let updated;

      if (previous.includes(id)) {

        updated = previous.filter(
          (songId) => songId !== id
        );

      } else {

        updated = [
          ...previous,
          id
        ];
      }

      localStorage.setItem(
        "likedSongs",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  const filteredSongs = useMemo(() => {

    const query =
      search.toLowerCase().trim();

    if (!query) {
      return songs;
    }

    return songs.filter((song) => {

      const searchableText =
        `${song.title} ${song.artist} ${song.album}`
          .toLowerCase();

      return searchableText.includes(query);
    });

  }, [search]);

  const displayedSongs = useMemo(() => {

    if (activePage === "liked") {

      return songs.filter((song) =>
        likedSongs.includes(song.id)
      );

    }

    return filteredSongs;

  }, [
    activePage,
    filteredSongs,
    likedSongs
  ]);

  const getPageTitle = () => {

    switch (activePage) {

      case "search":
        return "Search results";

      case "library":
        return "Your Library";

      case "liked":
        return "Liked Songs";

      default:
        return "Popular right now";
    }
  };

  const handleSearch = (value) => {

    setSearch(value);

    if (value.trim()) {
      setActivePage("search");
    } else {
      setActivePage("home");
    }
  };

  if (!user) {
    return (
      <Auth
        onLogin={handleLogin}
      />
    );
  }

  return (
    <div className="app">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        user={user}
        onLogout={handleLogout}
      />

      <main className="main-content">

        <Header
          search={search}
          setSearch={handleSearch}
        />

        {activePage === "home" && (
          <Hero
            song={songs[0]}
            onPlay={setCurrentSong}
          />
        )}

        <section className="music-section">

          <div className="section-heading">

            <div>

              <span className="section-label">
                {activePage === "home"
                  ? "DISCOVER"
                  : "YOUR MUSIC"}
              </span>

              <h2>
                {getPageTitle()}
              </h2>

            </div>

            <span className="song-number">
              {displayedSongs.length} songs
            </span>

          </div>

          {displayedSongs.length > 0 ? (

            <div className="song-grid">

              {displayedSongs.map((song) => (

                <SongCard
                  key={song.id}
                  song={song}
                  onSelect={setCurrentSong}
                  isLiked={
                    likedSongs.includes(
                      song.id
                    )
                  }
                  onLike={toggleLike}
                />

              ))}

            </div>

          ) : (

            <div className="empty-state">

              <div className="empty-icon">
                ♪
              </div>

              <h3>
                No songs found
              </h3>

              <p>
                Try another search or like some songs.
              </p>

            </div>

          )}

        </section>

      </main>

      <Player
        song={currentSong}
        songs={songs}
        setCurrentSong={setCurrentSong}
      />

    </div>
  );
}

export default App;