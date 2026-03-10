# 🎵 SoundWave - Installation & Usage Guide

## Quick Start

Your music website is now ready as a **standalone application**! Here are the files that were created:

### Files in your installation:

```
c:\Users\leadership cement\Desktop\music website\
├── SoundWave.vbs           ← Click this to run the app!
├── run-soundwave.bat       ← Backend launcher script
├── create-shortcut.bat     ← Creates desktop shortcut
├── index.html              ← Main website file
├── css/
├── js/
├── data/
└── ...other files
```

---

## 🚀 Methods to Launch Your App

### Method 1: Direct Launch (Easiest)
1. Go to: `c:\Users\leadership cement\Desktop\music website\`
2. **Double-click `SoundWave.vbs`**
3. Your music app will open in your default browser!

### Method 2: Create Desktop Shortcut
1. In the music website folder, **double-click `create-shortcut.bat`**
2. A shortcut will appear on your desktop labeled "SoundWave"
3. **Double-click the shortcut** anytime to launch the app

### Method 3: Run Batch File
1. Double-click `run-soundwave.bat` in the music website folder
2. A terminal window will appear (ignore it)
3. Your browser will open automatically

### Method 4: From Command Line
```powershell
cd "c:\Users\leadership cement\Desktop\music website"
.\SoundWave.vbs
```

---

## ✨ What Happens When You Launch

1. **Local server starts** (automatically detects Python or Node.js)
2. **Browser opens** automatically to your music website
3. **Full functionality available**:
   - Browse featured songs & artists
   - Upload your own music files
   - Create playlists
   - Search music library
   - Like/unlike songs
   - User authentication

---

## 📝 System Requirements

- **Windows** (7, 8, 10, 11)
- **Web Browser** (Chrome, Firefox, Edge, Safari)
- **Python 3.x** OR **Node.js** (optional - for better performance)

If neither Python nor Node.js is installed, the app will still work but may run slower.

---

## 🎛️ Customization

**Change the port number:**
- Open `run-soundwave.bat` with Notepad
- Change `8888` to any available port number
- Save and restart

**Add to startup:**
- Copy the `SoundWave.vbs` file
- Press `Win + R`, type `shell:startup`, press Enter
- Paste the file to auto-launch on startup

---

## ⚙️ Troubleshooting

### "Windows protected your PC" warning
- Click "More info"
- Click "Run anyway"
- This happens on first run, it's safe

### Browser doesn't open automatically
- The server started successfully
- Manually open your browser and go to `http://localhost:8888`

### "Port already in use" error
- Another app is using port 8888
- Close the other app, or change port in `run-soundwave.bat`

### Music files won't play
- Ensure your audio files are in common formats: MP3, WAV, OGG, M4A
- Check browser console (F12) for errors

---

## 📦 Distribution

Want to share this app with others?

1. Create a ZIP file of the entire `music website` folder
2. Share the ZIP file
3. They extract it and run `SoundWave.vbs`

**No installation needed!** It's completely portable.

---

## 🔐 Privacy & Security

- ✅ All data stored locally (no cloud upload)
- ✅ No tracking or analytics
- ✅ No internet connection required (after startup)
- ✅ Your music files are completely private

---

## 💾 Backup Your Data

Your user accounts, playlists, and liked songs are stored in browser localStorage.

**To backup:**
```
Open DevTools (F12) → Application → Local Storage → Copy data
```

---

## 🆘 Getting Help

If you encounter issues:
1. Open the browser's Developer Console (F12)
2. Check for error messages
3. Ensure the music website folder has all files
4. Try a different browser
5. Restart your computer

---

## 🎉 You're All Set!

Your music streaming application is ready to use. Simply:
- **Double-click `SoundWave.vbs`** to launch
- Or run **`create-shortcut.bat`** to add a desktop icon

Enjoy your music! 🎵

---

**Version:** 1.0  
**Created:** March 2026  
**License:** Free to use and distribute
