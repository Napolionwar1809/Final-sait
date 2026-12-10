document.addEventListener('DOMContentLoaded', () => {
    
    
    const burger = document.getElementById('burgerMenu');
    const navList = document.getElementById('navList');

    if (burger) {
        burger.addEventListener('click', () => {
            navList.classList.toggle('active');
        });
    }

    
    const track = document.getElementById('track');
    if (track) {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        let currentIndex = 0;
        const totalSlides = track.children.length;

        function updateCarousel() {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        }

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateCarousel();
        });

        
        setInterval(() => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateCarousel();
        }, 4000);
    }
});
