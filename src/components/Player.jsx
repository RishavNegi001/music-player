import { useEffect, useRef, useState } from "react";

function Player({
  song,
  songs,
  setCurrentSong
}) {
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  useEffect(() => {
    if (!audioRef.current || !song) {
      return;
    }

    audioRef.current.pause();

    audioRef.current.load();

    audioRef.current.volume = volume;

    audioRef.current.muted = isMuted;

    setCurrentTime(0);

    const playAudio = async () => {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [song]);

  const togglePlay = async () => {
    if (!audioRef.current) {
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const previousSong = () => {
    if (!songs.length) return;

    const index = songs.findIndex(
      (item) => item.id === song.id
    );

    const previousIndex =
      index <= 0
        ? songs.length - 1
        : index - 1;

    setCurrentSong(songs[previousIndex]);
  };

  const nextSong = () => {
    if (!songs.length) return;

    if (shuffle && songs.length > 1) {

      let randomIndex;

      do {
        randomIndex = Math.floor(
          Math.random() * songs.length
        );
      } while (
        songs[randomIndex].id === song.id
      );

      setCurrentSong(songs[randomIndex]);

      return;
    }

    const index = songs.findIndex(
      (item) => item.id === song.id
    );

    const nextIndex =
      (index + 1) % songs.length;

    setCurrentSong(songs[nextIndex]);
  };

  const handleEnded = () => {

    if (repeat) {

      audioRef.current.currentTime = 0;

      audioRef.current
        .play()
        .catch(() => {});

      return;
    }

    nextSong();
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;

    setCurrentTime(
      audioRef.current.currentTime
    );
  };

  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;

    setDuration(
      audioRef.current.duration
    );
  };

  const handleProgressChange = (event) => {

    const value =
      Number(event.target.value);

    audioRef.current.currentTime = value;

    setCurrentTime(value);
  };

  const handleVolumeChange = (event) => {

    const value =
      Number(event.target.value);

    setVolume(value);

    setIsMuted(value === 0);

    audioRef.current.volume = value;
  };

  const toggleMute = () => {

    const newMuted = !isMuted;

    setIsMuted(newMuted);

    audioRef.current.muted = newMuted;
  };

  const formatTime = (time) => {

    if (!Number.isFinite(time)) {
      return "0:00";
    }

    const minutes =
      Math.floor(time / 60);

    const seconds =
      Math.floor(time % 60);

    return `${minutes}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  if (!song) {
    return null;
  }

  return (
    <footer className="player">

      <div className="player-song">

        <img
          src={song.image}
          alt={song.title}
        />

        <div className="player-song-info">

          <h4>{song.title}</h4>

          <p>{song.artist}</p>

        </div>

        <button className="player-heart">
          ♡
        </button>

      </div>

      <div className="player-center">

        <div className="player-controls">

          <button
            className={
              shuffle
                ? "active-control"
                : ""
            }
            onClick={() =>
              setShuffle(!shuffle)
            }
            title="Shuffle"
          >
            🔀
          </button>

          <button
            onClick={previousSong}
            title="Previous"
          >
            ⏮
          </button>

          <button
            className="play-button"
            onClick={togglePlay}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>

          <button
            onClick={nextSong}
            title="Next"
          >
            ⏭
          </button>

          <button
            className={
              repeat
                ? "active-control"
                : ""
            }
            onClick={() =>
              setRepeat(!repeat)
            }
            title="Repeat"
          >
            🔁
          </button>

        </div>

        <div className="progress-container">

          <span>
            {formatTime(currentTime)}
          </span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={handleProgressChange}
            className="progress-bar"
          />

          <span>
            {formatTime(duration)}
          </span>

        </div>

      </div>

      <div className="volume-container">

        <button
          onClick={toggleMute}
          title="Mute"
        >
          {isMuted || volume === 0
            ? "🔇"
            : "🔊"}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          className="volume-bar"
        />

      </div>

      <audio
        ref={audioRef}
        src={song.audio}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

    </footer>
  );
}

export default Player;