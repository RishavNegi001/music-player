function SongCard({
  song,
  onSelect,
  isLiked,
  onLike
}) {
  return (
    <div className="song-card">

      <div
        className="song-image-container"
        onClick={() => onSelect(song)}
      >

        <img
          src={song.image}
          alt={song.title}
          className="song-image"
        />

        <button
          className="card-play-button"
          onClick={(event) => {
            event.stopPropagation();
            onSelect(song);
          }}
        >
          ▶
        </button>

      </div>

      <div className="song-card-info">

        <div className="song-text">

          <h3>
            {song.title}
          </h3>

          <p>
            {song.artist}
          </p>

        </div>

        <button
          className={`like-button ${
            isLiked ? "liked" : ""
          }`}
          onClick={() => onLike(song.id)}
        >
          {isLiked ? "♥" : "♡"}
        </button>

      </div>

    </div>
  );
}

export default SongCard;