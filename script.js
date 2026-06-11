window.addEventListener("load", () => {
    document.querySelector(".hero-content").animate(
    [
        { opacity: 0, transform: "translateY(40px)" },
        { opacity: 1, transform: "translateY(0)" }
    ],
    {
        duration: 1200,
        easing: "ease-out",
        fill: "forwards"
    });

    const track = document.getElementById('personajesTrack');
    const dots = document.querySelectorAll('#carouselDots .dot');
    const btnPrev = document.querySelector('.carousel-btn--prev');
    const btnNext = document.querySelector('.carousel-btn--next');

    if (!track) return;

    const cards = track.querySelectorAll('.personaje-card');
    const total = cards.length;
    let current = 0;

    function visibles() {
        return window.innerWidth <= 900 ? 1 : 2;
    }

    function maxIndex() {
        return total - visibles();
    }

    function goTo(index) {
        current = Math.max(0, Math.min(index, maxIndex()));
        const card = cards[0];
        const gap = 24;
        const offset = (card.offsetWidth + gap) * current;
        track.style.transform = `translateX(-${offset}px)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    btnNext.addEventListener('click', () => goTo(current + 1));
    btnPrev.addEventListener('click', () => goTo(current - 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    window.addEventListener('resize', () => goTo(current));

    goTo(0);

});

// JS CARRUSEL EQUIPO DE PRODUCCIÓN //
 
const equipoTrack = document.getElementById('equipoTrack');
 
if (equipoTrack) {
    const equipoCards = equipoTrack.querySelectorAll('.equipo-card');
    const equipoTotal = equipoCards.length;
    let equipoCurrent = 0;
 
    function equipoVisibles() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 900) return 2;
        return 3;
    }
 
    function equipoMaxIndex() {
        return equipoTotal - equipoVisibles();
    }
 
    function equipoGoTo(index) {
        equipoCurrent = Math.max(0, Math.min(index, equipoMaxIndex()));
        const card = equipoCards[0];
        const gap = 30;
        const offset = (card.offsetWidth + gap) * equipoCurrent;
        equipoTrack.style.transform = `translateX(-${offset}px)`;
    }
 
    document.querySelector('.equipo-btn--prev').addEventListener('click', () => equipoGoTo(equipoCurrent - 1));
    document.querySelector('.equipo-btn--next').addEventListener('click', () => equipoGoTo(equipoCurrent + 1));
    window.addEventListener('resize', () => equipoGoTo(equipoCurrent));
 
    equipoGoTo(0);
}

// JS HERO CARRUSEL//
 
const heroSlides = document.getElementById('heroSlides');
 
if (heroSlides) {
    const heroDots = document.querySelectorAll('.hero-dot');
    const heroBtnPrev = document.querySelector('.hero-btn--prev');
    const heroBtnNext = document.querySelector('.hero-btn--next');
    const totalHeroSlides = 2;
    let heroCurrentSlide = 0;
    let heroTimer;
 
    function heroGoTo(index) {
        heroCurrentSlide = (index + totalHeroSlides) % totalHeroSlides;
        heroSlides.style.transform = `translateX(-${heroCurrentSlide * 100}%)`;
        heroDots.forEach((d, i) => d.classList.toggle('active', i === heroCurrentSlide));
    }
 
    function heroNext() { heroGoTo(heroCurrentSlide + 1); }
    function heroPrev() { heroGoTo(heroCurrentSlide - 1); }
 
    function startHeroTimer() {
        clearInterval(heroTimer);
        heroTimer = setInterval(heroNext, 10000);
    }
 
    heroBtnNext.addEventListener('click', () => { heroNext(); startHeroTimer(); });
    heroBtnPrev.addEventListener('click', () => { heroPrev(); startHeroTimer(); });
    heroDots.forEach((dot, i) => dot.addEventListener('click', () => { heroGoTo(i); startHeroTimer(); }));
 
    heroGoTo(0);
    startHeroTimer();
}
 