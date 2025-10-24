const playBtn = document.getElementById("play-btn");
const audioPlayer = document.getElementById("audio-player");
const songTitle = document.getElementById("song-title");
const songCards = document.querySelectorAll(".song-card");

let currentSong = null;

songCards.forEach(card => {
  card.addEventListener("click", () => {
    const songFile = card.getAttribute("data-song");
    const title = card.querySelector("h3").innerText;

    if (currentSong !== songFile) {
      audioPlayer.src = songFile;
      audioPlayer.play();
      songTitle.textContent = `Playing: ${title}`;
      playBtn.textContent = "⏸️";
      currentSong = songFile;
    } else {
      togglePlay();
    }
  });
});

playBtn.addEventListener("click", togglePlay);

function togglePlay() {
  if (!audioPlayer.src) return;

  if (audioPlayer.paused) {
    audioPlayer.play();
    playBtn.textContent = "⏸️";
  } else {
    audioPlayer.pause();
    playBtn.textContent = "▶️";
  }
}
