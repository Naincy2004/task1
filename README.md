# Flappy Bird - 4 Controls

A complete, playable clone of Flappy Bird with 4 distinct controls, built with HTML5 Canvas, CSS3, JavaScript, and an optional Python Flask backend.

![Flappy Bird Game](https://img.shields.io/badge/Game-Flappy%20Bird-blue) ![Controls](https://img.shields.io/badge/Controls-4-green) ![Tech](https://img.shields.io/badge/Tech-HTML5%20%7C%20CSS3%20%7C%20JS%20%7C%20Flask-orange)

## 🎮 Game Features

- **Classic Flappy Bird gameplay** with gravity-based physics
- **4 Distinct Controls**:
  - **Up** (Space/W/ArrowUp): Make the bird flap upward
  - **Down** (S/ArrowDown): Push the bird downward faster
  - **Pause** (P): Toggle pause/resume the game
  - **Restart** (R): Restart the game after game over
- **Smooth animations** and responsive design
- **Score tracking** with local high score persistence
- **Collision detection** with pipes and ground
- **Progressive Web App** (PWA) support for mobile installation

## 🚀 Quick Start

### Option 1: Browser-Only (Simplest)

1. **Download** all files to a folder
2. **Open** `index.html` in any modern web browser
3. **Start playing!** Press Space to begin

### Option 2: Flask Server (Recommended)

1. **Install Python** (3.7+ recommended)
2. **Install Flask**:
   ```bash
   pip install flask flask-cors
   ```
3. **Run the server**:
   ```bash
   python server.py
   ```
4. **Open** http://localhost:5000 in your browser

## 📁 Project Structure

```
flappy_word/
├── index.html          # Main game page
├── style.css           # Game styling and layout
├── game.js            # Core game logic and controls
├── server.py          # Flask backend server
├── manifest.json      # PWA configuration
└── README.md          # This file
```

## 🎯 Controls Summary

| Action | Keys | Description |
|--------|------|-------------|
| **Flap Up** | `Space`, `W`, `↑` | Makes the bird jump upward |
| **Dive Down** | `S`, `↓` | Pushes the bird downward faster |
| **Pause/Resume** | `P` | Toggles game pause state |
| **Restart** | `R` | Restarts game after game over |

## 🛠 Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Python Flask (optional)
- **Canvas API**: For game rendering
- **Local Storage**: For high score persistence
- **PWA**: Progressive Web App capabilities

## 🎨 Game Assets

All visual elements are created programmatically using:
- **Canvas 2D API** for drawing
- **CSS gradients** for sky and ground
- **SVG icons** embedded in the PWA manifest
- **No external image files** required

## 📱 Progressive Web App (PWA)

The game can be installed as a PWA on mobile devices:
- **Manifest**: `manifest.json` provides app metadata
- **Installable**: Add to home screen on mobile browsers
- **Offline-ready**: Works without internet connection
- **App-like experience**: Full-screen, standalone mode

## 🔧 Flask API Endpoints

When running the Flask server:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Serves the main game page |
| `/api/score` | GET | Retrieve top 10 high scores |
| `/api/score` | POST | Submit a new score |
| `/api/health` | GET | Server health check |

### API Usage Examples

**Get high scores:**
```bash
curl http://localhost:5000/api/score
```

**Submit a score:**
```bash
curl -X POST http://localhost:5000/api/score \
  -H "Content-Type: application/json" \
  -d '{"score": 25, "player_name": "Player1"}'
```

## 🎮 Game Mechanics

### Physics
- **Gravity**: Constant downward acceleration
- **Jump Power**: -12 pixels per frame upward
- **Dive Power**: +8 pixels per frame downward
- **Rotation**: Bird tilts based on velocity

### Collision Detection
- **Pipes**: Rectangle-based collision with pipe boundaries
- **Ground/Ceiling**: Boundary collision detection
- **Scoring**: Points awarded when passing through pipe gaps

### Game States
- **Start**: Initial screen with instructions
- **Playing**: Active gameplay
- **Paused**: Game suspended, can resume
- **Game Over**: End state, can restart

## 🧪 Testing Checklist

- [ ] Bird moves with gravity and can flap up/down
- [ ] Collisions with pipes and ground end the game
- [ ] Pipes spawn randomly and scoring increments correctly
- [ ] Pause/Restart controls work properly
- [ ] Local demo runs successfully in browser
- [ ] Flask server serves files and API correctly
- [ ] README clearly explains setup and controls
- [ ] All 4 controls function as expected

## 📹 Demo Recording

**Record a 45-90 second screen demo showing:**
1. Game startup and controls explanation
2. Playing with all 4 controls:
   - Space/W/↑ for flapping up
   - S/↓ for diving down
   - P for pausing/resuming
   - R for restarting after game over
3. Score progression and game over
4. High score persistence

## 🚀 Deployment

### Local Development
- Use Flask server for full functionality
- Hot reload for development
- API testing capabilities

### Production Deployment
- **Static hosting**: Upload files to any web server
- **Cloud platforms**: Deploy Flask app to Heroku, Railway, etc.
- **CDN**: Serve static files from CDN for better performance

## 🔧 Customization

### Game Configuration
Modify `GAME_CONFIG` in `game.js`:
```javascript
const GAME_CONFIG = {
    gravity: 0.6,        // Gravity strength
    jumpPower: -12,      // Upward jump force
    divePower: 8,        // Downward dive force
    pipeWidth: 60,       // Pipe width in pixels
    pipeGap: 150,        // Gap between pipes
    pipeSpeed: 2,        // Horizontal pipe speed
    pipeSpawnRate: 90,   // Frames between pipe spawns
    birdSize: 20         // Bird size in pixels
};
```

### Visual Customization
- **Colors**: Modify CSS variables and canvas fill styles
- **Bird appearance**: Update drawing code in `render()` function
- **Background**: Change gradient colors in CSS
- **UI**: Customize button styles and layout

## 🐛 Troubleshooting

### Common Issues

**Game won't start:**
- Check browser console for JavaScript errors
- Ensure all files are in the same directory
- Try refreshing the page

**Controls not working:**
- Make sure the game canvas has focus
- Check if browser is blocking keyboard events
- Try clicking on the game area first

**Flask server issues:**
- Ensure Python and Flask are installed
- Check if port 5000 is available
- Try running with `python3 server.py`

**PWA installation:**
- Use HTTPS for PWA features
- Check browser PWA support
- Ensure manifest.json is accessible

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the browser console for errors
3. Ensure all dependencies are properly installed
4. Create an issue with detailed information about your setup

---

**Enjoy playing Flappy Bird with 4 Controls!** 🐦🎮
