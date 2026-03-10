// Music Player Logic
class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audioPlayer');
        this.currentSong = null;
        this.isPlaying = false;
        this.currentPlaylist = [];
        this.currentIndex = 0;
        
        this.initEventListeners();
    }

    initEventListeners() {
        // Play/Pause
        document.getElementById('playBtn').addEventListener('click', () => this.togglePlay());
        
        // Next/Previous
        document.getElementById('nextBtn').addEventListener('click', () => this.next());
        document.getElementById('prevBtn').addEventListener('click', () => this.previous());
        
        // Progress
        document.getElementById('progressSlider').addEventListener('change', (e) => this.seek(e.target.value));
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.next());
        
        // Volume
        document.getElementById('volumeSlider').addEventListener('change', (e) => this.setVolume(e.target.value));
        
        // Like button
        document.getElementById('likeBtn').addEventListener('click', () => this.toggleLike());
        
        // Add to playlist
        document.getElementById('playlistBtn').addEventListener('click', () => this.showAddToPlaylist());
    }

    playSong(song) {
        this.currentSong = song;
        this.audio.src = song.url;
        this.audio.play();
        this.isPlaying = true;
        
        // Update UI
        this.updatePlayerUI();
        document.getElementById('playBtn').innerHTML = '<i class="fas fa-pause"></i>';
    }

    playPlaylist(songs, startIndex = 0) {
        this.currentPlaylist = songs;
        this.currentIndex = startIndex;
        
        if (songs.length > 0) {
            this.playSong(songs[startIndex]);
        }
    }

    togglePlay() {
        if (!this.currentSong && this.currentPlaylist.length === 0) {
            // Play first song from all songs
            this.playPlaylist(musicData.songs, 0);
            return;
        }

        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
            document.getElementById('playBtn').innerHTML = '<i class="fas fa-play"></i>';
        } else {
            this.audio.play();
            this.isPlaying = true;
            document.getElementById('playBtn').innerHTML = '<i class="fas fa-pause"></i>';
        }
    }

    next() {
        if (this.currentPlaylist.length > 0) {
            this.currentIndex = (this.currentIndex + 1) % this.currentPlaylist.length;
            this.playSong(this.currentPlaylist[this.currentIndex]);
        }
    }

    previous() {
        if (this.currentPlaylist.length > 0) {
            this.currentIndex = (this.currentIndex - 1 + this.currentPlaylist.length) % this.currentPlaylist.length;
            this.playSong(this.currentPlaylist[this.currentIndex]);
        }
    }

    seek(percentage) {
        const duration = this.audio.duration;
        this.audio.currentTime = (percentage / 100) * duration;
    }

    setVolume(volume) {
        this.audio.volume = volume / 100;
    }

    updateProgress() {
        if (this.audio.duration) {
            const percentage = (this.audio.currentTime / this.audio.duration) * 100;
            document.getElementById('progressFill').style.width = percentage + '%';
            document.getElementById('progressSlider').value = percentage;
        }
        
        document.getElementById('currentTime').textContent = this.formatTime(this.audio.currentTime);
        document.getElementById('duration').textContent = this.formatTime(this.audio.duration);
    }

    updatePlayerUI() {
        document.getElementById('playerSongName').textContent = this.currentSong.title;
        document.getElementById('playerArtistName').textContent = this.currentSong.artist;
        document.getElementById('playerAlbumArt').src = this.currentSong.cover;
        
        // Update like button
        this.updateLikeButton();
    }

    toggleLike() {
        if (!auth.isLoggedIn()) {
            alert('Please login to like songs');
            return;
        }

        if (!this.currentSong) return;

        if (auth.isLiked(this.currentSong.id)) {
            auth.unlikeSong(this.currentSong.id);
        } else {
            auth.likeSong(this.currentSong.id);
        }

        this.updateLikeButton();
    }

    updateLikeButton() {
        const likeBtn = document.getElementById('likeBtn');
        if (this.currentSong && auth.isLiked(this.currentSong.id)) {
            likeBtn.classList.add('active');
            likeBtn.innerHTML = '<i class="fas fa-heart"></i>';
        } else {
            likeBtn.classList.remove('active');
            likeBtn.innerHTML = '<i class="far fa-heart"></i>';
        }
    }

    showAddToPlaylist() {
        if (!auth.isLoggedIn()) {
            alert('Please login to add songs to playlists');
            return;
        }

        if (!this.currentSong) return;

        const playlists = auth.getPlaylists();
        const options = playlists.map(p => p.name).join('\n');
        
        if (playlists.length === 0) {
            alert('No playlists yet. Create one first!');
            return;
        }

        const selected = prompt(`Select a playlist:\n${options}`, playlists[0].name);
        
        if (selected) {
            const playlist = playlists.find(p => p.name === selected);
            if (playlist) {
                auth.addToPlaylist(playlist.id, this.currentSong.id);
                alert('Song added to playlist!');
            }
        }
    }

    formatTime(seconds) {
        if (!seconds || isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
}

// Initialize Player
const player = new MusicPlayer();
