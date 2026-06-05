const playPauseBtn = document.getElementById('playPauseBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const trackList = document.getElementById('trackList');
const trackItems = Array.from(document.querySelectorAll('.track-item'));

let isPlaying = false;
let currentTrackIndex = 0;
let progress = 0;
let duration = 225; // 3:45 in seconds
let progressInterval;

const updateTime = () => {
  const currentMinutes = Math.floor(progress / 60);
  const currentSeconds = String(progress % 60).padStart(2, '0');
  currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;
  progressFill.style.width = `${(progress / duration) * 100}%`;
};

const resetProgress = () => {
  progress = 0;
  updateTime();
};

const setTrack = (index) => {
  currentTrackIndex = index;
  trackItems.forEach((item, idx) => {
    item.classList.toggle('active', idx === index);
  });
  const selected = trackItems[index];
  duration = parseDuration(selected.dataset.duration || '3:45');
  durationEl.textContent = selected.dataset.duration;
  resetProgress();
};

const parseDuration = (value) => {
  const [mins, secs] = value.split(':').map(Number);
  return mins * 60 + secs;
};

const togglePlay = () => {
  isPlaying = !isPlaying;
  playPauseBtn.textContent = isPlaying ? '❚❚' : '▶';
  if (isPlaying) {
    progressInterval = setInterval(() => {
      if (progress >= duration) {
        nextTrack();
        return;
      }
      progress += 1;
      updateTime();
    }, 1000);
  } else {
    clearInterval(progressInterval);
  }
};

const prevTrack = () => {
  setTrack((currentTrackIndex - 1 + trackItems.length) % trackItems.length);
  if (isPlaying) resetProgress();
};

const nextTrack = () => {
  setTrack((currentTrackIndex + 1) % trackItems.length);
  if (isPlaying) resetProgress();
};

playPauseBtn.addEventListener('click', togglePlay);

document.getElementById('prevBtn').addEventListener('click', prevTrack);

document.getElementById('nextBtn').addEventListener('click', nextTrack);

progressBar.addEventListener('click', (event) => {
  const rect = progressBar.getBoundingClientRect();
  const percent = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
  progress = Math.round(percent * duration);
  updateTime();
});

trackList.addEventListener('click', (event) => {
  const trackItem = event.target.closest('.track-item');
  if (!trackItem) return;
  const index = trackItems.indexOf(trackItem);
  if (index !== -1) {
    setTrack(index);
    if (isPlaying) {
      clearInterval(progressInterval);
      togglePlay();
      togglePlay();
    }
  }
});

setTrack(0);
updateTime();
