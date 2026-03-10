// Authentication Logic
class Auth {
    constructor() {
        this.currentUser = this.loadUser();
        this.users = JSON.parse(localStorage.getItem('musicUsers')) || [];
        this.likedSongs = JSON.parse(localStorage.getItem('likedSongs')) || [];
        this.playlists = JSON.parse(localStorage.getItem('playlists')) || [];
    }

    registerUser(username, email, password) {
        // Check if user already exists
        if (this.users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }

        const user = {
            id: Date.now(),
            username,
            email,
            password: this.hashPassword(password),
            createdAt: new Date().toISOString()
        };

        this.users.push(user);
        localStorage.setItem('musicUsers', JSON.stringify(this.users));
        return { success: true, message: 'Registration successful' };
    }

    loginUser(email, password) {
        const user = this.users.find(u => u.email === email);

        if (!user || !this.verifyPassword(password, user.password)) {
            return { success: false, message: 'Invalid email or password' };
        }

        this.currentUser = user;
        this.saveUser(user);
        return { success: true, user };
    }

    logoutUser() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    saveUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser = user;
    }

    loadUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    hashPassword(password) {
        // Simple hash (in production, use proper hashing)
        return btoa(password);
    }

    verifyPassword(password, hash) {
        return this.hashPassword(password) === hash;
    }

    likeSong(songId) {
        if (!this.currentUser) return;
        
        if (!this.likedSongs.includes(songId)) {
            this.likedSongs.push(songId);
            localStorage.setItem('likedSongs', JSON.stringify(this.likedSongs));
        }
    }

    unlikeSong(songId) {
        if (!this.currentUser) return;
        
        this.likedSongs = this.likedSongs.filter(id => id !== songId);
        localStorage.setItem('likedSongs', JSON.stringify(this.likedSongs));
    }

    isLiked(songId) {
        return this.likedSongs.includes(songId);
    }

    createPlaylist(name, description = '') {
        if (!this.currentUser) return;

        const playlist = {
            id: Date.now(),
            name,
            description,
            songs: [],
            createdAt: new Date().toISOString(),
            userId: this.currentUser.id
        };

        this.playlists.push(playlist);
        localStorage.setItem('playlists', JSON.stringify(this.playlists));
        return playlist;
    }

    getPlaylists() {
        if (!this.currentUser) return [];
        return this.playlists.filter(p => p.userId === this.currentUser.id);
    }

    addToPlaylist(playlistId, songId) {
        const playlist = this.playlists.find(p => p.id === playlistId);
        if (playlist && !playlist.songs.includes(songId)) {
            playlist.songs.push(songId);
            localStorage.setItem('playlists', JSON.stringify(this.playlists));
        }
    }

    removeFromPlaylist(playlistId, songId) {
        const playlist = this.playlists.find(p => p.id === playlistId);
        if (playlist) {
            playlist.songs = playlist.songs.filter(id => id !== songId);
            localStorage.setItem('playlists', JSON.stringify(this.playlists));
        }
    }

    deletePlaylist(playlistId) {
        this.playlists = this.playlists.filter(p => p.id !== playlistId);
        localStorage.setItem('playlists', JSON.stringify(this.playlists));
    }

    getLikedSongs() {
        return musicData.songs.filter(song => this.likedSongs.includes(song.id));
    }
}

// Initialize Auth
const auth = new Auth();
