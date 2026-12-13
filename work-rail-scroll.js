// Work carousel: on desktop the section pins while the vertical scroll moves the rail sideways;
// once the last card is in view the page scrolls down again. Mobile keeps the swipe carousel.
(function () {
    var section = document.getElementById('work');
    var rail = document.getElementById('workRail');
    var nav = document.getElementById('siteNav');
    if (!section || !rail) return;
    var desktop = window.matchMedia('(min-width: 861px)');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var pin = document.createElement('div');
    pin.className = 'h2WorkPin';
    section.parentNode.insertBefore(pin, section);
    pin.appendChild(section);
    var active = false, top = 0, max = 0, ticking = false;

    function layout() {
        active = desktop.matches && !reduced.matches;
        section.style.position = ''; section.style.top = ''; pin.style.height = '';
        rail.style.scrollSnapType = '';
        if (!active) return;
        rail.style.scrollSnapType = 'none';
        max = Math.max(0, rail.scrollWidth - rail.clientWidth);
        var navH = nav ? nav.offsetHeight : 0;
        var padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
        var contentH = section.offsetHeight - padTop;
        // centre the head + cards in the space under the nav; if they don't fit, keep the head visible
        top = Math.max(navH + 24 - padTop, navH + (window.innerHeight - navH - contentH) / 2 - padTop);
        section.style.position = 'sticky';
        section.style.top = top + 'px';
        pin.style.height = (section.offsetHeight + max) + 'px';
        update();
    }
    function update() {
        ticking = false;
        if (!active) return;
        var p = Math.min(Math.max(top - pin.getBoundingClientRect().top, 0), max);
        rail.scrollLeft = p;
    }
    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', layout);
    window.addEventListener('load', layout);
    desktop.addEventListener('change', layout);
    layout();

    // arrows: while pinned they move the page (which moves the rail); otherwise they scroll the rail
    window.workRailGo = function (dx) {
        if (!active) { rail.scrollBy({ left: dx, behavior: 'smooth' }); return; }
        var cur = Math.min(Math.max(top - pin.getBoundingClientRect().top, 0), max);
        var target = Math.min(Math.max(cur + dx, 0), max);
        window.scrollBy({ top: target - cur, behavior: 'smooth' });
    };
})();
