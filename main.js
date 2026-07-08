/* ==========================================================================
   MAIN GAME LOGIC (MAZE GENERATOR & INTERACTIONS)
   ========================================================================== */

const canvas = document.getElementById('maze-canvas');
const ctx = canvas.getContext('2d');

// Element UI
const titleEl = document.getElementById('game-title');
const levelIndicator = document.getElementById('level-indicator');
const nextBtn = document.getElementById('next-level-btn');
const popupOverlay = document.getElementById('popup-overlay');
const popupTitle = document.getElementById('popup-title');
const popupText = document.getElementById('popup-text');
const popupBtn = document.getElementById('popup-btn');

// Variabel Game State
let currentLevelIndex = (parseInt(localStorage.getItem('mazeGameLevel')) || 1) - 1;
if (currentLevelIndex > 9 || currentLevelIndex < 0) currentLevelIndex = 0;

let levelData, cols, rows, cellW, cellH;
let maze = [];
let wallSegments = [];
let path = [];
let isDrawing = false;
let gameState = 'idle'; // 'idle', 'playing', 'over'

/* ==========================================================================
   INISIALISASI & SETUP LEVEL
   ========================================================================== */
function initGame() {
    levelData = window.gameLevels[currentLevelIndex];
    cols = levelData.cols;
    rows = levelData.rows;

    // Update UI Teks
    titleEl.textContent = levelData.title;
    levelIndicator.textContent = `LEVEL ${levelData.level}`;
    nextBtn.classList.add('hidden');
    popupOverlay.classList.add('hidden');

    // Resize Canvas menyesuaikan layar (mendukung aspect-ratio dari CSS)
    const rect = canvas.getBoundingClientRect();
    // Kalikan dengan pixel ratio biar gak buram di HP resolusi tinggi
    const scale = window.devicePixelRatio || 1; 
    canvas.width = rect.width * scale;
    canvas.height = rect.height * scale;
    ctx.scale(scale, scale);

    cellW = rect.width / cols;
    cellH = rect.height / rows;

    path = [];
    gameState = 'idle';

    generateMaze();
    drawGame();
}

/* ==========================================================================
   ALGORITMA GENERATE LABIRIN (DFS)
   ========================================================================== */
function generateMaze() {
    maze = [];
    wallSegments = [];
    
    // Bikin grid kosong
    for (let c = 0; c < cols; c++) {
        maze[c] = [];
        for (let r = 0; r < rows; r++) {
            // [Atas, Kanan, Bawah, Kiri] - true berarti ada dinding
            maze[c][r] = { walls: [true, true, true, true], visited: false };
        }
    }

    // DFS buat jebolin dinding biar jadi jalur
    let current = { c: 0, r: 0 };
    maze[current.c][current.r].visited = true;
    let stack = [current];

    while (stack.length > 0) {
        let unvisitedNeighbors = [];
        let { c, r } = current;

        // Cek tetangga (Atas, Kanan, Bawah, Kiri)
        if (r > 0 && !maze[c][r - 1].visited) unvisitedNeighbors.push({ c, r: r - 1, dir: 0 }); // Atas
        if (c < cols - 1 && !maze[c + 1][r].visited) unvisitedNeighbors.push({ c: c + 1, r, dir: 1 }); // Kanan
        if (r < rows - 1 && !maze[c][r + 1].visited) unvisitedNeighbors.push({ c, r: r + 1, dir: 2 }); // Bawah
        if (c > 0 && !maze[c - 1][r].visited) unvisitedNeighbors.push({ c: c - 1, r, dir: 3 }); // Kiri

        if (unvisitedNeighbors.length > 0) {
            // Pilih arah random
            let next = unvisitedNeighbors[Math.floor(Math.random() * unvisitedNeighbors.length)];
            
            // Jebolin dinding
            maze[c][r].walls[next.dir] = false;
            maze[next.c][next.r].walls[(next.dir + 2) % 4] = false; // Dinding sebaliknya

            maze[next.c][next.r].visited = true;
            stack.push(current);
            current = next;
        } else {
            current = stack.pop();
        }
    }

    // Simpan koordinat dinding untuk deteksi tabrakan
    for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
            let x = c * cellW;
            let y = r * cellH;
            // Atas
            if (maze[c][r].walls[0]) wallSegments.push({ x1: x, y1: y, x2: x + cellW, y2: y });
            // Kanan
            if (maze[c][r].walls[1]) wallSegments.push({ x1: x + cellW, y1: y, x2: x + cellW, y2: y + cellH });
            // Bawah
            if (maze[c][r].walls[2]) wallSegments.push({ x1: x, y1: y + cellH, x2: x + cellW, y2: y + cellH });
            // Kiri
            if (maze[c][r].walls[3]) wallSegments.push({ x1: x, y1: y, x2: x, y2: y + cellH });
        }
    }
}

/* ==========================================================================
   RENDER CANVAS
   ========================================================================== */
function drawGame() {
    // Bersihkan canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Gambar Dinding Labirin (Tipis sesuai request)
    ctx.strokeStyle = "#1a202c";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    
    ctx.beginPath();
    for (let wall of wallSegments) {
        ctx.moveTo(wall.x1, wall.y1);
        ctx.lineTo(wall.x2, wall.y2);
    }
    ctx.stroke();

    // 2. Gambar Emoji Buah (Start) & Hewan (Finish)
    ctx.font = `${Math.min(cellW, cellH) * 0.6}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    // Titik Start (Kiri Atas)
    ctx.fillText(levelData.fruitEmoji, cellW / 2, cellH / 2);
    // Titik Finish (Kanan Bawah)
    ctx.fillText(levelData.animalEmoji, (cols - 1) * cellW + cellW / 2, (rows - 1) * cellH + cellH / 2);

    // 3. Gambar Garis Jalur Pemain
    if (path.length > 0) {
        ctx.strokeStyle = levelData.lineColor;
        ctx.lineWidth = Math.min(cellW, cellH) * 0.2; // Ketebalan proporsional
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(path[0].x, path[0].y);
        for (let i = 1; i < path.length; i++) {
            ctx.lineTo(path[i].x, path[i].y);
        }
        ctx.stroke();
    }
}

/* ==========================================================================
   DETEKSI INTERAKSI (TOUCH / MOUSE) & TABRAKAN
   ========================================================================== */
function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
        x: clientX - rect.left,
        y: clientY - rect.top
    };
}

function handleStart(e) {
    if (gameState === 'over') return;
    
    // Trigger BGM nyala kalau belum nyala
    if(window.AudioManager) window.AudioManager.playBGM();

    const pos = getPointerPos(e);
    
    // Cek apakah mulai dari area Start (Kotak kiri atas)
    if (pos.x < cellW && pos.y < cellH) {
        isDrawing = true;
        gameState = 'playing';
        path = [pos];
        if(window.AudioManager) window.AudioManager.playSound('draw');
    }
}

function handleMove(e) {
    if (!isDrawing || gameState !== 'playing') return;
    // e.preventDefault(); // Mencegah scrolling browser pas narik garis

    const pos = getPointerPos(e);
    path.push(pos);
    drawGame();
    checkCollision(pos);
    checkWin(pos);
}

function handleEnd() {
    isDrawing = false;
}

// Rumus Matematika Jarak Titik ke Garis buat Deteksi Nabrak Dinding
function distToSegmentSquared(p, v, w) {
    let l2 = (v.x - w.x)**2 + (v.y - w.y)**2;
    if (l2 === 0) return (p.x - v.x)**2 + (p.y - v.y)**2;
    let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
    t = Math.max(0, Math.min(1, t));
    return (p.x - (v.x + t * (w.x - v.x)))**2 + (p.y - (v.y + t * (w.y - v.y)))**2;
}

function checkCollision(pos) {
    const hitRadius = (Math.min(cellW, cellH) * 0.2) / 2 + 2; // toleransi 2px
    
    for (let wall of wallSegments) {
        let distSq = distToSegmentSquared(pos, {x: wall.x1, y: wall.y1}, {x: wall.x2, y: wall.y2});
        if (distSq < hitRadius * hitRadius) {
            triggerFail();
            break;
        }
    }
}

function checkWin(pos) {
    // Area finish adalah kotak kanan bawah
    const finishX = (cols - 1) * cellW;
    const finishY = (rows - 1) * cellH;
    
    // Kalau titik masuk ke dalam kotak finish agak ke tengah
    if (pos.x > finishX + cellW * 0.2 && pos.y > finishY + cellH * 0.2) {
        triggerWin();
    }
}

/* ==========================================================================
   GAME OVER / WIN STATES
   ========================================================================== */
function triggerFail() {
    gameState = 'over';
    isDrawing = false;
    if(window.AudioManager) window.AudioManager.playSound('fail');

    popupTitle.textContent = "Yah, Nabrak!";
    popupText.textContent = "Kamu gagal, jangan sampai nyentuh garis labirin ya. Ayo coba lagi!";
    popupBtn.textContent = "Coba Lagi";
    popupBtn.onclick = initGame;
    
    popupOverlay.classList.remove('hidden');
}

function triggerWin() {
    gameState = 'over';
    isDrawing = false;

    // Kalau berhasil tamat level 10
    if (currentLevelIndex === window.gameLevels.length - 1) {
        if(window.AudioManager) window.AudioManager.playSound('tamat');
        popupTitle.textContent = "Luar Biasa! 🎉";
        popupText.textContent = "Hebat banget! Kamu berhasil nyelesain semua level dari 1 sampai 10! Keren!";
        popupBtn.textContent = "Main Lagi dari Level 1";
        popupBtn.onclick = () => {
            currentLevelIndex = 0;
            localStorage.setItem('mazeGameLevel', 1);
            initGame();
        };
        popupOverlay.classList.remove('hidden');
    } else {
        // Berhasil level biasa
        if(window.AudioManager) window.AudioManager.playSound('success');
        popupTitle.textContent = "Yey Kamu Berhasil!";
        popupText.textContent = "Ayo lanjut ke level yang lebih seru!";
        popupBtn.textContent = "Lanjut";
        
        // Simpan progress
        let nextLvl = currentLevelIndex + 2;
        localStorage.setItem('mazeGameLevel', nextLvl);
        
        popupBtn.onclick = () => {
            currentLevelIndex++;
            initGame();
        };
        popupOverlay.classList.remove('hidden');
    }
}

/* ==========================================================================
   EVENT LISTENERS
   ========================================================================== */
// Mouse Events
canvas.addEventListener('mousedown', handleStart);
canvas.addEventListener('mousemove', handleMove);
canvas.addEventListener('mouseup', handleEnd);
canvas.addEventListener('mouseleave', handleEnd);

// Touch Events (HP/Tablet)
canvas.addEventListener('touchstart', (e) => { e.preventDefault(); handleStart(e); }, { passive: false });
canvas.addEventListener('touchmove', (e) => { e.preventDefault(); handleMove(e); }, { passive: false });
canvas.addEventListener('touchend', (e) => { e.preventDefault(); handleEnd(); }, { passive: false });

// Re-render kalo HP di-rotate/resize
window.addEventListener('resize', initGame);

// Mulai game pas semua keload
window.addEventListener('load', initGame);