/* ==========================================================================
   AUDIO MANAGER (BGM & SFX)
   ========================================================================== */

const AudioManager = {
    // Inisialisasi file audio sesuai struktur folder lu bro
    bgm: new Audio('assets/audio/bgm-adem.mp3'),
    sfxDraw: new Audio('assets/audio/sfx-draw.mp3'),
    sfxFail: new Audio('assets/audio/sfx-fail.mp3'),
    sfxSuccess: new Audio('assets/audio/sfx-success.mp3'),
    sfxTamat: new Audio('assets/audio/sfx-tamat.mp3'),
    
    isMuted: false,

    init: function() {
        // Bikin BGM ngeloop terus-terusan dan volumenya gak terlalu kenceng
        this.bgm.loop = true;
        this.bgm.volume = 0.4; // Volume 40% biar adem beneran

        // Volume SFX
        this.sfxDraw.volume = 0.5;
        this.sfxFail.volume = 0.7;
        this.sfxSuccess.volume = 0.8;
        this.sfxTamat.volume = 0.9;

        // Cek localStorage, apakah sebelumnya disetting mute?
        const savedState = localStorage.getItem('mazeGameMuted');
        if (savedState === 'true') {
            this.isMuted = true;
        }

        this.updateIcon();

        // Pasang event listener ke tombol speaker di header
        const soundBtn = document.getElementById('sound-btn');
        if (soundBtn) {
            soundBtn.addEventListener('click', () => this.toggleSound());
        }
    },

    toggleSound: function() {
        this.isMuted = !this.isMuted;
        localStorage.setItem('mazeGameMuted', this.isMuted); // Simpen pilihan ke lokal
        this.updateIcon();

        if (this.isMuted) {
            this.bgm.pause();
        } else {
            // Coba play BGM, pake catch buat hindarin error kalo browser ngeblok autoplay
            this.bgm.play().catch(e => console.log("Tunggu interaksi user untuk BGM"));
        }
    },

    updateIcon: function() {
        const icon = document.getElementById('sound-icon');
        if (icon) {
            // Kalau lu nanti pake gambar SVG, lu bisa ganti logic textContent ini jadi ubah src image
            icon.textContent = this.isMuted ? '🔇' : '🔊';
        }
    },

    playBGM: function() {
        if (!this.isMuted && this.bgm.paused) {
            this.bgm.play().catch(e => console.log("Menunggu interaksi user"));
        }
    },

    playSound: function(type) {
        if (this.isMuted) return;

        let sound;
        switch(type) {
            case 'draw': 
                sound = this.sfxDraw; 
                break;
            case 'fail': 
                sound = this.sfxFail; 
                break;
            case 'success': 
                sound = this.sfxSuccess; 
                break;
            case 'tamat': 
                sound = this.sfxTamat; 
                break;
        }

        if (sound) {
            sound.currentTime = 0; // Reset audio ke detik 0 biar bisa diputar beruntun dengan cepat
            sound.play().catch(e => console.log("Audio diblokir browser"));
        }
    }
};

// Jalankan init pas HTML selesai diload
window.addEventListener('DOMContentLoaded', () => {
    AudioManager.init();
});