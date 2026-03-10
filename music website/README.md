# SoundWave - Music Streaming Platform

A modern, fully-functional music streaming website built with HTML, CSS, and JavaScript. This application features user authentication, music player, playlist management, and search functionality.

## Features

✨ **User Authentication**
- Sign up and login system
- Persistent user sessions
- User-specific data management

🎵 **Music Player**
- Play, pause, next, previous controls
- Progress bar with seek functionality
- Volume control
- Current time and duration display
- Album art display

📚 **Music Library**
- Featured songs section
- Popular artists showcase
- Trending albums
- 18+ song collection with multiple genres

🔍 **Search Functionality**
- Search songs by title, artist, or album
- Real-time search results
- Instant playback from search results

❤️ **Liked Songs**
- Like/unlike songs
- Persistent liked songs collection
- View all liked songs in a dedicated section

🎵 **Playlist Management**
- Create custom playlists
- Add/remove songs from playlists
- View all personal playlists
- Persistent storage

📱 **Responsive Design**
- Mobile-friendly interface
- Desktop and tablet optimized
- Smooth animations and transitions

## Project Structure

```
music website/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # All styling and responsive design
├── js/
│   ├── app.js             # Main application logic
│   ├── auth.js            # Authentication system
│   └── player.js          # Music player functionality
├── data/
│   └── music-data.js      # Mock music data (artists, songs, albums)
└── README.md              # This file
```

## Getting Started

### Option 1: Open Directly
1. Navigate to the project folder
2. Double-click `index.html` to open in your default browser

### Option 2: Use a Local Server (Recommended)
For better performance and to avoid CORS issues:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if installed)
npx http-server
```

Then open your browser and go to `http://localhost:8000`

## How to Use

### 1. Browse Music
- View featured songs, popular artists, and trending albums on the homepage
- Click on any song, artist, or album to see more details

### 2. Authentication
- Click "Login" button in the top right
- Sign up with username, email, and password OR login with existing credentials
- Your session is saved in the browser

### 3. Play Music
- Click any song to start playing
- Use player controls at the bottom:
  - ⏯️ Play/Pause
  - ⏭️ Next song
  - ⏮️ Previous song
  - 🔊 Volume control
  - Progress bar to seek

### 4. Like Songs
- Click the heart icon in the player to like current song
- Access liked songs from user menu (❤️ Liked Songs)

### 5. Create Playlists
- Click the user menu icon in the top right
- Select "My Playlists"
- Create a new playlist or select existing one
- Click the "+" icon in the player to add current song to any playlist

### 6. Search
- Use the search bar in the navbar
- Search by song title, artist name, or album
- Click any result to play

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - Pure JS without frameworks
- **Local Storage** - For persistent data storage
- **Font Awesome Icons** - Beautiful icons

## Features Details

### Mock Data
The app comes with pre-loaded music data including:
- 6 featured artists
- 6 trending albums
- 18 sample songs
- Multiple genres: Pop, Electronic, R&B, Rock, Jazz, Classical

### Data Persistence
- User accounts stored in browser localStorage
- Login sessions persist across page refreshes
- Liked songs and playlists saved locally
- Created playlists associated with user accounts

### Audio
- Uses external audio samples from SoundHelix
- Full playback controls
- Duration tracking and progress display

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Color Scheme

- Primary: Cyan (#00d4ff)
- Secondary: Dark Blue (#16213e)
- Accent: Light (#1a1a2e)
- Accent Red: #ff4444 (for likes)

## Future Enhancements

Potential features to add:
- Backend server for real music streaming
- User recommendations based on listening history
- Social features (share playlists, follow artists)
- Offline listening
- Audio visualization during playback
- Genre-based filtering
- Recently played songs
- Queue management

## Testing Credentials

Since this is a demo, you can:
1. Create a new account with any email/password combination
2. Try the demo with: 
   - Email: demo@example.com
   - Password: demo123

## Notes

- This is a frontend demo with mock data
- Audio files are from external sample sources
- User data is stored locally in the browser (no server backend)
- For production use, implement a proper backend server
- Audio playback may require user interaction in some browsers (autoplay policies)

## License

Free to use and modify for personal or commercial projects.

## Support

For issues or questions, check:
- Browser console for error messages (F12)
- Ensure all files are in the correct directories
- Clear browser cache if experiencing issues

Enjoy your music! 🎵
