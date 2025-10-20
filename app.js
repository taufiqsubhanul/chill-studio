/*
Ini adalah kode untuk meng-inisialisasi (menyalakan)
setiap carousel (slider) film menggunakan Swiper.js
*/

// Opsi umum untuk semua carousel
const swiperOptions = {
    slidesPerView: 'auto', // Tampilkan slide sebanyak mungkin (responsif)
    spaceBetween: 10,      // Jarak antar poster
    loop: false,             // Jangan berputar di akhir
    
    // Aktifkan tombol navigasi
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    
    // Atur agar slider bisa di-slide di desktop
    // (selain hanya pakai tombol panah)
    simulateTouch: true,
};

// Inisialisasi Carousel 1: Melanjutkan Tonton
new Swiper('.continue-watching', swiperOptions);

// Inisialisasi Carousel 2: Top Rating
new Swiper('.top-rated', swiperOptions);

// Inisialisasi Carousel 3: Film Trending
new Swiper('.trending', swiperOptions);

// Inisialisasi Carousel 4: Rilis Baru
new Swiper('.new-releases', swiperOptions);