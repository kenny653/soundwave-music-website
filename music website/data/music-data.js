// Mock Music Data
const musicData = {
    artists: [
        { id: 1, name: 'The Harmonics', genre: 'Pop', followers: 250000, avatar: '🎤' },
        { id: 2, name: 'Jazz Masters', genre: 'Jazz', followers: 180000, avatar: '🎷' },
        { id: 3, name: 'Electric Pulse', genre: 'Electronic', followers: 320000, avatar: '⚡' },
        { id: 4, name: 'Soul Singers', genre: 'R&B', followers: 210000, avatar: '🎵' },
        { id: 5, name: 'Rock Revolution', genre: 'Rock', followers: 290000, avatar: '🎸' },
        { id: 6, name: 'Classical Dreams', genre: 'Classical', followers: 150000, avatar: '🎻' }
    ],

    albums: [
        {
            id: 1,
            title: 'Neon Nights',
            artist: 'Electric Pulse',
            genre: 'Electronic',
            year: 2024,
            cover: 'https://via.placeholder.com/200/00d4ff/000?text=Neon+Nights',
            songCount: 12
        },
        {
            id: 2,
            title: 'Vintage Soul',
            artist: 'Soul Singers',
            genre: 'R&B',
            year: 2023,
            cover: 'https://via.placeholder.com/200/ff6b6b/000?text=Vintage+Soul',
            songCount: 10
        },
        {
            id: 3,
            title: 'Rock Legends',
            artist: 'Rock Revolution',
            genre: 'Rock',
            year: 2024,
            cover: 'https://via.placeholder.com/200/ffd700/000?text=Rock+Legends',
            songCount: 14
        },
        {
            id: 4,
            title: 'Jazz Vibes',
            artist: 'Jazz Masters',
            genre: 'Jazz',
            year: 2023,
            cover: 'https://via.placeholder.com/200/4ecdc4/000?text=Jazz+Vibes',
            songCount: 8
        },
        {
            id: 5,
            title: 'Pop Perfection',
            artist: 'The Harmonics',
            genre: 'Pop',
            year: 2024,
            cover: 'https://via.placeholder.com/200/ff1493/000?text=Pop+Perfect',
            songCount: 11
        },
        {
            id: 6,
            title: 'Symphony of Sound',
            artist: 'Classical Dreams',
            genre: 'Classical',
            year: 2023,
            cover: 'https://via.placeholder.com/200/9370db/000?text=Symphony',
            songCount: 15
        }
    ],

    songs: [
        // Electric Pulse - Neon Nights
        { id: 1, title: 'Neon Lights', artist: 'Electric Pulse', album: 'Neon Nights', duration: 240, genre: 'Electronic', cover: 'https://via.placeholder.com/200/00d4ff/000?text=Neon+Lights', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
        { id: 2, title: 'Digital Dreams', artist: 'Electric Pulse', album: 'Neon Nights', duration: 215, genre: 'Electronic', cover: 'https://via.placeholder.com/200/00d4ff/000?text=Digital+Dreams', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
        { id: 3, title: 'Cyber Highway', artist: 'Electric Pulse', album: 'Neon Nights', duration: 260, genre: 'Electronic', cover: 'https://via.placeholder.com/200/00d4ff/000?text=Cyber+Highway', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },

        // Soul Singers - Vintage Soul
        { id: 4, title: 'Soulful Nights', artist: 'Soul Singers', album: 'Vintage Soul', duration: 245, genre: 'R&B', cover: 'https://via.placeholder.com/200/ff6b6b/000?text=Soulful+Nights', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
        { id: 5, title: 'Love & Magic', artist: 'Soul Singers', album: 'Vintage Soul', duration: 235, genre: 'R&B', cover: 'https://via.placeholder.com/200/ff6b6b/000?text=Love+Magic', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
        { id: 6, title: 'Midnight Groove', artist: 'Soul Singers', album: 'Vintage Soul', duration: 250, genre: 'R&B', cover: 'https://via.placeholder.com/200/ff6b6b/000?text=Midnight+Groove', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },

        // Rock Revolution - Rock Legends
        { id: 7, title: 'Thunder Road', artist: 'Rock Revolution', album: 'Rock Legends', duration: 280, genre: 'Rock', cover: 'https://via.placeholder.com/200/ffd700/000?text=Thunder+Road', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
        { id: 8, title: 'Stone Hearts', artist: 'Rock Revolution', album: 'Rock Legends', duration: 255, genre: 'Rock', cover: 'https://via.placeholder.com/200/ffd700/000?text=Stone+Hearts', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
        { id: 9, title: 'Electric Storm', artist: 'Rock Revolution', album: 'Rock Legends', duration: 265, genre: 'Rock', cover: 'https://via.placeholder.com/200/ffd700/000?text=Electric+Storm', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' },

        // Jazz Masters - Jazz Vibes
        { id: 10, title: 'Smooth Jazz', artist: 'Jazz Masters', album: 'Jazz Vibes', duration: 220, genre: 'Jazz', cover: 'https://via.placeholder.com/200/4ecdc4/000?text=Smooth+Jazz', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3' },
        { id: 11, title: 'Blue Note', artist: 'Jazz Masters', album: 'Jazz Vibes', duration: 235, genre: 'Jazz', cover: 'https://via.placeholder.com/200/4ecdc4/000?text=Blue+Note', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3' },
        { id: 12, title: 'Improvisation', artist: 'Jazz Masters', album: 'Jazz Vibes', duration: 245, genre: 'Jazz', cover: 'https://via.placeholder.com/200/4ecdc4/000?text=Improvisation', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3' },

        // The Harmonics - Pop Perfection
        { id: 13, title: 'Pop Paradise', artist: 'The Harmonics', album: 'Pop Perfection', duration: 215, genre: 'Pop', cover: 'https://via.placeholder.com/200/ff1493/000?text=Pop+Paradise', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3' },
        { id: 14, title: 'Sunshine Days', artist: 'The Harmonics', album: 'Pop Perfection', duration: 205, genre: 'Pop', cover: 'https://via.placeholder.com/200/ff1493/000?text=Sunshine+Days', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3' },
        { id: 15, title: 'Dancing Stars', artist: 'The Harmonics', album: 'Pop Perfection', duration: 225, genre: 'Pop', cover: 'https://via.placeholder.com/200/ff1493/000?text=Dancing+Stars', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3' },

        // Classical Dreams - Symphony of Sound
        { id: 16, title: 'Grand Symphony', artist: 'Classical Dreams', album: 'Symphony of Sound', duration: 320, genre: 'Classical', cover: 'https://via.placeholder.com/200/9370db/000?text=Grand+Symphony', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3' },
        { id: 17, title: 'Elegant Waltz', artist: 'Classical Dreams', album: 'Symphony of Sound', duration: 215, genre: 'Classical', cover: 'https://via.placeholder.com/200/9370db/000?text=Elegant+Waltz', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3' },
        { id: 18, title: 'Timeless Melody', artist: 'Classical Dreams', album: 'Symphony of Sound', duration: 240, genre: 'Classical', cover: 'https://via.placeholder.com/200/9370db/000?text=Timeless+Melody', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3' }
    ],

    featured: [
        { id: 1, title: 'Neon Lights', artist: 'Electric Pulse', type: 'song', cover: 'https://via.placeholder.com/250/00d4ff/000?text=Neon+Lights', description: 'Latest Electronic Hit' },
        { id: 2, title: 'Soulful Nights', artist: 'Soul Singers', type: 'song', cover: 'https://via.placeholder.com/250/ff6b6b/000?text=Soulful+Nights', description: 'R&B Sensation' },
        { id: 3, title: 'Thunder Road', artist: 'Rock Revolution', type: 'album', cover: 'https://via.placeholder.com/250/ffd700/000?text=Thunder+Road', description: 'Rock Album' },
        { id: 4, title: 'Jazz Vibes', artist: 'Jazz Masters', type: 'album', cover: 'https://via.placeholder.com/250/4ecdc4/000?text=Jazz+Vibes', description: 'Smooth Jazz Collection' }
    ]
};
