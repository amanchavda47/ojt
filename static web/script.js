const songs = [
  {
    title: 'Perfect',
    artist: 'Ed Sheeran',
    description: 'A romantic pop ballad with warm vocals and lush production. Perfect is one of the most-loved songs for slow dances and heartfelt moments.',
    image: 'https://upload.wikimedia.org/wikipedia/en/4/45/Divide_cover.png',
    audio: 'audio/e4e51da7-b5ca-4b8f-a5fa-95db2d6268b6.mp3',
    
  },
  {
    title: 'I Wanna Be Yours',
    artist: 'Arctic Monkeys',
    description: 'A modern indie classic with poetic lyrics and chilled grooves. It feels intimate, dreamy, and perfect for late-night listening.',
    image: 'images/iwannabe.jpg',
    audio: 'audio/Arctic Monkeys – I Wanna Be Yours.mp3',
  },
  {
    title: 'Blue',
    artist: 'Eiffel 65',
    description: 'A bright and upbeat dance track with iconic synths and a playful melody. Blue is a catchy classic from the late 1990s.',
    image: 'images/blue.jpg',
    audio: 'audio/13e8069c-0c1f-448f-a7e3-87fe97c6d392.mp3',
  },
  {
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    description: 'A global pop smash with an irresistible beat and memorable chorus. Shape of You is built for singing along and sharing good energy.',
    image: 'https://upload.wikimedia.org/wikipedia/en/4/45/Divide_cover.png',
    audio: 'audio/f2f719f8-24d5-415e-87e5-84c742f8b077.mp3',
  },
  {
    title: 'Diet Mountain Dew',
    artist: 'Lana Del Rey',
    description: 'A dreamy and cinematic track with vintage pop textures, perfect for late-night playlists and mellow moods.',
    image: 'images/Diet Mountain Dew.jpg',
    audio: 'audio/3c225155-ff7a-41f0-b68b-f11c93ec7ff8.mp3',
  },
  {
    title: 'Snowman',
    artist: 'Sia',
    description: 'A soft, intimate ballad with fragile vocals and a beautiful winter dreamscape feel.',
    image: 'images/snowman.jpg',
    audio: 'audio/3732da08-2936-497c-92cf-fffed59bf1d8.mp3',
  },
  {
    title: 'Summertime Sadness',
    artist: 'Lana Del Rey',
    description: 'A haunting and lush pop anthem that blends longing melodies with cinematic depth.',
    image: 'images/artworks-27jaN1MBAnq4Y6ly-uSzChg-t1080x1080.jpg',
    audio: 'audio/d9709a66-5e72-49e1-8c42-3e4c9bd0fdd2.mp3',
  },
  {
    title: 'Until I Found You',
    artist: 'Stephen Sanchez',
    description: 'A warm modern classic with nostalgic romance, soft strings, and unforgettable hooks.',
    image: 'images/until i.jpg',
    audio: 'audio/9e79ce08-493d-4cdc-9df8-662884249ade.mp3',
  },
  {
    title: 'Without Me',
    artist: 'Eminem',
    description: 'A dramatic pop anthem with raw lyrics and bold production, perfect for emotional late-night listening.',
    image: 'images/withoutme.jpg',
    audio: 'audio/c5e93e26-dfe0-44de-86bb-7b6598e7e50d.mp3',
  },
  {
    title: 'I Thought I Saw Your Face Today',
    artist: ' She & Him',
    description: 'A tender, introspective song with shimmering guitars and heartfelt vocals, ideal for reflective playlists.',
    image: 'images/isaw.jpg',
    audio: 'audio/She & Him – I Thought I Saw Your Face Today.mp3',
  },
  {
    title: 'Lover',
    artist: 'Taylor Swift',
    description: 'A romantic pop ballad with dreamy melodies and warm production, celebrating deep love and intimacy.',
    image: 'images/lovert.jpg',
    audio: 'audio/a2491989-14d7-4eaf-95f5-9be2b1e6d13a.mp3',
  },
  {
    title: 'Sway',
    artist: 'Michael Bublé',
    description: 'A smooth, confident hip-hop track with sleek beats and effortless swagger, great for a chill playlist.',
    image: 'images/sway.jpg',
    audio: 'audio/1a20fdc9-8f66-4000-91d2-fb37781e3d23.mp3',
  }
];

const songGrid = document.querySelector('.song-grid');

// App state
let currentIndex = -1;
let currentAudio = null;
let isShuffled = false;
let repeatMode = 'off'; // off | one | all
let favorites = new Set(JSON.parse(localStorage.getItem('favorites') || '[]'));
let visibleSongIndices = songs.map((_, idx) => idx);

function getAudioElement(index) {
  return document.querySelector(`audio.card-audio[data-index="${index}"]`);
}

function updateFavoriteButtons() {
  document.querySelectorAll('.card-fav').forEach((btn) => {
    btn.textContent = favorites.has(btn.dataset.audio) ? '♥' : '♡';
  });
}

function createSongCard(song, index) {
  const card = document.createElement('article');
  card.className = 'song-card';

  const fav = favorites.has(song.audio) ? '♥' : '♡';
  card.innerHTML = `
    <img src="${song.image}" alt="${song.title} song cover" />
    <div class="song-content">
      <div class="song-meta">
        <span>Song</span>
        <span>${song.artist}</span>
      </div>
      <h2 class="song-title">${song.title}</h2>
      <p class="song-artist">Artist: ${song.artist}</p>
      <p class="song-description">${song.description}</p>
      <div class="card-controls">
        <button class="card-play" data-index="${index}">Play</button>
        <button class="card-fav" data-audio="${song.audio}">${fav}</button>
      </div>
      <audio class="card-audio" data-index="${index}">
        <source src="${song.audio}" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  `;

  // wire up card buttons
  const playBtn = card.querySelector('.card-play');
  const audioEl = card.querySelector('.card-audio');
  playBtn.addEventListener('click', () => playIndex(index));
  audioEl.addEventListener('play', () => {
    currentAudio = audioEl;
    showMiniPlayer(index);
    updateMiniPlayIcon();
  });
  audioEl.addEventListener('pause', updateMiniPlayIcon);
  audioEl.addEventListener('ended', () => handleTrackEnded(index));
  const favBtn = card.querySelector('.card-fav');
  favBtn.addEventListener('click', () => toggleFavorite(song.audio, favBtn));

  return card;
}

function renderSongs(list = songs) {
  if (!songGrid) return;
  songGrid.innerHTML = '';
  visibleSongIndices = list.map(song => songs.indexOf(song));
  if (visibleSongIndices.length === 0) {
    songGrid.innerHTML = '<p class="empty-state">No songs matched your search.</p>';
    return;
  }

  list.forEach((song, idx) => {
    const realIndex = visibleSongIndices[idx];
    songGrid.appendChild(createSongCard(song, realIndex));
  });
  updateFavoriteButtons();
}

// Search
const searchInput = document.getElementById('search');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (!q) return renderSongs();
    const filtered = songs.filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q));
    renderSongs(filtered);
  });
}

// Theme toggle
const themeKey = 'musicTheme';
const themeToggle = document.getElementById('toggle-theme');
const savedTheme = localStorage.getItem(themeKey);
if (savedTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
}
if (themeToggle) {
  themeToggle.textContent = document.documentElement.getAttribute('data-theme') === 'light' ? '🌓' : '🌓';
  themeToggle.addEventListener('click', () => {
    const root = document.documentElement;
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) {
      root.removeAttribute('data-theme');
      localStorage.setItem(themeKey, 'dark');
      themeToggle.textContent = '🌓';
    } else {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem(themeKey, 'light');
      themeToggle.textContent = '🌓';
    }
  });
}

// Favorites
function toggleFavorite(audio, btn) {
  if (favorites.has(audio)) favorites.delete(audio);
  else favorites.add(audio);
  localStorage.setItem('favorites', JSON.stringify([...favorites]));
  updateFavoriteButtons();
  if (miniFav) miniFav.textContent = favorites.has(audio) ? '♥' : '♡';
}

// Playback control and mini player
const miniPlayer = document.getElementById('mini-player');
const miniCover = document.getElementById('mini-cover');
const miniTitle = document.getElementById('mini-title');
const miniArtist = document.getElementById('mini-artist');
const miniPlay = document.getElementById('mini-play');
const miniPrev = document.getElementById('mini-prev');
const miniStop = document.getElementById('mini-stop');
const miniNext = document.getElementById('mini-next');
const miniFav = document.getElementById('mini-fav');

function showMiniPlayer(index) {
  currentIndex = index;
  const s = songs[index];
  if (!s) return;
  miniCover.src = s.image;
  miniTitle.textContent = s.title;
  miniArtist.textContent = s.artist;
  miniFav.textContent = favorites.has(s.audio) ? '♥' : '♡';
  miniPlayer.classList.remove('hidden');
  document.querySelectorAll('audio.card-audio').forEach((a) => {
    if (String(a.dataset.index) !== String(index)) a.pause();
  });
  updateMiniPlayIcon();
}

function playIndex(index) {
  currentIndex = index;
  playAudio(index);
}

function playAudio(index) {
  const audio = getAudioElement(index);
  if (!audio) return;
  if (currentAudio && currentAudio !== audio) currentAudio.pause();
  currentAudio = audio;
  currentAudio.play().catch(() => {});
  showMiniPlayer(index);
}

if (miniPlay) {
  miniPlay.addEventListener('click', () => {
    if (!currentAudio && currentIndex >= 0) {
      playIndex(currentIndex);
      return;
    }
    if (!currentAudio) return;
    if (currentAudio.paused) currentAudio.play(); else currentAudio.pause();
    updateMiniPlayIcon();
  });
}

if (miniStop) {
  miniStop.addEventListener('click', () => {
    if (!currentAudio) return;
    currentAudio.pause();
    currentAudio.currentTime = 0;
    updateMiniPlayIcon();
  });
}

if (miniPrev) miniPrev.addEventListener('click', playPrev);
if (miniNext) miniNext.addEventListener('click', playNext);
if (miniFav) miniFav.addEventListener('click', () => {
  const s = songs[currentIndex]; if (!s) return; toggleFavorite(s.audio, miniFav);
});

function updateMiniPlayIcon() {
  if (!miniPlay) return;
  if (currentAudio && !currentAudio.paused) {
    miniPlay.textContent = '⏸️ Pause';
  } else {
    miniPlay.textContent = '▶️ Play';
  }
}

function handleTrackEnded(index) {
  if (repeatMode === 'one') {
    playAudio(index);
    return;
  }
  playNext();
}

function playNext() {
  if (songs.length === 0) return;
  if (isShuffled) {
    currentIndex = Math.floor(Math.random() * songs.length);
  } else if (currentIndex < songs.length - 1) {
    currentIndex += 1;
  } else if (repeatMode === 'all') {
    currentIndex = 0;
  } else {
    return;
  }
  playAudio(currentIndex);
}

function playPrev() {
  if (songs.length === 0) return;
  if (isShuffled) {
    currentIndex = Math.floor(Math.random() * songs.length);
  } else if (currentIndex > 0) {
    currentIndex -= 1;
  } else if (repeatMode === 'all') {
    currentIndex = songs.length - 1;
  } else {
    return;
  }
  playAudio(currentIndex);
}

// Shuffle and repeat
const shuffleBtn = document.getElementById('shuffle');
const repeatBtn = document.getElementById('repeat');
if (shuffleBtn) shuffleBtn.addEventListener('click', () => {
  isShuffled = !isShuffled;
  shuffleBtn.classList.toggle('active', isShuffled);
});
if (repeatBtn) repeatBtn.addEventListener('click', () => {
  if (repeatMode === 'off') repeatMode = 'one';
  else if (repeatMode === 'one') repeatMode = 'all';
  else repeatMode = 'off';
  repeatBtn.textContent = repeatMode === 'off' ? '🔁' : repeatMode === 'one' ? '🔂' : '🔁';
  repeatBtn.classList.toggle('active', repeatMode !== 'off');
});

renderSongs();
