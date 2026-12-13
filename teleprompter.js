// Teleprompter: the words of [data-teleprompt] light up one by one as the text scrolls up the screen.
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var items = [];
    function split(item) {
        item.mo.disconnect();
        var walker = document.createTreeWalker(item.el, NodeFilter.SHOW_TEXT, null);
        var nodes = [], n;
        while ((n = walker.nextNode())) if (!n.parentNode.classList.contains('tpWord')) nodes.push(n);
        nodes.forEach(function (t) {
            var frag = document.createDocumentFragment();
            t.textContent.split(/(\s+)/).forEach(function (part) {
                if (!part) return;
                if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
                var s = document.createElement('span'); s.className = 'tpWord'; s.textContent = part; frag.appendChild(s);
            });
            t.parentNode.replaceChild(frag, t);
        });
        item.words = item.el.querySelectorAll('.tpWord');
        item.mo.observe(item.el, { childList: true, subtree: true, characterData: true });
        update();
    }
    function update() {
        var vh = window.innerHeight, start = vh * 0.9, end = vh * 0.5;
        items.forEach(function (item) {
            var top = item.el.getBoundingClientRect().top;
            var p = Math.min(Math.max((start - top) / (start - end), 0), 1);
            var lit = Math.round(p * item.words.length);
            for (var i = 0; i < item.words.length; i++) item.words[i].classList.toggle('on', i < lit);
        });
    }
    document.querySelectorAll('[data-teleprompt]').forEach(function (el) {
        var item = { el: el, words: [] };
        // the language switch rewrites the text: split it again
        item.mo = new MutationObserver(function () { split(item); });
        items.push(item);
        el.classList.add('tpReady');
        split(item);
    });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
})();
