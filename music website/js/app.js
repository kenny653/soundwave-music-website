// Main Application Logic
class MusicApp {
    constructor() {
        this.initUI();
        this.attachEventListeners();
    }

    initUI() {
        this.renderFeatured();
        this.renderArtists();
        this.renderAlbums();
        this.updateAuthUI();
    }

    attachEventListeners() {
        // Auth Modal
        const authBtn = document.getElementById('authBtn');
        const authModal = document.getElementById('authModal');
        const closeBtn = authModal.querySelector('.close');
        
        authBtn.addEventListener('click', () => this.openAuthModal());
        closeBtn.addEventListener('click', () => this.closeAuthModal());
        window.addEventListener('click', (e) => {
            if (e.target === authModal) this.closeAuthModal();
        });

        // Tab switching
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Forms
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('signupForm').addEventListener('submit', (e) => this.handleSignup(e));

        // User Menu
        document.getElementById('menuBtn').addEventListener('click', () => this.toggleUserMenu());
        document.getElementById('logoutLink').addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });

        // Search
        document.getElementById('searchBtn').addEventListener('click', () => this.search());
        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.search();
        });

        // Playlist links
        document.getElementById('myPlaylistsLink').addEventListener('click', (e) => {
            e.preventDefault();
            this.showPlaylists();
        });

        document.getElementById('likedSongsLink').addEventListener('click', (e) => {
            e.preventDefault();
            this.showLikedSongs();
        });

        // Create Playlist
        document.getElementById('createPlaylistBtn').addEventListener('click', () => this.createPlaylist());

        // Local Music
        document.getElementById('uploadMusicBtn').addEventListener('click', () => this.openFileUpload());
        document.getElementById('musicFileInput').addEventListener('change', (e) => this.handleMusicUpload(e));

        // Render local music on init
        this.renderLocalMusic();
    }

    openAuthModal() {
        document.getElementById('authModal').classList.remove('hidden');
        this.switchTab('login');
    }

    closeAuthModal() {
        document.getElementById('authModal').classList.add('hidden');
    }

    switchTab(tab) {
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tab) btn.classList.add('active');
        });

        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.add('hidden');
        });

        if (tab === 'login') {
            document.getElementById('loginForm').classList.remove('hidden');
        } else {
            document.getElementById('signupForm').classList.remove('hidden');
        }
    }

    handleLogin(e) {
        e.preventDefault();
        const form = e.target;
        const email = form.elements[0].value;
        const password = form.elements[1].value;

        const result = auth.loginUser(email, password);

        if (result.success) {
            alert('Login successful!');
            this.closeAuthModal();
            this.updateAuthUI();
            form.reset();
        } else {
            alert(result.message);
        }
    }

    handleSignup(e) {
        e.preventDefault();
        const form = e.target;
        const username = form.elements[0].value;
        const email = form.elements[1].value;
        const password = form.elements[2].value;
        const confirmPassword = form.elements[3].value;

        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        const result = auth.registerUser(username, email, password);

        if (result.success) {
            alert(result.message);
            this.switchTab('login');
            form.reset();
        } else {
            alert(result.message);
        }
    }

    updateAuthUI() {
        const authBtn = document.getElementById('authBtn');
        const menuBtn = document.getElementById('menuBtn');

        if (auth.isLoggedIn()) {
            authBtn.textContent = auth.currentUser.username;
            authBtn.style.pointerEvents = 'none';
            menuBtn.style.display = 'block';
        } else {
            authBtn.textContent = 'Login';
            authBtn.style.pointerEvents = 'auto';
            menuBtn.style.display = 'none';
        }
    }

    toggleUserMenu() {
        const menu = document.getElementById('userMenu');
        menu.classList.toggle('hidden');
    }

    logout() {
        auth.logoutUser();
        this.updateAuthUI();
        document.getElementById('userMenu').classList.add('hidden');
        alert('Logged out successfully');
    }

    renderFeatured() {
        const container = document.getElementById('featuredList');
        container.innerHTML = '';

        musicData.featured.forEach(item => {
            const card = document.createElement('div');
            card.className = 'featured-card';
            card.innerHTML = `
                <img src="${item.cover}" alt="${item.title}">
                <div class="featured-card-content">
                    <h3>${item.title}</h3>
                    <p>${item.artist}</p>
                    <small>${item.description}</small>
                </div>
            `;
            card.addEventListener('click', () => this.playSongOrAlbum(item));
            container.appendChild(card);
        });
    }

    renderArtists() {
        const container = document.getElementById('artistsList');
        container.innerHTML = '';

        musicData.artists.forEach(artist => {
            const card = document.createElement('div');
            card.className = 'artist-card';
            card.innerHTML = `
                <div class="artist-avatar">${artist.avatar}</div>
                <h3>${artist.name}</h3>
                <p>${artist.genre}</p>
                <small>${(artist.followers / 1000).toFixed(0)}K followers</small>
            `;
            card.addEventListener('click', () => this.showArtistSongs(artist));
            container.appendChild(card);
        });
    }

    renderAlbums() {
        const container = document.getElementById('albumsList');
        container.innerHTML = '';

        musicData.albums.forEach(album => {
            const card = document.createElement('div');
            card.className = 'album-card';
            card.innerHTML = `
                <img src="${album.cover}" alt="${album.title}">
                <div class="album-card-content">
                    <h3>${album.title}</h3>
                    <p>${album.artist}</p>
                    <small>${album.year} • ${album.songCount} songs</small>
                </div>
            `;
            card.addEventListener('click', () => this.showAlbumSongs(album));
            container.appendChild(card);
        });
    }

    playSongOrAlbum(item) {
        if (item.type === 'song') {
            const song = musicData.songs.find(s => s.id === item.id);
            if (song) {
                player.playSong(song);
            }
        } else {
            const album = musicData.albums.find(a => a.id === item.id);
            if (album) {
                this.showAlbumSongs(album);
            }
        }
    }

    showArtistSongs(artist) {
        const songs = musicData.songs.filter(s => s.artist === artist.name);
        this.displayPlaylist(`${artist.name} - Songs`, songs);
    }

    showAlbumSongs(album) {
        const songs = musicData.songs.filter(s => s.album === album.title);
        this.displayPlaylist(album.title, songs);
    }

    displayPlaylist(title, songs) {
        document.getElementById('featuredSection').classList.add('hidden');
        document.getElementById('artistsSection').classList.add('hidden');
        document.getElementById('albumsSection').classList.add('hidden');

        const playlistView = document.getElementById('playlistView');
        document.getElementById('playlistTitle').textContent = title;

        const container = document.getElementById('playlistSongs');
        container.innerHTML = '';

        songs.forEach((song, index) => {
            const songEl = document.createElement('div');
            songEl.className = 'song-result';
            songEl.innerHTML = `
                <div class="song-result-info">
                    <img src="${song.cover}" alt="${song.title}" class="song-result-img">
                    <div class="song-result-details">
                        <h4>${song.title}</h4>
                        <p>${song.artist} • ${this.formatDuration(song.duration)}</p>
                    </div>
                </div>
                <div class="song-result-actions">
                    <button class="icon-btn like-btn"><i class="far fa-heart"></i></button>
                    <button class="icon-btn"><i class="fas fa-ellipsis-h"></i></button>
                </div>
            `;

            songEl.addEventListener('click', () => {
                player.playPlaylist(songs, index);
            });

            // Like functionality
            const likeBtn = songEl.querySelector('.like-btn');
            likeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!auth.isLoggedIn()) {
                    alert('Please login to like songs');
                    return;
                }

                if (auth.isLiked(song.id)) {
                    auth.unlikeSong(song.id);
                    likeBtn.innerHTML = '<i class="far fa-heart"></i>';
                } else {
                    auth.likeSong(song.id);
                    likeBtn.innerHTML = '<i class="fas fa-heart"></i>';
                }
            });

            if (auth.isLiked(song.id)) {
                likeBtn.innerHTML = '<i class="fas fa-heart"></i>';
            }

            container.appendChild(songEl);
        });

        playlistView.classList.remove('hidden');

        // Back button
        document.querySelector('.back-btn').addEventListener('click', () => this.goBack());
    }

    goBack() {
        document.getElementById('playlistView').classList.add('hidden');
        document.getElementById('featuredSection').classList.remove('hidden');
        document.getElementById('artistsSection').classList.remove('hidden');
        document.getElementById('albumsSection').classList.remove('hidden');
        document.getElementById('searchResults').classList.add('hidden');
    }

    search() {
        const query = document.getElementById('searchInput').value.toLowerCase();

        if (!query) {
            this.goBack();
            return;
        }

        const results = musicData.songs.filter(song =>
            song.title.toLowerCase().includes(query) ||
            song.artist.toLowerCase().includes(query) ||
            song.album.toLowerCase().includes(query)
        );

        this.displaySearchResults(results);
    }

    displaySearchResults(results) {
        document.getElementById('featuredSection').classList.add('hidden');
        document.getElementById('artistsSection').classList.add('hidden');
        document.getElementById('albumsSection').classList.add('hidden');
        document.getElementById('playlistView').classList.add('hidden');

        const searchResults = document.getElementById('searchResults');
        const container = document.getElementById('resultsContainer');
        container.innerHTML = '';

        if (results.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: rgba(255,255,255,0.5);">No songs found</p>';
            searchResults.classList.remove('hidden');
            return;
        }

        results.forEach((song, index) => {
            const songEl = document.createElement('div');
            songEl.className = 'song-result';
            songEl.innerHTML = `
                <div class="song-result-info">
                    <img src="${song.cover}" alt="${song.title}" class="song-result-img">
                    <div class="song-result-details">
                        <h4>${song.title}</h4>
                        <p>${song.artist} • ${this.formatDuration(song.duration)}</p>
                    </div>
                </div>
                <div class="song-result-actions">
                    <button class="icon-btn like-btn"><i class="far fa-heart"></i></button>
                </div>
            `;

            songEl.addEventListener('click', () => {
                player.playPlaylist(results, index);
            });

            const likeBtn = songEl.querySelector('.like-btn');
            likeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!auth.isLoggedIn()) {
                    alert('Please login to like songs');
                    return;
                }

                if (auth.isLiked(song.id)) {
                    auth.unlikeSong(song.id);
                    likeBtn.innerHTML = '<i class="far fa-heart"></i>';
                } else {
                    auth.likeSong(song.id);
                    likeBtn.innerHTML = '<i class="fas fa-heart"></i>';
                }
            });

            if (auth.isLiked(song.id)) {
                likeBtn.innerHTML = '<i class="fas fa-heart"></i>';
            }

            container.appendChild(songEl);
        });

        searchResults.classList.remove('hidden');
    }

    showPlaylists() {
        if (!auth.isLoggedIn()) {
            alert('Please login first');
            return;
        }

        const playlists = auth.getPlaylists();

        if (playlists.length === 0) {
            const create = confirm('No playlists yet. Create one?');
            if (create) this.showCreatePlaylistModal();
            return;
        }

        const playlistNames = playlists.map((_, i) => `${i + 1}. ${playlists[i].name}`).join('\n');
        const input = prompt(`Your Playlists:\n${playlistNames}\n\nEnter number to view (or leave blank to create new):`);

        if (input === null) return;

        if (input === '' || input === '0') {
            this.showCreatePlaylistModal();
        } else {
            const index = parseInt(input) - 1;
            if (index >= 0 && index < playlists.length) {
                this.displayPlaylist(playlists[index].name, 
                    musicData.songs.filter(s => playlists[index].songs.includes(s.id)));
            }
        }
    }

    showCreatePlaylistModal() {
        const modal = document.getElementById('playlistModal');
        modal.classList.remove('hidden');

        const close = modal.querySelector('.close');
        close.addEventListener('click', () => modal.classList.add('hidden'));

        window.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.add('hidden');
        });
    }

    createPlaylist() {
        const name = document.getElementById('playlistName').value;
        const desc = document.getElementById('playlistDesc').value;

        if (!name) {
            alert('Please enter a playlist name');
            return;
        }

        auth.createPlaylist(name, desc);
        alert('Playlist created!');

        document.getElementById('playlistName').value = '';
        document.getElementById('playlistDesc').value = '';
        document.getElementById('playlistModal').classList.add('hidden');
    }

    showLikedSongs() {
        if (!auth.isLoggedIn()) {
            alert('Please login first');
            return;
        }

        const liked = auth.getLikedSongs();

        if (liked.length === 0) {
            alert('No liked songs yet');
            return;
        }

        this.displayPlaylist('Liked Songs', liked);
    }

    formatDuration(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // Local Music Management
    openFileUpload() {
        document.getElementById('musicFileInput').click();
    }

    handleMusicUpload(e) {
        const files = Array.from(e.target.files);
        const localMusic = this.getLocalMusic();

        files.forEach(file => {
            // Create a file reader to read the file
            const reader = new FileReader();
            
            reader.onload = (event) => {
                const song = {
                    id: `local-${Date.now()}-${Math.random()}`,
                    title: file.name.replace(/\.[^/.]+$/, ''),
                    artist: 'Local File',
                    album: 'My Music',
                    duration: 0,
                    genre: 'Local',
                    cover: 'https://via.placeholder.com/200/00ff00/000?text=Local+File',
                    url: event.target.result,
                    isLocal: true
                };

                localMusic.push(song);
                this.saveLocalMusic(localMusic);
            };

            reader.readAsDataURL(file);
        });

        // Clear the input
        e.target.value = '';
        
        // Show success message
        setTimeout(() => {
            this.renderLocalMusic();
            alert(`Added ${files.length} song(s) to your library!`);
        }, 500);
    }

    getLocalMusic() {
        return JSON.parse(localStorage.getItem('localMusic')) || [];
    }

    saveLocalMusic(music) {
        localStorage.setItem('localMusic', JSON.stringify(music));
    }

    renderLocalMusic() {
        const localMusic = this.getLocalMusic();
        const container = document.getElementById('localMusicList');

        if (localMusic.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: rgba(255,255,255,0.5); padding: 2rem;">No local music added yet. Click "Add Music" to upload.</p>';
            return;
        }

        container.innerHTML = '';

        localMusic.forEach((song, index) => {
            const card = document.createElement('div');
            card.className = 'local-music-card';
            card.innerHTML = `
                <div class="local-music-info">
                    <div class="local-music-icon">🎵</div>
                    <div class="local-music-details">
                        <h4>${song.title}</h4>
                        <p>${song.artist}</p>
                    </div>
                </div>
                <div class="local-music-actions">
                    <button class="icon-btn" title="Play"><i class="fas fa-play"></i></button>
                    <button class="icon-btn" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            `;

            // Play button
            card.querySelector('.fa-play').parentElement.addEventListener('click', (e) => {
                e.stopPropagation();
                player.playSong(song);
            });

            // Delete button
            card.querySelector('.fa-trash').parentElement.addEventListener('click', (e) => {
                e.stopPropagation();
                const updatedMusic = localMusic.filter((_, i) => i !== index);
                this.saveLocalMusic(updatedMusic);
                this.renderLocalMusic();
                alert('Song removed from library');
            });

            // Play on card click
            card.addEventListener('click', () => {
                player.playSong(song);
            });

            container.appendChild(card);
        });

        // Add all local music to musicData for search
        this.updateMusicDataWithLocal();
    }

    updateMusicDataWithLocal() {
        const localMusic = this.getLocalMusic();
        // Filter out old local music and add new ones
        musicData.songs = musicData.songs.filter(s => !s.isLocal);
        musicData.songs.push(...localMusic);
    }
}

// Initialize App
const app = new MusicApp();
