// Hero → content: the hero moves at 45% of the scroll and darkens; the About section covers it.
(function () {
    var hero = document.querySelector('.h2Hero');
    var media = hero && hero.querySelector('.h2HeroMedia');
    if (!hero || !media || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var ticking = false;
    function update() {
        ticking = false;
        var h = hero.offsetTop + hero.offsetHeight;
        var y = Math.min(Math.max(window.scrollY, 0), h);
        hero.style.transform = 'translate3d(0,' + (y * 0.45).toFixed(1) + 'px,0)';
        media.style.setProperty('--hero-dim', (y / h * 0.45).toFixed(3));
    }
    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
