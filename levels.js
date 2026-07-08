/* ==========================================================================
   DATA 10 LEVEL GAME LABIRIN
   ========================================================================== */

const levels = [
    {
        level: 1,
        title: "Bantu Semangka Menuju Kuda Nil",
        fruitEmoji: "🍉",
        animalEmoji: "🦛",
        lineColor: "#ff4757", // Merah Semangka
        cols: 4, // Makin dikit kolom/baris, makin gampang
        rows: 5
    },
    {
        level: 2,
        title: "Bantu Pisang Menuju Monyet",
        fruitEmoji: "🍌",
        animalEmoji: "🐒",
        lineColor: "#eccc68", // Kuning Pisang
        cols: 5,
        rows: 6
    },
    {
        level: 3,
        title: "Bantu Bambu Menuju Panda",
        fruitEmoji: "🎋",
        animalEmoji: "🐼",
        lineColor: "#2ed573", // Hijau Bambu
        cols: 5,
        rows: 7
    },
    {
        level: 4,
        title: "Bantu Apel Menuju Kuda",
        fruitEmoji: "🍎",
        animalEmoji: "🐎",
        lineColor: "#ff6b81", // Merah Apel
        cols: 6,
        rows: 7
    },
    {
        level: 5,
        title: "Bantu Pepaya Menuju Burung",
        fruitEmoji: "🥭", // Pake mangga krn mirip pepaya di bbrp device wkwk
        animalEmoji: "🐦",
        lineColor: "#ffa502", // Oranye Pepaya
        cols: 6,
        rows: 8
    },
    {
        level: 6,
        title: "Bantu Mangga Menuju Kelelawar",
        fruitEmoji: "🥭",
        animalEmoji: "🦇",
        lineColor: "#eccc68", // Kuning Mangga
        cols: 7,
        rows: 8
    },
    {
        level: 7,
        title: "Bantu Mentimun Menuju Kucing",
        fruitEmoji: "🥒",
        animalEmoji: "🐈",
        lineColor: "#7bed9f", // Hijau Mentimun
        cols: 7,
        rows: 9
    },
    {
        level: 8,
        title: "Bantu Jagung Menuju Ayam",
        fruitEmoji: "🌽",
        animalEmoji: "🐔",
        lineColor: "#f1c40f", // Kuning Jagung
        cols: 8,
        rows: 9
    },
    {
        level: 9,
        title: "Bantu Beri Menuju Beruang",
        fruitEmoji: "🍓",
        animalEmoji: "🐻",
        lineColor: "#ff4757", // Merah/Pink Beri
        cols: 8,
        rows: 10
    },
    {
        level: 10,
        title: "Bantu Tomat Menuju Kura-kura",
        fruitEmoji: "🍅",
        animalEmoji: "🐢",
        lineColor: "#ff6348", // Merah Tomat
        cols: 9, // Level paling susah! Gridnya paling rapat
        rows: 11
    }
];

// Biar datanya bisa diakses secara global oleh main.js
window.gameLevels = levels;