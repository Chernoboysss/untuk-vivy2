document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('bg-music');
    const introScene = document.getElementById('scene-intro');
    const photoboothScene = document.getElementById('scene-photobooth');
    const resultScene = document.getElementById('scene-result');
    
    const resultImageContainer = resultScene.querySelector('.result-image-container');
    const resultImg1 = resultImageContainer.querySelector('img:nth-child(1)');
    const resultImg2 = resultImageContainer.querySelector('img:nth-child(2)');

    const startButton = document.getElementById('start-journey');
    const chooseNailong = document.getElementById('choose-nailong');
    const chooseMinion = document.getElementById('choose-minion');
    const chooseHellokitty = document.getElementById('choose-hellokitty');
    const retryButtons = document.querySelectorAll('.retry-button');

    // PENTING: Pastikan nama file ini SAMA PERSIS dengan di folder kamu
    // resultImages: [gambar1_hasil, gambar2_hasil]
    // backgroundImages: gambar_utuh_karakter (untuk background)
    const characterData = {
        nailong: {
            results: ['nailong1.png', 'nailong2.png'],
            background: 'nailong.png' // Gambar utuh Nailong untuk background
        },
        minion: {
            results: ['minion1.png', 'minion2.png'],
            background: 'minion.png' // Gambar utuh Minion untuk background
        },
        hellokitty: {
            results: ['hellokity1.png', 'hellokity2.png'], // Perhatikan: 'hellokity'
            background: 'hellokitty.png' // Gambar utuh Hello Kitty untuk background
        }
    };

    // Fungsi untuk menampilkan scene dengan animasi
    function showScene(sceneToShow, characterChoice = null) {
        // Nonaktifkan semua scene
        document.querySelectorAll('.scene').forEach(scene => {
            scene.classList.remove('active');
            // Hapus kelas animasi Animate.css jika ada, agar bisa diulang
            scene.querySelectorAll('.animate__animated').forEach(el => {
                const classesToRemove = Array.from(el.classList).filter(c => c.startsWith('animate__'));
                el.classList.remove(...classesToRemove);
                el.style.animationDelay = ''; // Reset delay animasi
            });
            // Hapus juga animasi bounce untuk gambar hasil
            scene.querySelectorAll('.result-image').forEach(img => {
                img.classList.remove('animate__animated'); // Hapus kelas animate__animated
                img.style.animation = ''; // Hapus properti animasi langsung
            });
        });

        // Aktifkan scene yang dipilih
        sceneToShow.classList.add('active');

        // Tambahkan animasi sesuai scene
        if (sceneToShow === introScene) {
            introScene.querySelector('.greeting').classList.add('animate__animated', 'animate__fadeInDown');
            introScene.querySelector('.main-message').classList.add('animate__animated', 'animate__zoomIn');
            introScene.querySelector('.sub-message').classList.add('animate__animated', 'animate__fadeInUp');
            introScene.querySelector('.invite-text').classList.add('animate__animated', 'animate__fadeIn');
            introScene.querySelector('.action-button').classList.add('animate__animated', 'animate__pulse', 'animate__infinite');

        } else if (sceneToShow === photoboothScene) {
            
            // ==== INI BAGIAN YANG DIPERBAIKI ====
            // Baris di bawah ini aku hapus, karena .text-bubble sudah tidak ada di HTML
            // photoboothScene.querySelector('.text-bubble').classList.add('animate__animated', 'animate__fadeInDown'); 
            // ===================================
            
            // Animasi untuk character cards dengan delay berurutan (ini tetap ada)
            photoboothScene.querySelector('#choose-nailong').classList.add('animate__animated', 'animate__bounceInLeft');
            photoboothScene.querySelector('#choose-minion').classList.add('animate__animated', 'animate__bounceIn');
            photoboothScene.querySelector('#choose-minion').style.animationDelay = '0.2s';
            photoboothScene.querySelector('#choose-hellokitty').classList.add('animate__animated', 'animate__bounceInRight');
            photoboothScene.querySelector('#choose-hellokitty').style.animationDelay = '0.4s';
        
        } else if (sceneToShow === resultScene && characterChoice) {
            // Atur background dari result scene
            // Gunakan `backgroundImage` pada pseudo-element ::before
            const bgImageUrl = `url(${characterData[characterChoice].background})`;
            resultScene.style.setProperty('--background-image', bgImageUrl);
            
            // Tambahkan kelas animasi ke gambar hasil
            resultImg1.style.animation = 'bounceResultImage 1.5s ease-in-out infinite alternate';
            resultImg2.style.animation = 'bounceResultImage 1.5s ease-in-out infinite alternate 0.3s'; // Delay 0.3s

            resultScene.querySelector('.result-message').classList.add('animate__animated', 'animate__fadeIn');
            resultScene.querySelector('.result-message').style.animationDelay = '0.8s';
        }

        music.play().catch(e => console.log("Musik tidak bisa diputar otomatis:", e));
    }

    // ==== Event Listeners ====

    startButton.addEventListener('click', () => {
        showScene(photoboothScene);
    });

    // Pilihan Karakter (logika diubah untuk 2 gambar dan background)
    chooseNailong.addEventListener('click', () => {
        resultImg1.src = characterData.nailong.results[0];
        resultImg2.src = characterData.nailong.results[1];
        showScene(resultScene, 'nailong'); // Kirim pilihan karakter untuk background
    });

    chooseMinion.addEventListener('click', () => {
        resultImg1.src = characterData.minion.results[0];
        resultImg2.src = characterData.minion.results[1];
        showScene(resultScene, 'minion'); // Kirim pilihan karakter untuk background
    });

    chooseHellokitty.addEventListener('click', () => {
        resultImg1.src = characterData.hellokitty.results[0];
        resultImg2.src = characterData.hellokitty.results[1];
        showScene(resultScene, 'hellokitty'); // Kirim pilihan karakter untuk background
    });

    retryButtons.forEach(button => {
        button.addEventListener('click', () => {
            showScene(photoboothScene);
        });
    });

    // Inisialisasi: Tampilkan intro saat pertama kali load
    showScene(introScene);
});