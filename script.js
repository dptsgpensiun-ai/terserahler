document.documentElement.classList.add('js');

(function () {
    var header = document.querySelector('header');
    var pengumuman = header.querySelector('.pengumuman');
    var links = document.querySelectorAll('header a[href^="#"]');
    var sections = document.querySelectorAll('main section[id]');
    var topBtn = document.querySelector('.ke-atas');

    // Tandai menu aktif
    if ('IntersectionObserver' in window) {
        var nav = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                links.forEach(function (a) {
                    var aktif = a.getAttribute('href') === '#' + e.target.id;
                    if (aktif) {
                        a.setAttribute('aria-current', 'true');
                        if (a.closest('nav')) a.scrollIntoView({ inline: 'center', block: 'nearest' });
                    } else {
                        a.removeAttribute('aria-current');
                    }
                });
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        sections.forEach(function (s) { nav.observe(s); });

        // Animasi muncul saat di-scroll
        var rev = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('terlihat'); rev.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll('.card, .rantai, .dalil, .tabs').forEach(function (el) {
            el.classList.add('muncul'); rev.observe(el);
        });
    }

    // Tinggi navbar (saat pengumuman terbuka) dipakai agar hero pas satu layar
    function ukurHeader() {
        var tinggi = header.offsetHeight;
        if (pengumuman) tinggi += pengumuman.scrollHeight - pengumuman.offsetHeight;
        document.documentElement.style.setProperty('--header-h', tinggi + 'px');
    }
    ukurHeader();
    window.addEventListener('load', ukurHeader);
    window.addEventListener('resize', ukurHeader);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ukurHeader);

    // Tutup pengumuman
    var tutup = header.querySelector('.tutup');
    if (tutup) {
        tutup.addEventListener('click', function () {
            header.classList.add('pengumuman-tutup');
            ukurHeader();
        });
    }

    // Navbar ringkas + tombol kembali ke atas saat di-scroll
    function saatScroll() {
        header.classList.toggle('ringkas', window.scrollY > 40);
        topBtn.classList.toggle('tampil', window.scrollY > 600);
    }
    window.addEventListener('scroll', saatScroll, { passive: true });
    saatScroll();

    // Tab sumber hukum
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab-list [role="tab"]'));
    function pilih(i, fokus) {
        tabs.forEach(function (t, k) {
            var on = i === k;
            t.setAttribute('aria-selected', on);
            t.tabIndex = on ? 0 : -1;
            document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        });
        if (fokus) tabs[i].focus();
    }
    if (tabs.length) {
        pilih(0);
        tabs.forEach(function (t, i) {
            t.addEventListener('click', function () { pilih(i); });
            t.addEventListener('keydown', function (e) {
                var k = e.key, n = tabs.length, to = null;
                if (k === 'ArrowDown' || k === 'ArrowRight') to = (i + 1) % n;
                else if (k === 'ArrowUp' || k === 'ArrowLeft') to = (i - 1 + n) % n;
                else if (k === 'Home') to = 0;
                else if (k === 'End') to = n - 1;
                if (to !== null) { e.preventDefault(); pilih(to, true); }
            });
        });
    }
})();
