// Music Player Application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Music Player initialized!');

    // Elements
    const audioPlayer = document.getElementById('audioPlayer');
    const playBtn = document.getElementById('playBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    const progress = document.getElementById('progress');
    const progressHandle = document.getElementById('progressHandle');
    const currentTimeEl = document.getElementById('currentTime');
    const durationEl = document.getElementById('duration');
    const trackTitle = document.getElementById('trackTitle');
    const trackArtist = document.getElementById('trackArtist');
    const albumArt = document.getElementById('albumArt');
    const equalizer = document.getElementById('equalizer');
    const volumeBtn = document.getElementById('volumeBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const playlistEl = document.getElementById('playlist');
    const playIcon = document.querySelector('.play-icon');
    const pauseIcon = document.querySelector('.pause-icon');
    const volumeIcon = document.querySelector('.volume-icon');
    const muteIcon = document.querySelector('.mute-icon');

    // Playlist data (sample tracks)
    const playlist = [
        {
            title: 'Summer Vibes',
            artist: 'Chill Beats',
            duration: '3:45',
            src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
        },
        {
            title: 'Midnight Dreams',
            artist: 'Lo-Fi Master',
            duration: '4:12',
            src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
        },
        {
            title: 'Ocean Waves',
            artist: 'Nature Sounds',
            duration: '3:28',
            src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
        },
        {
            title: 'City Lights',
            artist: 'Urban Jazz',
            duration: '4:55',
            src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
        },
        {
            title: 'Mountain Echo',
            artist: 'Acoustic Soul',
            duration: '3:33',
            src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3'
        }
    ];

    let currentTrackIndex = 0;
    let isPlaying = false;

    // Initialize playlist
    function initPlaylist() {
        playlistEl.innerHTML = '';
        playlist.forEach((track, index) => {
            const playlistItem = document.createElement('div');
            playlistItem.className = 'playlist-item';
            if (index === currentTrackIndex) {
                playlistItem.classList.add('active');
            }
            playlistItem.innerHTML = `
                <div class="playlist-item-number">${index + 1}</div>
                <div class="playlist-item-info">
                    <div class="playlist-item-title">${track.title}</div>
                    <div class="playlist-item-artist">${track.artist}</div>
                </div>
                <div class="playlist-item-duration">${track.duration}</div>
            `;
            playlistItem.addEventListener('click', () => {
                loadTrack(index);
                play();
            });
            playlistEl.appendChild(playlistItem);
        });
    }

    // Load track
    function loadTrack(index) {
        currentTrackIndex = index;
        const track = playlist[index];
        
        audioPlayer.src = track.src;
        trackTitle.textContent = track.title;
        trackArtist.textContent = track.artist;
        
        // Update active playlist item
        document.querySelectorAll('.playlist-item').forEach((item, i) => {
            if (i === index) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Reset progress
        progress.style.width = '0%';
        currentTimeEl.textContent = '0:00';
        
        // Trigger animation
        albumArt.style.animation = 'none';
        setTimeout(() => {
            albumArt.style.animation = '';
        }, 10);
    }

    // Play
    function play() {
        audioPlayer.play();
        isPlaying = true;
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
        albumArt.classList.add('playing');
        equalizer.classList.add('active');
    }

    // Pause
    function pause() {
        audioPlayer.pause();
        isPlaying = false;
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
        albumArt.classList.remove('playing');
        equalizer.classList.remove('active');
    }

    // Toggle play/pause
    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            pause();
        } else {
            play();
        }
    });

    // Previous track
    prevBtn.addEventListener('click', () => {
        currentTrackIndex--;
        if (currentTrackIndex < 0) {
            currentTrackIndex = playlist.length - 1;
        }
        loadTrack(currentTrackIndex);
        if (isPlaying) {
            play();
        }
    });

    // Next track
    nextBtn.addEventListener('click', () => {
        currentTrackIndex++;
        if (currentTrackIndex >= playlist.length) {
            currentTrackIndex = 0;
        }
        loadTrack(currentTrackIndex);
        if (isPlaying) {
            play();
        }
    });

    // Update progress bar
    audioPlayer.addEventListener('timeupdate', () => {
        const { currentTime, duration } = audioPlayer;
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
        
        currentTimeEl.textContent = formatTime(currentTime);
        if (duration) {
            durationEl.textContent = formatTime(duration);
        }
    });

    // Seek functionality
    progressBar.addEventListener('click', (e) => {
        const width = progressBar.clientWidth;
        const clickX = e.offsetX;
        const duration = audioPlayer.duration;
        audioPlayer.currentTime = (clickX / width) * duration;
    });

    // Format time
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // Volume control
    volumeSlider.addEventListener('input', (e) => {
        const volume = e.target.value / 100;
        audioPlayer.volume = volume;
        
        if (volume === 0) {
            volumeIcon.classList.add('hidden');
            muteIcon.classList.remove('hidden');
        } else {
            volumeIcon.classList.remove('hidden');
            muteIcon.classList.add('hidden');
        }
    });

    // Mute/unmute
    volumeBtn.addEventListener('click', () => {
        if (audioPlayer.volume > 0) {
            audioPlayer.volume = 0;
            volumeSlider.value = 0;
            volumeIcon.classList.add('hidden');
            muteIcon.classList.remove('hidden');
        } else {
            audioPlayer.volume = 0.7;
            volumeSlider.value = 70;
            volumeIcon.classList.remove('hidden');
            muteIcon.classList.add('hidden');
        }
    });

    // Auto play next track
    audioPlayer.addEventListener('ended', () => {
        currentTrackIndex++;
        if (currentTrackIndex >= playlist.length) {
            currentTrackIndex = 0;
        }
        loadTrack(currentTrackIndex);
        play();
    });

    // Initialize
    initPlaylist();
    loadTrack(0);
    audioPlayer.volume = 0.7;
});