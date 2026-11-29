/* Badagorada Village Explorer - 3D Open-World Experience (Three.js r128) */
(function () {
  'use strict';

  // --- Village Photo Gallery Data (10 real photos) ---
  var VILLAGE_PHOTOS = [
    {
      src: './assets/main-road-shrine-hut.jpg',
      title: 'Main Road, Checkered Shrine & Thatched Hut',
      desc: 'Checkered-tile shrine building, blue Temple sign, thatched hut, and villager with bicycle along the main road.'
    },
    {
      src: './assets/new-jagannath-road-pond.jpg',
      title: 'New Jagannath Road & Banyan Canopy',
      desc: 'Shaded stretch of New Jagannath Road with spreading banyan tree, motorcycle, auto-rickshaw, and pond on the right.'
    },
    {
      src: './assets/village-pond-ghat.jpg',
      title: 'Village Pond Ghat & Health Center',
      desc: 'Calm village pond with concrete bench, hanging banyan roots, sandy embankment, and mint-green building.'
    },
    {
      src: './assets/village-courtyard-houses.jpg',
      title: 'Village Courtyard & Colorful Houses',
      desc: 'Open courtyard with parked white sedan, cyan-blue house with red trim, and corrugated tin roadside stalls.'
    },
    {
      src: './assets/shree-ram-temple.jpg',
      title: 'Shree Ram Temple & Arched Mandapa',
      desc: 'Three carved Kalinga-style temple spires above an arched mandapa veranda with bamboo scaffolding and coconut palms.'
    },
    {
      src: './assets/temple-health-center.jpg',
      title: 'Temple Approach & Health Sub-Center',
      desc: 'Sand pile in the temple courtyard beside the cream-and-green Health & Wellness Sub-Center with railed steps.'
    },
    {
      src: './assets/pond-panoramic-view.jpg',
      title: 'Badagorada Pond & Surrounding Greenery',
      desc: 'Wide view across the village pond with green-and-yellow signboard, tall trees, and distant telecom tower.'
    },
    {
      src: './assets/road-transformer-green-shop.jpg',
      title: 'New Jagannath Road, Transformer & Green Shop',
      desc: 'Double-pole electrical transformer on the left and bright lime-green shop with blue doors on the right.'
    },
    {
      src: './assets/village-road-junction.jpg',
      title: 'Village T-Junction & Two-Story House',
      desc: 'Red-bordered T-junction traffic sign, tin/tarp stalls, overhead wires, and two-story cream building.'
    },
    {
      src: './assets/badagorada-satellite-map.jpg',
      title: 'Badagorada Google Maps Satellite View',
      desc: 'Satellite layout showing New Jagannath Road, Shree Ram Temple, Village Pond, Jitu Photo Studio, and Maa Ram Chandi Store.'
    }
  ];

  // --- Landmarks for Fast Travel & Zone Indicator ---
  var LANDMARKS = [
    { name: 'New Jagannath Road', subtitle: 'Main village entrance & T-junction', x: 2, z: 36, yaw: 0 },
    { name: 'Shree Ram Temple', subtitle: 'Three spires & arched mandapa', x: -24, z: -2, yaw: 1.25 },
    { name: 'Badagorada Village Pond', subtitle: 'Ghat bench, banyan & calm water', x: 14, z: -8, yaw: -1.35 },
    { name: 'Village Courtyard & Houses', subtitle: 'White sedan & colorful homes', x: -10, z: 18, yaw: 0.7 },
    { name: 'Checkered Shrine & Hut', subtitle: 'Blue Temple sign & thatched shop', x: -3, z: 10, yaw: 1.4 },
    { name: 'Local Shops & Studio', subtitle: 'Green shop, Maa Ram Chandi & Jitu Studio', x: 4, z: -42, yaw: 0.2 }
  ];

  var ZONES = [
    { name: 'Shree Ram Temple', x: -36, z: -8, radius: 18 },
    { name: 'Health & Wellness Sub-Center', x: -18, z: -18, radius: 11 },
    { name: 'Badagorada Village Pond', x: 26, z: -12, radius: 22 },
    { name: 'Village Courtyard & Houses', x: -16, z: 22, radius: 15 },
    { name: 'Checkered Shrine & Thatched Hut', x: 0, z: 10, radius: 12 },
    { name: 'Local Shops & Jitu Photo Studio', x: 0, z: -48, radius: 18 },
    { name: 'Village T-Junction', x: 0, z: 3, radius: 11 }
  ];

  // --- DOM Elements ---
  var canvas = document.getElementById('game-canvas');
  var titleScreen = document.getElementById('title-screen');
  var loaderFill = document.getElementById('loader-fill');
  var loaderStatus = document.getElementById('loader-status');
  var btnExplore = document.getElementById('btn-explore');
  var btnTitleGallery = document.getElementById('btn-title-gallery');
  var btnInstallPwa = document.getElementById('btn-install-pwa');

  var hud = document.getElementById('hud');
  var crosshair = document.getElementById('crosshair');
  var locationNameEl = document.getElementById('location-name');
  var btnTeleport = document.getElementById('btn-teleport');
  var btnGallery = document.getElementById('btn-gallery');
  var btnScreenshot = document.getElementById('btn-screenshot');
  var btnSound = document.getElementById('btn-sound');
  var soundIcon = document.getElementById('sound-icon');
  var btnHelp = document.getElementById('btn-help');

  var joystickZone = document.getElementById('joystick-zone');
  var joystickKnob = document.getElementById('joystick-knob');
  var touchLookZone = document.getElementById('touch-look-zone');
  var btnJump = document.getElementById('btn-jump');

  var galleryModal = document.getElementById('gallery-modal');
  var galleryGrid = document.getElementById('gallery-grid');
  var closeGallery = document.getElementById('close-gallery');

  var lightboxModal = document.getElementById('lightbox-modal');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxDesc = document.getElementById('lightbox-desc');
  var lightboxCounter = document.getElementById('lightbox-counter');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var closeLightbox = document.getElementById('close-lightbox');

  var teleportModal = document.getElementById('teleport-modal');
  var teleportGrid = document.getElementById('teleport-grid');
  var closeTeleport = document.getElementById('close-teleport');

  var helpModal = document.getElementById('help-modal');
  var closeHelp = document.getElementById('close-help');

  var toastEl = document.getElementById('toast');

  // --- State ---
  var scene, camera, renderer;
  var colliders = [];
  var palmCrowns = [];
  var clouds = [];
  var pondMesh = null;
  var isPlaying = false;
  var currentPhotoIndex = 0;
  var deferredInstallPrompt = null;
  var toastTimer = null;

  // Player Physics & Camera
  var player = {
    x: 2,
    y: 1.72,
    z: 36,
    vy: 0,
    yaw: 0,
    pitch: -0.03,
    onGround: true,
    eyeHeight: 1.72,
    speed: 7.2,
    jumpSpeed: 6.4,
    gravity: 17.5,
    radius: 0.45
  };

  // Input State
  var keys = {};
  var joyVec = { x: 0, y: 0 };
  var joyTouchId = null;
  var lookTouchId = null;
  var lastLookTouch = { x: 0, y: 0 };
  var isMouseDragging = false;
  var lastMouse = { x: 0, y: 0 };

  // Web Audio Ambience
  var audioCtx = null;
  var audioGain = null;
  var audioEnabled = false;
  var birdTimer = null;

  // --- Utility: Toast ---
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2600);
  }

  // --- Procedural Canvas Textures (Zero external image dependency for 3D) ---
  function makeCanvasTex(w, h, drawFn, repeatX, repeatY) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    var ctx = c.getContext('2d');
    drawFn(ctx, w, h);
    var tex = new THREE.CanvasTexture(c);
    if (repeatX || repeatY) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX || 1, repeatY || 1);
    }
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createTextures() {
    var groundTex = makeCanvasTex(256, 256, function (ctx, w, h) {
      ctx.fillStyle = '#736f45';
      ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < 1800; i++) {
        var gx = Math.random() * w;
        var gy = Math.random() * h;
        ctx.fillStyle = Math.random() > 0.45 ? 'rgba(65,105,45,0.28)' : 'rgba(165,135,90,0.26)';
        ctx.fillRect(gx, gy, 4 + Math.random() * 6, 4 + Math.random() * 6);
      }
    }, 26, 26);

    var roadTex = makeCanvasTex(256, 256, function (ctx, w, h) {
      ctx.fillStyle = '#5c5b57';
      ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < 1000; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)';
        ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
      }
      // Dusty edges
      var gradL = ctx.createLinearGradient(0, 0, 34, 0);
      gradL.addColorStop(0, '#c2a67a');
      gradL.addColorStop(1, 'rgba(194,166,122,0)');
      ctx.fillStyle = gradL;
      ctx.fillRect(0, 0, 34, h);

      var gradR = ctx.createLinearGradient(w - 34, 0, w, 0);
      gradR.addColorStop(0, 'rgba(194,166,122,0)');
      gradR.addColorStop(1, '#c2a67a');
      ctx.fillStyle = gradR;
      ctx.fillRect(w - 34, 0, 34, h);

      // Dashed white center line
      ctx.fillStyle = 'rgba(245,245,240,0.85)';
      ctx.fillRect(w / 2 - 4, 16, 8, 92);
      ctx.fillRect(w / 2 - 4, 148, 8, 92);
    }, 1, 18);

    var checkerTex = makeCanvasTex(128, 128, function (ctx, w, h) {
      var colors = ['#2b5e9e', '#ece9df', '#a64d38', '#3c78b8'];
      var step = 16;
      for (var y = 0; y < h; y += step) {
        for (var x = 0; x < w; x += step) {
          ctx.fillStyle = colors[((x / step) + (y / step)) % colors.length];
          ctx.fillRect(x, y, step, step);
        }
      }
    }, 3, 2);

    var thatchTex = makeCanvasTex(128, 128, function (ctx, w, h) {
      ctx.fillStyle = '#755a36';
      ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < 400; i++) {
        ctx.strokeStyle = Math.random() > 0.5 ? '#8f7246' : '#523d23';
        ctx.lineWidth = 2;
        var sx = Math.random() * w;
        var sy = Math.random() * h;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + (Math.random() - 0.5) * 6, sy + 14);
        ctx.stroke();
      }
    }, 3, 2);

    var tinTex = makeCanvasTex(128, 128, function (ctx, w, h) {
      ctx.fillStyle = '#6c584c';
      ctx.fillRect(0, 0, w, h);
      for (var x = 0; x < w; x += 8) {
        ctx.fillStyle = (x / 8) % 2 === 0 ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.14)';
        ctx.fillRect(x, 0, 4, h);
      }
    }, 3, 2);

    var waterTex = makeCanvasTex(256, 256, function (ctx, w, h) {
      ctx.fillStyle = '#3b573b';
      ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < 160; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(130,170,120,0.14)' : 'rgba(25,45,28,0.18)';
        ctx.fillRect(Math.random() * w, Math.random() * h, 18 + Math.random() * 24, 3);
      }
    }, 4, 4);

    return {
      ground: groundTex,
      road: roadTex,
      checker: checkerTex,
      thatch: thatchTex,
      tin: tinTex,
      water: waterTex
    };
  }

  function makeSignTexture(bg, fg, lines) {
    return makeCanvasTex(256, 128, function (ctx, w, h) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = fg;
      ctx.lineWidth = 6;
      ctx.strokeRect(6, 6, w - 12, h - 12);
      ctx.fillStyle = fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var fontSize = lines.length > 1 ? 28 : 34;
      ctx.font = 'bold ' + fontSize + 'px Inter, sans-serif';
      lines.forEach(function (line, idx) {
        var y = (h / (lines.length + 1)) * (idx + 1);
        ctx.fillText(line, w / 2, y);
      });
    });
  }

  // --- Collision Helper ---
  function addCollider(cx, cz, sx, sz) {
    colliders.push({
      minX: cx - sx / 2,
      maxX: cx + sx / 2,
      minZ: cz - sz / 2,
      maxZ: cz + sz / 2
    });
  }

  // --- World Builders ---
  function buildSkyAndLighting() {
    scene.background = new THREE.Color(0xcce0ec);
    scene.fog = new THREE.FogExp2(0xd5e2dc, 0.0048);

    var hemi = new THREE.HemisphereLight(0xfff3d6, 0x4d5d3b, 0.78);
    scene.add(hemi);

    var sun = new THREE.DirectionalLight(0xffdf9e, 1.35);
    sun.position.set(48, 62, 34);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 170;
    var d = 68;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    // Sun glow disc in sky
    var sunOrb = new THREE.Mesh(
      new THREE.SphereGeometry(5, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffe8a3 })
    );
    sunOrb.position.set(115, 95, 70);
    scene.add(sunOrb);

    // Drifting low-poly clouds
    var cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 });
    for (var i = 0; i < 12; i++) {
      var cg = new THREE.Group();
      for (var p = 0; p < 3; p++) {
        var puff = new THREE.Mesh(new THREE.BoxGeometry(8 + p * 2, 2.6, 5 + p), cloudMat);
        puff.position.set((p - 1) * 4.5, (p === 1 ? 1.1 : 0), 0);
        cg.add(puff);
      }
      cg.position.set(-90 + i * 18, 42 + (i % 3) * 5, -75 + (i % 4) * 38);
      scene.add(cg);
      clouds.push(cg);
    }
  }

  function buildTerrainAndRoads(tex) {
    // Base rural Odisha terrain
    var ground = new THREE.Mesh(
      new THREE.PlaneGeometry(260, 260),
      new THREE.MeshLambertMaterial({ map: tex.ground })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    var roadMat = new THREE.MeshLambertMaterial({ map: tex.road });
    // New Jagannath Road (main N-S / SW-NE road through Badagorada)
    var segments = [
      { x: 0, z: 58, len: 52, rot: 0.05 },
      { x: -1.5, z: 12, len: 46, rot: -0.04 },
      { x: 1.2, z: -32, len: 48, rot: 0.14 },
      { x: 8.5, z: -72, len: 42, rot: 0.28 }
    ];
    segments.forEach(function (s) {
      var mesh = new THREE.Mesh(new THREE.PlaneGeometry(7.6, s.len), roadMat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = s.rot;
      mesh.position.set(s.x, 0.03, s.z);
      mesh.receiveShadow = true;
      scene.add(mesh);
    });

    // West side road from T-junction toward Shree Ram Temple
    var sideRoad = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 46), roadMat);
    sideRoad.rotation.x = -Math.PI / 2;
    sideRoad.rotation.z = Math.PI / 2;
    sideRoad.position.set(-22, 0.028, 3);
    sideRoad.receiveShadow = true;
    scene.add(sideRoad);

    // Sandy courtyard & temple approach
    var sandMat = new THREE.MeshLambertMaterial({ color: 0xcab087 });
    var courtyard = new THREE.Mesh(new THREE.PlaneGeometry(24, 18), sandMat);
    courtyard.rotation.x = -Math.PI / 2;
    courtyard.position.set(-14, 0.02, 22);
    courtyard.receiveShadow = true;
    scene.add(courtyard);

    var templeYard = new THREE.Mesh(new THREE.PlaneGeometry(28, 28), sandMat);
    templeYard.rotation.x = -Math.PI / 2;
    templeYard.position.set(-30, 0.02, -8);
    templeYard.receiveShadow = true;
    scene.add(templeYard);
  }

  function buildCheckeredShrineAndHut(tex) {
    // 1. Two-story building with blue/white/terracotta checkered lower floor (1000178426.jpg & 1000178433.jpg)
    var g = new THREE.Group();
    g.position.set(-8.5, 0, 11);

    var lower = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 3.4, 8.2),
      new THREE.MeshLambertMaterial({ map: tex.checker })
    );
    lower.position.y = 1.7;
    lower.castShadow = true;
    lower.receiveShadow = true;
    g.add(lower);

    // Open shrine alcove on road-facing side
    var alcove = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 2.4, 3.4),
      new THREE.MeshLambertMaterial({ color: 0x1e2530 })
    );
    alcove.position.set(3.55, 1.35, 0);
    g.add(alcove);

    // Upper floor cream/peach
    var upper = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 3.1, 8.2),
      new THREE.MeshLambertMaterial({ color: 0xe8cfb0 })
    );
    upper.position.y = 4.95;
    upper.castShadow = true;
    upper.receiveShadow = true;
    g.add(upper);

    // Brown window shutters
    var winMat = new THREE.MeshLambertMaterial({ color: 0x5c3c28 });
    [-2.1, 2.1].forEach(function (wz) {
      var win = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.1, 1.1), winMat);
      win.position.set(3.62, 5.1, wz);
      g.add(win);
    });

    scene.add(g);
    addCollider(-8.5, 11, 7.6, 8.6);

    // Blue "TEMPLE" road sign beside it
    var poleMat = new THREE.MeshLambertMaterial({ color: 0x333333 });
    var signPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 8), poleMat);
    signPole.position.set(-4.3, 1.4, 14.5);
    scene.add(signPole);

    var templeSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.9, 0.08),
      new THREE.MeshLambertMaterial({ map: makeSignTexture('#1d5aa6', '#ffffff', ['TEMPLE', '←']) })
    );
    templeSign.position.set(-4.3, 2.5, 14.5);
    scene.add(templeSign);

    // 2. Thatched Hut Shop across the road (1000178426.jpg)
    var hut = new THREE.Group();
    hut.position.set(7.8, 0, 12);

    var hutWall = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 2.3, 6.4),
      new THREE.MeshLambertMaterial({ color: 0x6b5239 })
    );
    hutWall.position.y = 1.15;
    hutWall.castShadow = true;
    hut.add(hutWall);

    var thatchRoof = new THREE.Mesh(
      new THREE.ConeGeometry(4.8, 2.0, 4),
      new THREE.MeshLambertMaterial({ map: tex.thatch })
    );
    thatchRoof.rotation.y = Math.PI / 4;
    thatchRoof.position.y = 3.2;
    thatchRoof.castShadow = true;
    hut.add(thatchRoof);

    scene.add(hut);
    addCollider(7.8, 12, 6.2, 6.8);
  }

  function buildShreeRamTemple(tex) {
    // Inspired by 1000178429.jpg & 1000178428.jpg
    var temple = new THREE.Group();
    temple.position.set(-36, 0, -8);

    var stoneMat = new THREE.MeshLambertMaterial({ color: 0xbcb8af });
    var trimMat = new THREE.MeshLambertMaterial({ color: 0x938f86 });

    // Raised plinth
    var plinth = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.8, 16.5), trimMat);
    plinth.position.y = 0.4;
    plinth.receiveShadow = true;
    temple.add(plinth);

    // Mandapa hall / veranda
    var hall = new THREE.Mesh(new THREE.BoxGeometry(8.5, 3.8, 14.2), stoneMat);
    hall.position.set(-1.0, 2.7, 0);
    hall.castShadow = true;
    hall.receiveShadow = true;
    temple.add(hall);

    // Front colonnade pillars & scalloped arches
    for (var z = -6; z <= 6; z += 3) {
      var col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 3.8, 8), stoneMat);
      col.position.set(4.5, 2.7, z);
      col.castShadow = true;
      temple.add(col);
    }
    var canopy = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.45, 14.6), stoneMat);
    canopy.position.set(3.6, 4.6, 0);
    canopy.castShadow = true;
    temple.add(canopy);

    // Three Kalinga-style Rekha/Pidha Deula Spires
    var spires = [
      { z: -4.2, h: 5.5, r: 2.1 },
      { z: 0.0, h: 6.2, r: 2.3 },
      { z: 4.2, h: 8.6, r: 2.6 } // Tallest sanctum spire
    ];
    spires.forEach(function (sp) {
      var sg = new THREE.Group();
      sg.position.set(-1.2, 4.6, sp.z);
      var tiers = 6;
      for (var t = 0; t < tiers; t++) {
        var frac = t / tiers;
        var rad = sp.r * (1 - frac * 0.62);
        var th = sp.h / tiers;
        var tier = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.86, rad, th, 8), stoneMat);
        tier.position.y = th * (t + 0.5);
        tier.castShadow = true;
        sg.add(tier);
      }
      // Amalaka crown & kalasa
      var amalaka = new THREE.Mesh(new THREE.CylinderGeometry(sp.r * 0.42, sp.r * 0.42, 0.45, 12), trimMat);
      amalaka.position.y = sp.h + 0.25;
      sg.add(amalaka);
      var kalasa = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.8, 8), new THREE.MeshLambertMaterial({ color: 0xd99b38 }));
      kalasa.position.y = sp.h + 0.85;
      sg.add(kalasa);
      temple.add(sg);
    });

    // Bamboo scaffolding & side stairs (as seen in 1000178429.jpg)
    var bambooMat = new THREE.MeshLambertMaterial({ color: 0x8b6f47 });
    for (var bz = -6.5; bz <= 6.5; bz += 3.2) {
      var bPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 7.5, 6), bambooMat);
      bPole.position.set(4.8, 3.75, bz);
      temple.add(bPole);
    }
    var stairRamp = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.2, 5.4), bambooMat);
    stairRamp.position.set(4.6, 2.3, 8.6);
    stairRamp.rotation.x = 0.72;
    temple.add(stairRamp);

    scene.add(temple);
    addCollider(-36, -8, 12.2, 17.2);

    // Golden sand pile in front of temple (1000178428.jpg)
    var sandPile = new THREE.Mesh(
      new THREE.ConeGeometry(3.2, 1.9, 14),
      new THREE.MeshLambertMaterial({ color: 0xd9bc8c })
    );
    sandPile.position.set(-24, 0.95, -13);
    sandPile.castShadow = true;
    scene.add(sandPile);
    addCollider(-24, -13, 4.8, 4.8);

    // Health & Wellness Sub-Center beside temple (1000178428.jpg)
    var clinic = new THREE.Group();
    clinic.position.set(-18, 0, -21);
    var clinicBody = new THREE.Mesh(
      new THREE.BoxGeometry(7.6, 3.6, 6.2),
      new THREE.MeshLambertMaterial({ color: 0xd4e8dc })
    );
    clinicBody.position.y = 1.8;
    clinicBody.castShadow = true;
    clinic.add(clinicBody);

    var nhmBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 2.0),
      new THREE.MeshLambertMaterial({ map: makeSignTexture('#145a38', '#f5efe2', ['HEALTH & WELLNESS', 'SUB-CENTER']) })
    );
    nhmBoard.position.set(0, 1.6, 3.12);
    clinic.add(nhmBoard);

    // Metal-railed concrete stairs
    var steps = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.6, 3.2), new THREE.MeshLambertMaterial({ color: 0xa6a39a }));
    steps.position.set(-4.5, 0.8, 2.2);
    clinic.add(steps);

    scene.add(clinic);
    addCollider(-18, -21, 8.4, 6.8);
  }

  function buildVillagePond(tex) {
    // Large Badagorada Pond east of New Jagannath Road (1000178425.jpg, 1000178427.jpg, 1000178431.jpg)
    var pondX = 27;
    var pondZ = -12;
    var pondW = 28;
    var pondD = 32;

    // Pond embankment
    var bank = new THREE.Mesh(
      new THREE.BoxGeometry(pondW + 3, 0.3, pondD + 3),
      new THREE.MeshLambertMaterial({ color: 0x6f6845 })
    );
    bank.position.set(pondX, 0.02, pondZ);
    bank.receiveShadow = true;
    scene.add(bank);

    // Water surface
    pondMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(pondW, pondD),
      new THREE.MeshPhongMaterial({
        map: tex.water,
        color: 0x4f6d4a,
        specular: 0xffe4a8,
        shininess: 65,
        transparent: true,
        opacity: 0.92
      })
    );
    pondMesh.rotation.x = -Math.PI / 2;
    pondMesh.position.set(pondX, 0.18, pondZ);
    scene.add(pondMesh);
    addCollider(pondX, pondZ, pondW, pondD);

    // Concrete Ghat bench (1000178427.jpg)
    var bench = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.55, 0.9),
      new THREE.MeshLambertMaterial({ color: 0x9b988e })
    );
    bench.position.set(11.8, 0.28, -8);
    bench.castShadow = true;
    scene.add(bench);

    // Green & yellow signboard pavilion by pond (1000178431.jpg)
    var pavilion = new THREE.Group();
    pavilion.position.set(22, 0, -29);
    var pBase = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 0.4), new THREE.MeshLambertMaterial({ color: 0xd9c24f }));
    pBase.position.y = 1.1;
    pavilion.add(pBase);
    var pRoof = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.1, 4), new THREE.MeshLambertMaterial({ color: 0x266b3b }));
    pRoof.rotation.y = Math.PI / 4;
    pRoof.position.y = 2.7;
    pavilion.add(pRoof);
    scene.add(pavilion);

    // Distant Telecom Tower behind pond (1000178431.jpg)
    var tower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 1.2, 28, 4, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x778085, wireframe: true })
    );
    tower.position.set(55, 14, -44);
    scene.add(tower);
  }

  function buildHousesAndShops(tex) {
    // 1. Cyan-blue house with red trim & courtyard stalls (1000178430.jpg)
    var cyanHouse = new THREE.Group();
    cyanHouse.position.set(-22, 0, 26);
    var cBody = new THREE.Mesh(new THREE.BoxGeometry(8.2, 3.6, 6.2), new THREE.MeshLambertMaterial({ color: 0x2aa3c9 }));
    cBody.position.y = 1.8;
    cBody.castShadow = true;
    cyanHouse.add(cBody);
    var redTrim = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.35, 6.4), new THREE.MeshLambertMaterial({ color: 0xb8352e }));
    redTrim.position.y = 3.65;
    cyanHouse.add(redTrim);
    scene.add(cyanHouse);
    addCollider(-22, 26, 8.6, 6.6);

    // Tin & tarp roadside stalls (1000178430.jpg & 1000178433.jpg)
    var stallPositions = [
      { x: -11, z: 27, color: 0x2a2d30 },
      { x: -17, z: 16, color: 0x78624d }
    ];
    stallPositions.forEach(function (st) {
      var stall = new THREE.Group();
      stall.position.set(st.x, 0, st.z);
      var sWall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.2, 3.2), new THREE.MeshLambertMaterial({ color: st.color }));
      sWall.position.y = 1.1;
      sWall.castShadow = true;
      stall.add(sWall);
      var sRoof = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.18, 3.7), new THREE.MeshLambertMaterial({ map: tex.tin }));
      sRoof.position.y = 2.3;
      sRoof.rotation.x = 0.14;
      stall.add(sRoof);
      scene.add(stall);
      addCollider(st.x, st.z, 4.2, 3.6);
    });

    // T-junction triangular road sign (1000178433.jpg)
    var tjPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 8), new THREE.MeshLambertMaterial({ color: 0x333333 }));
    tjPole.position.set(-4.6, 1.3, 7.2);
    scene.add(tjPole);
    var tjSign = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 0.9, 3),
      new THREE.MeshLambertMaterial({ color: 0xc9302c })
    );
    tjSign.position.set(-4.6, 2.5, 7.2);
    tjSign.rotation.x = Math.PI / 2;
    scene.add(tjSign);

    // 2. Lime-Green Shop with Blue Doors (1000178432.jpg)
    var greenShop = new THREE.Group();
    greenShop.position.set(10, 0, -40);
    var gBody = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.2, 8.2), new THREE.MeshLambertMaterial({ color: 0x82c949 }));
    gBody.position.y = 1.6;
    gBody.castShadow = true;
    greenShop.add(gBody);
    var gRoof = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.2, 8.8), new THREE.MeshLambertMaterial({ map: tex.tin }));
    gRoof.position.y = 3.3;
    greenShop.add(gRoof);
    var blueDoor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 2.1), new THREE.MeshLambertMaterial({ color: 0x1d6bb8 }));
    blueDoor.position.set(-3.42, 1.1, 0);
    greenShop.add(blueDoor);
    scene.add(greenShop);
    addCollider(10, -40, 7.2, 8.6);

    // 3. Maa Ram Chandi Store & Jitu Photo Studio (1000178477.jpg)
    var store = new THREE.Group();
    store.position.set(13, 0, -56);
    var stBody = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.3, 6.4), new THREE.MeshLambertMaterial({ color: 0xe6c896 }));
    stBody.position.y = 1.65;
    stBody.castShadow = true;
    store.add(stBody);
    var stSign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.1),
      new THREE.MeshLambertMaterial({ map: makeSignTexture('#8f2d22', '#ffd984', ['MAA RAM CHANDI STORE']) })
    );
    stSign.rotation.y = -Math.PI / 2;
    stSign.position.set(-3.22, 2.8, 0);
    store.add(stSign);
    scene.add(store);
    addCollider(13, -56, 6.8, 6.8);

    var studio = new THREE.Group();
    studio.position.set(-9.5, 0, -48);
    var jBody = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.4, 6.2), new THREE.MeshLambertMaterial({ color: 0xd9e0e6 }));
    jBody.position.y = 1.7;
    jBody.castShadow = true;
    studio.add(jBody);
    var jSign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.0, 1.1),
      new THREE.MeshLambertMaterial({ map: makeSignTexture('#1b3d6e', '#ffffff', ['JITU PHOTO STUDIO']) })
    );
    jSign.rotation.y = Math.PI / 2;
    jSign.position.set(3.12, 2.8, 0);
    studio.add(jSign);
    scene.add(studio);
    addCollider(-9.5, -48, 6.6, 6.6);
  }

  function buildTreesAndPoles() {
    var trunkMat = new THREE.MeshLambertMaterial({ color: 0x5c442d });
    var palmLeafMat = new THREE.MeshLambertMaterial({ color: 0x386e2c, side: THREE.DoubleSide });
    var banyanLeafMat = new THREE.MeshLambertMaterial({ color: 0x2d5a24 });

    function addCoconutTree(x, z, h) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, h, 7), trunkMat);
      trunk.position.y = h / 2;
      trunk.rotation.z = (Math.random() - 0.5) * 0.14;
      trunk.castShadow = true;
      g.add(trunk);

      var crown = new THREE.Group();
      crown.position.set(trunk.rotation.z * -2, h, 0);
      for (var i = 0; i < 7; i++) {
        var frond = new THREE.Mesh(new THREE.ConeGeometry(0.65, 3.6, 4), palmLeafMat);
        frond.rotation.z = Math.PI / 2.6;
        frond.rotation.y = (i / 7) * Math.PI * 2;
        frond.position.set(Math.cos(frond.rotation.y) * 1.4, -0.2, -Math.sin(frond.rotation.y) * 1.4);
        crown.add(frond);
      }
      g.add(crown);
      palmCrowns.push(crown);
      scene.add(g);
    }

    function addBanyanTree(x, z, scale) {
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.55 * scale, 0.85 * scale, 4.4 * scale, 8), trunkMat);
      trunk.position.y = 2.2 * scale;
      trunk.castShadow = true;
      g.add(trunk);

      var canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(3.8 * scale, 1), banyanLeafMat);
      canopy.scale.set(1.25, 0.72, 1.25);
      canopy.position.y = 5.2 * scale;
      canopy.castShadow = true;
      g.add(canopy);
      scene.add(g);
    }

    var coconutCoords = [
      [-31, 4, 11], [-42, -16, 12], [-26, 20, 10.5], [14, 18, 11.5],
      [44, -8, 12], [42, -28, 11], [-14, -36, 11], [16, -64, 12], [-18, 42, 10]
    ];
    coconutCoords.forEach(function (c) { addCoconutTree(c[0], c[1], c[2]); });

    var banyanCoords = [
      [-9, -6, 1.15], [12, -2, 1.1], [43, -18, 1.3], [28, -32, 1.2],
      [14, 34, 1.05], [-20, -34, 1.1], [18, -14, 0.95]
    ];
    banyanCoords.forEach(function (b) { addBanyanTree(b[0], b[1], b[2]); });

    // Electric poles & overhead wires along New Jagannath Road
    var poleMat = new THREE.MeshLambertMaterial({ color: 0x4b4e52 });
    var wireMat = new THREE.LineBasicMaterial({ color: 0x222222 });
    var polePositions = [
      [-5.2, 48], [-5.2, 24], [-5.2, 0], [-4.2, -24], [-2.5, -48]
    ];
    polePositions.forEach(function (p, idx) {
      var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 7.6, 7), poleMat);
      pole.position.set(p[0], 3.8, p[1]);
      pole.castShadow = true;
      scene.add(pole);

      var cross = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.12), poleMat);
      cross.position.set(p[0], 7.2, p[1]);
      scene.add(cross);

      if (idx > 0) {
        var prev = polePositions[idx - 1];
        [-0.6, 0.6].forEach(function (ox) {
          var pts = [
            new THREE.Vector3(prev[0] + ox, 7.2, prev[1]),
            new THREE.Vector3((prev[0] + p[0]) / 2 + ox, 6.5, (prev[1] + p[1]) / 2),
            new THREE.Vector3(p[0] + ox, 7.2, p[1])
          ];
          var curve = new THREE.QuadraticBezierCurve3(pts[0], pts[1], pts[2]);
          var geom = new THREE.BufferGeometry().setFromPoints(curve.getPoints(10));
          scene.add(new THREE.Line(geom, wireMat));
        });
      }
    });

    // Double-pole electrical transformer (1000178432.jpg)
    var txGroup = new THREE.Group();
    txGroup.position.set(-6.5, 0, -28);
    [-1.1, 1.1].forEach(function (oz) {
      var p = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 6.8, 7), poleMat);
      p.position.set(0, 3.4, oz);
      txGroup.add(p);
    });
    var txBox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.3, 1.5), new THREE.MeshLambertMaterial({ color: 0x5c6670 }));
    txBox.position.set(0, 3.5, 0);
    txGroup.add(txBox);
    scene.add(txGroup);
  }

  function buildParkedVehicles() {
    // 1. White Sedan in Courtyard (1000178430.jpg)
    var car = new THREE.Group();
    car.position.set(-10.5, 0, 21.5);
    car.rotation.y = 0.55;
    var whiteMat = new THREE.MeshLambertMaterial({ color: 0xf4f4f2 });
    var glassMat = new THREE.MeshLambertMaterial({ color: 0x26323d });
    var wheelMat = new THREE.MeshLambertMaterial({ color: 0x1b1b1b });

    var chassis = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.72, 4.1), whiteMat);
    chassis.position.y = 0.58;
    chassis.castShadow = true;
    car.add(chassis);
    var cabin = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.62, 2.1), glassMat);
    cabin.position.set(0, 1.18, -0.15);
    car.add(cabin);
    [[-0.9, 1.25], [0.9, 1.25], [-0.9, -1.25], [0.9, -1.25]].forEach(function (w) {
      var wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.24, 12), wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(w[0], 0.32, w[1]);
      car.add(wheel);
    });
    scene.add(car);
    addCollider(-10.5, 21.5, 2.4, 4.2);

    // 2. Red Pickup Mini-Truck near Pond (1000178425.jpg)
    var truck = new THREE.Group();
    truck.position.set(8.5, 0, -14);
    truck.rotation.y = -0.25;
    var redMat = new THREE.MeshLambertMaterial({ color: 0xb82924 });
    var tCab = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.35, 1.6), redMat);
    tCab.position.set(0, 1.0, 1.1);
    tCab.castShadow = true;
    truck.add(tCab);
    var tBed = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 2.3), new THREE.MeshLambertMaterial({ color: 0x8f221d }));
    tBed.position.set(0, 1.0, -0.95);
    tBed.castShadow = true;
    truck.add(tBed);
    scene.add(truck);
    addCollider(8.5, -14, 2.2, 4.2);

    // 3. Red Motorcycle & Black Auto-Rickshaw on New Jagannath Road (1000178425.jpg)
    var autoRick = new THREE.Group();
    autoRick.position.set(1.6, 0, -6);
    var aBody = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.45, 2.2), new THREE.MeshLambertMaterial({ color: 0x1f2224 }));
    aBody.position.y = 0.92;
    aBody.castShadow = true;
    autoRick.add(aBody);
    scene.add(autoRick);
    addCollider(1.6, -6, 1.6, 2.4);

    var bike = new THREE.Group();
    bike.position.set(-2.9, 0, 19);
    bike.rotation.y = 0.4;
    var bFrame = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, 1.75), redMat);
    bFrame.position.y = 0.65;
    bFrame.castShadow = true;
    bike.add(bFrame);
    scene.add(bike);
  }

  function buildScene() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 220);

    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;

    var tex = createTextures();
    buildSkyAndLighting();
    buildTerrainAndRoads(tex);
    buildCheckeredShrineAndHut(tex);
    buildShreeRamTemple(tex);
    buildVillagePond(tex);
    buildHousesAndShops(tex);
    buildTreesAndPoles();
    buildParkedVehicles();
  }

  // --- Zone Indicator ---
  function updateLocationIndicator() {
    var active = 'New Jagannath Road';
    var bestDist = Infinity;
    for (var i = 0; i < ZONES.length; i++) {
      var z = ZONES[i];
      var dx = player.x - z.x;
      var dz = player.z - z.z;
      var dist = Math.sqrt(dx * dx + dz * dz);
      if (dist <= z.radius && dist < bestDist) {
        bestDist = dist;
        active = z.name;
      }
    }
    if (locationNameEl.textContent !== active) {
      locationNameEl.textContent = active;
    }
  }

  // --- Collision Resolution ---
  function resolveCollisions(nx, nz) {
    var r = player.radius;
    // Keep within village bounds
    nx = Math.max(-68, Math.min(68, nx));
    nz = Math.max(-85, Math.min(82, nz));

    for (var i = 0; i < colliders.length; i++) {
      var c = colliders[i];
      if (nx + r > c.minX && nx - r < c.maxX && nz + r > c.minZ && nz - r < c.maxZ) {
        var overlapLeft = (nx + r) - c.minX;
        var overlapRight = c.maxX - (nx - r);
        var overlapTop = (nz + r) - c.minZ;
        var overlapBottom = c.maxZ - (nz - r);
        var minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);
        if (minOverlap === overlapLeft) nx = c.minX - r;
        else if (minOverlap === overlapRight) nx = c.maxX + r;
        else if (minOverlap === overlapTop) nz = c.minZ - r;
        else nz = c.maxZ + r;
      }
    }
    return { x: nx, z: nz };
  }

  // --- Controls: Desktop + Android Touch ---
  function triggerJump() {
    if (player.onGround) {
      player.vy = player.jumpSpeed;
      player.onGround = false;
    }
  }

  function setupInputs() {
    window.addEventListener('keydown', function (e) {
      keys[e.code] = true;
      if (e.code === 'Space' && isPlaying) {
        e.preventDefault();
        triggerJump();
      }
      if (e.code === 'Escape') {
        closeAllModals();
      }
    });

    window.addEventListener('keyup', function (e) {
      keys[e.code] = false;
    });

    // Pointer Lock on canvas click + Fallback mouse drag
    canvas.addEventListener('mousedown', function (e) {
      if (!isPlaying) return;
      isMouseDragging = true;
      lastMouse.x = e.clientX;
      lastMouse.y = e.clientY;
      if (canvas.requestPointerLock) {
        try {
          var p = canvas.requestPointerLock();
          if (p && p.catch) p.catch(function () {});
        } catch (err) {}
      }
    });

    window.addEventListener('mouseup', function () {
      isMouseDragging = false;
    });

    window.addEventListener('mousemove', function (e) {
      if (!isPlaying) return;
      var sensitivity = 0.0024;
      if (document.pointerLockElement === canvas) {
        player.yaw -= e.movementX * sensitivity;
        player.pitch -= e.movementY * sensitivity;
      } else if (isMouseDragging) {
        var dx = e.clientX - lastMouse.x;
        var dy = e.clientY - lastMouse.y;
        lastMouse.x = e.clientX;
        lastMouse.y = e.clientY;
        player.yaw -= dx * sensitivity * 1.4;
        player.pitch -= dy * sensitivity * 1.4;
      }
      player.pitch = Math.max(-1.25, Math.min(1.25, player.pitch));
    });

    // Mobile Virtual Joystick (Left Side)
    var maxRadius = 42;
    function updateJoystick(clientX, clientY) {
      var rect = joystickZone.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var dx = clientX - cx;
      var dy = clientY - cy;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }
      joystickKnob.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
      joyVec.x = dx / maxRadius;
      joyVec.y = dy / maxRadius;
    }

    joystickZone.addEventListener('touchstart', function (e) {
      e.preventDefault();
      if (joyTouchId === null && e.changedTouches.length > 0) {
        var t = e.changedTouches[0];
        joyTouchId = t.identifier;
        updateJoystick(t.clientX, t.clientY);
      }
    }, { passive: false });

    joystickZone.addEventListener('touchmove', function (e) {
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i];
        if (t.identifier === joyTouchId) {
          updateJoystick(t.clientX, t.clientY);
        }
      }
    }, { passive: false });

    function resetJoystick(e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === joyTouchId) {
          joyTouchId = null;
          joyVec.x = 0;
          joyVec.y = 0;
          joystickKnob.style.transform = 'translate(0px, 0px)';
        }
      }
    }
    joystickZone.addEventListener('touchend', resetJoystick);
    joystickZone.addEventListener('touchcancel', resetJoystick);

    // Mobile Camera Look (Right Side Drag)
    touchLookZone.addEventListener('touchstart', function (e) {
      e.preventDefault();
      if (lookTouchId === null && e.changedTouches.length > 0) {
        var t = e.changedTouches[0];
        lookTouchId = t.identifier;
        lastLookTouch.x = t.clientX;
        lastLookTouch.y = t.clientY;
      }
    }, { passive: false });

    touchLookZone.addEventListener('touchmove', function (e) {
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) {
        var t = e.changedTouches[i];
        if (t.identifier === lookTouchId) {
          var dx = t.clientX - lastLookTouch.x;
          var dy = t.clientY - lastLookTouch.y;
          lastLookTouch.x = t.clientX;
          lastLookTouch.y = t.clientY;
          player.yaw -= dx * 0.0048;
          player.pitch -= dy * 0.0042;
          player.pitch = Math.max(-1.2, Math.min(1.2, player.pitch));
        }
      }
    }, { passive: false });

    function resetLookTouch(e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === lookTouchId) {
          lookTouchId = null;
        }
      }
    }
    touchLookZone.addEventListener('touchend', resetLookTouch);
    touchLookZone.addEventListener('touchcancel', resetLookTouch);

    // Jump Button
    btnJump.addEventListener('touchstart', function (e) {
      e.preventDefault();
      triggerJump();
    }, { passive: false });
    btnJump.addEventListener('click', triggerJump);
  }

  // --- Synthesized Village Ambience (Web Audio API) ---
  function toggleAmbience() {
    if (!audioCtx) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        showToast('Audio not supported in this browser');
        return;
      }
      audioCtx = new AudioCtx();
      audioGain = audioCtx.createGain();
      audioGain.gain.value = 0.0;
      audioGain.connect(audioCtx.destination);

      // Gentle breeze noise
      var bufferSize = audioCtx.sampleRate * 2;
      var buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.12;
      }
      var noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      var filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      noise.connect(filter);
      filter.connect(audioGain);
      noise.start();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    audioEnabled = !audioEnabled;
    audioGain.gain.setTargetAtTime(audioEnabled ? 0.16 : 0.0, audioCtx.currentTime, 0.25);
    soundIcon.innerHTML = audioEnabled ? '&#128266;' : '&#128263;';

    if (audioEnabled && !birdTimer) {
      birdTimer = setInterval(function () {
        if (!audioEnabled || !audioCtx) return;
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        var now = audioCtx.currentTime;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1900 + Math.random() * 700, now);
        osc.frequency.exponentialRampToValueAtTime(2600 + Math.random() * 500, now + 0.09);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.03, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      }, 3600);
    }
    showToast(audioEnabled ? 'Village ambience ON' : 'Village ambience OFF');
  }

  // --- Modals, Gallery, Lightbox, Teleport, Screenshot ---
  function closeAllModals() {
    galleryModal.classList.add('hidden');
    lightboxModal.classList.add('hidden');
    teleportModal.classList.add('hidden');
    helpModal.classList.add('hidden');
  }

  function openLightbox(index) {
    currentPhotoIndex = (index + VILLAGE_PHOTOS.length) % VILLAGE_PHOTOS.length;
    var item = VILLAGE_PHOTOS[currentPhotoIndex];
    lightboxImg.src = item.src;
    lightboxCaption.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxCounter.textContent = (currentPhotoIndex + 1) + ' / ' + VILLAGE_PHOTOS.length;
    lightboxModal.classList.remove('hidden');
  }

  function buildGalleryAndTeleportUI() {
    galleryGrid.innerHTML = '';
    VILLAGE_PHOTOS.forEach(function (photo, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-item';
      btn.innerHTML =
        '<img src="' + photo.src + '" alt="' + photo.title + '" loading="lazy" />' +
        '<div class="gallery-caption">' + photo.title + '</div>';
      btn.addEventListener('click', function () {
        openLightbox(idx);
      });
      galleryGrid.appendChild(btn);
    });

    teleportGrid.innerHTML = '';
    LANDMARKS.forEach(function (lm) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'teleport-btn';
      btn.innerHTML = '<strong>' + lm.name + '</strong><span>' + lm.subtitle + '</span>';
      btn.addEventListener('click', function () {
        player.x = lm.x;
        player.z = lm.z;
        player.y = player.eyeHeight;
        player.vy = 0;
        player.yaw = lm.yaw;
        player.pitch = -0.02;
        closeAllModals();
        updateLocationIndicator();
        showToast('Moved to ' + lm.name);
      });
      teleportGrid.appendChild(btn);
    });
  }

  function captureScreenshot() {
    if (!renderer || !scene || !camera) return;
    hud.classList.add('hidden');
    crosshair.classList.add('hidden');
    renderer.render(scene, camera);

    try {
      var dataUrl = canvas.toDataURL('image/png');
      var link = document.createElement('a');
      link.download = 'badagorada-village-' + Date.now() + '.png';
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Screenshot saved!');
    } catch (err) {
      showToast('Could not capture screenshot');
    }

    if (isPlaying) {
      hud.classList.remove('hidden');
      crosshair.classList.remove('hidden');
    }
  }

  function setupUIEvents() {
    btnExplore.addEventListener('click', function () {
      titleScreen.classList.add('fade-out');
      hud.classList.remove('hidden');
      crosshair.classList.remove('hidden');
      isPlaying = true;
      updateLocationIndicator();
    });

    btnTitleGallery.addEventListener('click', function () {
      galleryModal.classList.remove('hidden');
    });

    btnGallery.addEventListener('click', function () {
      if (document.exitPointerLock && document.pointerLockElement) document.exitPointerLock();
      galleryModal.classList.remove('hidden');
    });
    closeGallery.addEventListener('click', function () { galleryModal.classList.add('hidden'); });

    lightboxPrev.addEventListener('click', function () { openLightbox(currentPhotoIndex - 1); });
    lightboxNext.addEventListener('click', function () { openLightbox(currentPhotoIndex + 1); });
    closeLightbox.addEventListener('click', function () { lightboxModal.classList.add('hidden'); });

    btnTeleport.addEventListener('click', function () {
      if (document.exitPointerLock && document.pointerLockElement) document.exitPointerLock();
      teleportModal.classList.remove('hidden');
    });
    closeTeleport.addEventListener('click', function () { teleportModal.classList.add('hidden'); });

    btnHelp.addEventListener('click', function () {
      if (document.exitPointerLock && document.pointerLockElement) document.exitPointerLock();
      helpModal.classList.remove('hidden');
    });
    closeHelp.addEventListener('click', function () { helpModal.classList.add('hidden'); });

    btnScreenshot.addEventListener('click', captureScreenshot);
    btnSound.addEventListener('click', toggleAmbience);

    [galleryModal, lightboxModal, teleportModal, helpModal].forEach(function (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) modal.classList.add('hidden');
      });
    });

    // PWA Install Prompt
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      btnInstallPwa.classList.remove('hidden');
    });

    btnInstallPwa.addEventListener('click', function () {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(function () {
        deferredInstallPrompt = null;
        btnInstallPwa.classList.add('hidden');
      });
    });
  }

  // --- Main Loop ---
  var lastTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    var dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    // Gentle environmental motion
    var t = now * 0.001;
    for (var i = 0; i < palmCrowns.length; i++) {
      palmCrowns[i].rotation.z = Math.sin(t * 1.3 + i) * 0.04;
    }
    for (var c = 0; c < clouds.length; c++) {
      clouds[c].position.x += dt * 0.65;
      if (clouds[c].position.x > 110) clouds[c].position.x = -110;
    }

    if (isPlaying) {
      // Movement vector from WASD + Joystick
      var moveForward = 0;
      var moveRight = 0;
      if (keys.KeyW || keys.ArrowUp) moveForward += 1;
      if (keys.KeyS || keys.ArrowDown) moveForward -= 1;
      if (keys.KeyD || keys.ArrowRight) moveRight += 1;
      if (keys.KeyA || keys.ArrowLeft) moveRight -= 1;

      moveForward -= joyVec.y;
      moveRight += joyVec.x;

      var len = Math.sqrt(moveForward * moveForward + moveRight * moveRight);
      if (len > 1) {
        moveForward /= len;
        moveRight /= len;
      }

      if (len > 0.04) {
        var sinY = Math.sin(player.yaw);
        var cosY = Math.cos(player.yaw);
        var vx = (-sinY * moveForward + cosY * moveRight) * player.speed * dt;
        var vz = (-cosY * moveForward - sinY * moveRight) * player.speed * dt;
        var resolved = resolveCollisions(player.x + vx, player.z + vz);
        player.x = resolved.x;
        player.z = resolved.z;
        updateLocationIndicator();
      }

      // Vertical jump & gravity
      player.vy -= player.gravity * dt;
      player.y += player.vy * dt;
      if (player.y <= player.eyeHeight) {
        player.y = player.eyeHeight;
        player.vy = 0;
        player.onGround = true;
      }
    } else {
      // Gentle cinematic orbit before pressing Explore Village
      player.yaw = Math.sin(t * 0.14) * 0.35;
    }

    camera.position.set(player.x, player.y, player.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = player.yaw;
    camera.rotation.x = player.pitch;

    renderer.render(scene, camera);
  }

  function handleResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }

  // --- Boot Sequence ---
  window.addEventListener('load', function () {
    if (typeof THREE === 'undefined') {
      loaderStatus.textContent = '3D engine failed to load. Please check your internet connection.';
      return;
    }

    loaderFill.style.width = '40%';
    loaderStatus.textContent = 'Constructing Badagorada roads & Shree Ram Temple...';

    setTimeout(function () {
      buildScene();
      buildGalleryAndTeleportUI();
      setupInputs();
      setupUIEvents();
      registerServiceWorker();
      window.addEventListener('resize', handleResize);

      loaderFill.style.width = '100%';
      loaderStatus.textContent = 'Ready to explore Badagorada!';
      btnExplore.disabled = false;
      requestAnimationFrame(animate);
    }, 150);
  });
})();
