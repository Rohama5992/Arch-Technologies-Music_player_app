let songs = [];
let currentIndex = 0;

// ================= ELEMENTS =================
const audio = document.getElementById("audioPlayer");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("playBtn");
const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");
const songList = document.getElementById("songList");

// ================= DEMO SONGS (fallback if backend not ready) =================
const demoSongs = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    coverImage: "https://static.vecteezy.com/system/resources/thumbnails/024/295/098/small_2x/music-notes-background-illustration-ai-generative-free-photo.jpg"
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    coverImage: "https://tse3.mm.bing.net/th/id/OIP.wFNupsS7IqzLjF0cH0yk7gHaEp?pid=Api&h=220&P=0"
  },
  {
    title: "Let Me Love You",
    artist: "DJ Snake",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    coverImage: "https://tse4.mm.bing.net/th/id/OIP.n3LEHsXopubwn15i95DxRgHaEK?pid=Api&h=220&P=0"
  },
  {
    title: "Closer",
    artist: "The Chainsmokers",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    coverImage: "https://images.pexels.com/photos/33597/guitar-classical-guitar-acoustic-guitar-electric-guitar.jpg?cs=srgb&dl=pexels-pixabay-33597.jpg&fm=jpg"
  },
  {
    title: "Faded",
    artist: "Alan Walker",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    coverImage: "https://wallpapercave.com/wp/WivjbXI.jpg"
  },
  {
    title: "Lean On",
    artist: "Major Lazer",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    coverImage: "https://static.vecteezy.com/system/resources/previews/024/066/315/non_2x/musical-vortex-an-abstract-composition-of-piano-keys-representing-sound-waves-ai-generated-free-photo.jpg"
  },
  {
    title: "Believer",
    artist: "Imagine Dragons",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    coverImage: "https://tse3.mm.bing.net/th/id/OIP.RBXywZdFtKzUBVw0IdKBqAHaEo?pid=Api&h=220&P=0"
  },
  {
    title: "Senorita",
    artist: "Shawn Mendes",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    coverImage: "https://images.pexels.com/photos/63703/pexels-photo-63703.jpeg?cs=srgb&dl=table-music-power-63703.jpg&fm=jpg"
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    coverImage: "https://tse2.mm.bing.net/th/id/OIP.aq9opLAZQuJLv25LQDTGygHaEo?pid=Api&h=220&P=0"
  },
  {
    title: "Hawa Banke",
    artist: "Darshan Raval",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    coverImage: "https://cdn.pixabay.com/photo/2018/03/20/13/22/sound-3243259_1280.jpg"
  }
];

// ================= LOAD SONGS FROM BACKEND =================
async function loadSongs() {
  try {
    const res = await fetch("http://localhost:5000/api/songs");
    songs = await res.json();

    if (!songs || songs.length === 0) {
      songs = demoSongs;
    }

    renderSongs();
    loadSong(0);
  } catch (error) {
    console.log("Backend not found, using demo songs");
    songs = demoSongs;
    renderSongs();
    loadSong(0);
  }
}

// ================= RENDER SONG LIST =================
function renderSongs() {
  songList.innerHTML = "";

  songs.forEach((song, index) => {
    const div = document.createElement("div");
    div.classList.add("song-item");

    div.innerHTML = `
      <img src="${song.coverImage || 'assets/default.jpg'}" />
      <div>
        <h4>${song.title}</h4>
        <p>${song.artist}</p>
      </div>
    `;

    div.addEventListener("click", () => {
      loadSong(index);
      playSong();
    });

    songList.appendChild(div);
  });
}

// ================= LOAD SONG =================
function loadSong(index) {
  currentIndex = index;

  const song = songs[index];

  title.innerText = song.title;
  artist.innerText = song.artist;
  audio.src = song.url;
  cover.src = song.coverImage || "assets/default.jpg";
}

// ================= PLAY SONG =================
function playSong() {
  audio.play();
  playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
}

// ================= PAUSE SONG =================
function pauseSong() {
  audio.pause();
  playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
}

// ================= TOGGLE PLAY =================
function togglePlay() {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
}

// ================= NEXT SONG =================
function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  playSong();
}

// ================= PREVIOUS SONG =================
function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playSong();
}

// ================= UPDATE PROGRESS =================
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
  }
});

// seek song
progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

// ================= VOLUME CONTROL =================
volumeBar.addEventListener("input", () => {
  audio.volume = volumeBar.value;
});

// ================= AUTO NEXT =================
audio.addEventListener("ended", nextSong);

// ================= SEARCH / PLAY FROM OTHER FILES =================
window.addEventListener("playSong", (e) => {
  const song = e.detail;

  const index = songs.findIndex(s => s.title === song.title);

  if (index !== -1) {
    loadSong(index);
    playSong();
  } else {
    // fallback direct play
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.url;
    cover.src = song.coverImage;
    playSong();
  }
});

// ================= INIT =================
loadSongs();