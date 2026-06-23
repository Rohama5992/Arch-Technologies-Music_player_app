const searchInput = document.getElementById("searchInput");
const songList = document.getElementById("songList");

let allSongs = [];

// ================= LOAD SONGS FROM BACKEND =================
async function fetchSongs() {
  try {
    const res = await fetch("http://localhost:5000/api/songs");
    allSongs = await res.json();
  } catch (error) {
    console.log("Error fetching songs:", error);
  }
}

// ================= SEARCH SONGS =================
function searchSongs() {
  const query = searchInput.value.toLowerCase().trim();

  if (!query) {
    renderSongs(allSongs);
    return;
  }

  const filtered = allSongs.filter(song =>
    song.title.toLowerCase().includes(query) ||
    song.artist.toLowerCase().includes(query)
  );

  renderSongs(filtered);
}

// ================= RENDER SONGS =================
function renderSongs(songs) {
  songList.innerHTML = "";

  if (songs.length === 0) {
    songList.innerHTML = `<p style="color:#aaa;">No songs found</p>`;
    return;
  }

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
      // Trigger custom event so player.js can handle playback
      window.dispatchEvent(new CustomEvent("playSong", {
        detail: song
      }));
    });

    songList.appendChild(div);
  });
}

// ================= LIVE SEARCH =================
searchInput.addEventListener("input", searchSongs);

// ================= INIT =================
fetchSongs().then(() => {
  renderSongs(allSongs);
});