function Hero({ song, onPlay }) {
  return (
    <section className="hero">

      <div className="hero-background"></div>

      <div className="hero-content">

        <div className="hero-label">
          YOUR MUSIC EXPERIENCE
        </div>

        <h1>
          Music for
          <br />
          every moment.
        </h1>

        <p>
          Discover new sounds, enjoy your favorites,
          and create your perfect soundtrack.
        </p>

        <div className="hero-buttons">

          <button
            className="hero-play-button"
            onClick={() => onPlay(song)}
          >
            <span>▶</span>
            Start Listening
          </button>

          <button className="hero-secondary-button">
            Explore Music
          </button>

        </div>

      </div>

      <div className="hero-art-container">

        <div className="hero-glow"></div>

        <img
          src={song.image}
          alt={song.title}
          className="hero-art"
        />

      </div>

    </section>
  );
}

export default Hero;