const playlistContainer = document.getElementById("playlistContainer");

let playlists = [];
let currentUserId = "demo-user"; // replace with real user ID after login

// ================= FETCH PLAYLISTS =================
async function loadPlaylists() {
  try {
    const res = await fetch(`http://localhost:5000/api/playlists/${currentUserId}`);
    playlists = await res.json();

    renderPlaylists();
  } catch (error) {
    console.log("Error loading playlists:", error);
  }
}

// ================= CREATE PLAYLIST =================
async function createPlaylist(name) {
  try {
    const res = await fetch("http://localhost:5000/api/playlists", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: currentUserId,
        name: name,
        songs: []
      })
    });

    const newPlaylist = await res.json();
    playlists.push(newPlaylist);

    renderPlaylists();
  } catch (error) {
    console.log("Error creating playlist:", error);
  }
}

// ================= ADD SONG TO PLAYLIST =================
async function addSongToPlaylist(playlistId, songId) {
  try {
    await fetch(`http://localhost:5000/api/playlists/add-song`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        playlistId,
        songId
      })
    });

    loadPlaylists();
  } catch (error) {
    console.log("Error adding song:", error);
  }
}

// ================= RENDER PLAYLISTS =================
function renderPlaylists() {
  playlistContainer.innerHTML = "";

  if (playlists.length === 0) {
    playlistContainer.innerHTML = `<p style="color:#aaa;">No playlists found</p>`;
    return;
  }

  playlists.forEach((playlist) => {
    const div = document.createElement("div");
    div.classList.add("playlist-item");

    div.innerHTML = `
      <h4>🎵 ${playlist.name}</h4>
      <p>${playlist.songs.length} songs</p>
    `;

    div.addEventListener("click", () => {
      openPlaylist(playlist);
    });

    playlistContainer.appendChild(div);
  });
}

// ================= OPEN PLAYLIST =================
function openPlaylist(playlist) {
  const songList = document.getElementById("songList");

  songList.innerHTML = "";

  playlist.songs.forEach((song) => {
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
      window.dispatchEvent(new CustomEvent("playSong", {
        detail: song
      }));
    });

    songList.appendChild(div);
  });
}

// ================= CREATE BUTTON (OPTIONAL UI HOOK) =================
function initPlaylistUI() {
  const box = document.querySelector(".playlist-box");

  const btn = document.createElement("button");
  btn.innerText = "+ Create Playlist";
  btn.style.marginTop = "10px";
  btn.style.padding = "8px";
  btn.style.width = "100%";
  btn.style.background = "#1db954";
  btn.style.border = "none";
  btn.style.cursor = "pointer";

  btn.addEventListener("click", () => {
    const name = prompt("Enter playlist name:");
    if (name) createPlaylist(name);
  });

  box.appendChild(btn);
}

// ================= INIT =================
loadPlaylists();
initPlaylistUI();