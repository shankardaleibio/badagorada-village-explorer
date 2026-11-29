# BADAGORADA VILLAGE EXPLORER

**Explore the beauty of our village.**

An interactive, mobile-friendly 3D open-world village exploration website inspired by GTA 6 and modeled after **Badagorada, Odisha, India**. Built with Three.js, HTML, CSS, JavaScript, and PWA support for Android Chrome.

---

## Features

- **3D Badagorada Environment**: New Jagannath Road, Village T-Junction, Shree Ram Temple (three Kalinga-style spires, arched mandapa, bamboo scaffolding), Health & Wellness Sub-Center, Badagorada Village Pond & Ghat, Checkered Shrine & Thatched Hut, Village Courtyard & Colorful Houses, Local Shops (Maa Ram Chandi Store & Jitu Photo Studio), coconut & banyan trees, electric poles & overhead wires, and parked vehicles.
- **Mobile & Desktop Controls**:
  - **Android / Mobile**: Left virtual joystick, right-side touch-and-drag 360° camera look, Jump button, portrait & landscape support.
  - **Desktop**: `WASD` / Arrow keys to move, click-to-look (or drag) mouse camera, `Space` to jump, `ESC` to release cursor.
- **Explorer Tools**: Dynamic Village Location Indicator, Fast-Travel Landmark Menu (`Places`), 10-Photo Real Village Gallery with Lightbox Viewer, 3D Screenshot Capture (`Snap`), Village Ambience Audio toggle, and Controls Help panel.
- **PWA & Offline Support**: Installable on Android Chrome via `manifest.json` and offline shell caching via `sw.js`.

---

## Project Structure

```text
badagorada-village-explorer/
├── index.html
├── style.css
├── game.js
├── manifest.json
├── sw.js
├── README.md
└── assets/
    ├── icon-192.png
    ├── icon-512.png
    ├── main-road-shrine-hut.jpg
    ├── new-jagannath-road-pond.jpg
    ├── village-pond-ghat.jpg
    ├── village-courtyard-houses.jpg
    ├── shree-ram-temple.jpg
    ├── temple-health-center.jpg
    ├── pond-panoramic-view.jpg
    ├── road-transformer-green-shop.jpg
    ├── village-road-junction.jpg
    └── badagorada-satellite-map.jpg
```

---

## How to Publish on GitHub Pages & Install on Android

1. **Create a GitHub Repository**:
   - Go to [github.com](https://github.com) and sign in.
   - Click **+** → **New repository**.
   - Name it **`badagorada-village-explorer`**, set it to **Public**, and click **Create repository**.
2. **Upload All Files**:
   - Click **Add file** → **Upload files**.
   - Drag and drop all files (`index.html`, `style.css`, `game.js`, `manifest.json`, `sw.js`, `README.md`) and the `assets/` folder (keeping the `assets/` folder intact).
   - Click **Commit changes**.
3. **Enable GitHub Pages**:
   - Open **Settings** → **Pages**.
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select **Branch: `main`** and folder **`/ (root)`**, then click **Save**.
   - Wait 1–2 minutes for your live URL: `https://<your-username>.github.io/badagorada-village-explorer/`.
4. **Open in Android Chrome & Install**:
   - Open your GitHub Pages URL in **Google Chrome** on Android.
   - Tap the **⋮** menu (top right) → **Add to Home screen** / **Install app** (or tap the in-app **Install App** button on the title screen).
   - Launch **Badagorada 3D** from your phone's Home screen!
