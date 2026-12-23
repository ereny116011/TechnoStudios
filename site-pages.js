// TechnoStudios - yasal/iletişim sayfaları ortak davranışı (tema + dil)
(function () {
    var LANG_KEY = 'ts-lang';
    var THEME_KEY = 'ts-theme';
    var I18N = window.TS_PAGE_I18N || { en: {}, es: {} };

    function normLang(v) { return v === 'en' || v === 'es' ? v : 'tr'; }
    function currentLang() {
        try { return normLang(localStorage.getItem(LANG_KEY) || 'tr'); } catch (e) { return 'tr'; }
    }

    var UI = {
        en: {
            themeLight: 'Light theme',
            themeDark: 'Dark theme',
            rights: 'All rights reserved.',
            links: '<a href="gizlilik.html">Privacy</a> · <a href="kvkk.html">KVKK</a> · <a href="kullanim-sartlari.html">Terms of Use</a> · <a href="cerez-politikasi.html">Cookies</a> · <a href="iletisim.html">Contact</a>',
            navHome: 'Home',
            contactEmail: 'Email',
            contactHours: 'Support hours',
            contactHoursValue: 'Weekdays 09:00 - 18:00',
            phMessage: 'Briefly describe the situation and your request.',
            errEmpty: 'Please fill in the name, email and message fields.',
            errEmail: 'Enter a valid email address.',
            errConsent: 'Please tick the consent box to send.',
            sending: 'Sending...',
            sent: 'Your message has been sent. We will get back to you as soon as possible.',
            sendFailed: 'Could not send. Please try again later.',
            connError: 'Connection error. Check your internet connection and try again.'
        },
        es: {
            themeLight: 'Tema claro',
            themeDark: 'Tema oscuro',
            rights: 'Todos los derechos reservados.',
            links: '<a href="gizlilik.html">Privacidad</a> · <a href="kvkk.html">KVKK</a> · <a href="kullanim-sartlari.html">Términos de uso</a> · <a href="cerez-politikasi.html">Cookies</a> · <a href="iletisim.html">Contacto</a>',
            navHome: 'Inicio',
            contactEmail: 'Correo electrónico',
            contactHours: 'Horario de soporte',
            contactHoursValue: 'Días laborables 09:00 - 18:00',
            phMessage: 'Describe brevemente la situación y tu solicitud.',
            errEmpty: 'Rellena los campos de nombre, correo y mensaje.',
            errEmail: 'Introduce una dirección de correo válida.',
            errConsent: 'Marca la casilla de consentimiento para enviar.',
            sending: 'Enviando...',
            sent: 'Tu mensaje se ha enviado. Te responderemos lo antes posible.',
            sendFailed: 'No se pudo enviar. Inténtalo de nuevo más tarde.',
            connError: 'Error de conexión. Comprueba tu conexión a internet e inténtalo de nuevo.'
        }
    };
    var TR = {
        themeLight: 'Açık tema',
        themeDark: 'Koyu tema',
        rights: 'Tüm hakları saklıdır.',
        links: '<a href="gizlilik.html">Gizlilik</a> · <a href="kvkk.html">KVKK</a> · <a href="kullanim-sartlari.html">Kullanım Şartları</a> · <a href="cerez-politikasi.html">Çerezler</a> · <a href="iletisim.html">İletişim</a>',
        navHome: 'Ana sayfa',
        contactEmail: 'E-posta',
        contactHours: 'Destek saatleri',
        contactHoursValue: 'Hafta içi 09.00 - 18.00',
        phMessage: 'Kısaca durumu ve talebinizi yazın.',
        errEmpty: 'Lütfen ad, e-posta ve mesaj alanlarını doldurun.',
        errEmail: 'Geçerli bir e-posta adresi girin.',
        errConsent: 'Göndermek için onay kutusunu işaretleyin.',
        sending: 'Gönderiliyor...',
        sent: 'Mesajınız iletildi. En kısa sürede size dönüş yapacağız.',
        sendFailed: 'Gönderilemedi. Lütfen daha sonra tekrar deneyin.',
        connError: 'Bağlantı hatası. İnternet bağlantınızı kontrol edip tekrar deneyin.'
    };
    function ui(key) {
        var l = currentLang();
        if (l === 'tr') return TR[key] != null ? TR[key] : key;
        return (UI[l] && UI[l][key] != null) ? UI[l][key] : (TR[key] != null ? TR[key] : key);
    }
    window.tsPageT = function (trText) {
        var map = {
            'Lütfen ad, e-posta ve mesaj alanlarını doldurun.': 'errEmpty',
            'Geçerli bir e-posta adresi girin.': 'errEmail',
            'Göndermek için onay kutusunu işaretleyin.': 'errConsent',
            'Gönderiliyor...': 'sending',
            'Mesajınız iletildi. En kısa sürede size dönüş yapacağız.': 'sent',
            'Gönderilemedi. Lütfen daha sonra tekrar deneyin.': 'sendFailed',
            'Bağlantı hatası. İnternet bağlantınızı kontrol edip tekrar deneyin.': 'connError'
        };
        return map[trText] ? ui(map[trText]) : trText;
    };

    var META = {
        'iletisim.html': {
            en: { title: 'Contact | TechnoStudios', desc: 'Get in touch with TechnoStudios: support requests, course registration, collaboration and other questions.' },
            es: { title: 'Contacto | TechnoStudios', desc: 'Ponte en contacto con TechnoStudios: solicitudes de soporte, inscripción a cursos, colaboración y otras consultas.' }
        },
        'gizlilik.html': {
            en: { title: 'Privacy Policy | TechnoStudios', desc: 'Privacy policy explaining what data we process, why and how in TechnoStudios and FireEye products.' },
            es: { title: 'Política de Privacidad | TechnoStudios', desc: 'Política de privacidad que explica qué datos tratamos, por qué y cómo en los productos TechnoStudios y FireEye.' }
        },
        'kvkk.html': {
            en: { title: 'KVKK Disclosure Notice | TechnoStudios', desc: 'Disclosure notice on the processing of personal data under Personal Data Protection Law No. 6698.' },
            es: { title: 'Aviso de información KVKK | TechnoStudios', desc: 'Aviso informativo sobre el tratamiento de datos personales conforme a la Ley n.º 6698.' }
        },
        'cerez-politikasi.html': {
            en: { title: 'Cookie Policy | TechnoStudios', desc: 'Information about cookies and local storage used on the TechnoStudios website.' },
            es: { title: 'Política de cookies | TechnoStudios', desc: 'Información sobre las cookies y el almacenamiento local utilizados en el sitio de TechnoStudios.' }
        },
        'kullanim-sartlari.html': {
            en: { title: 'Terms of Use | TechnoStudios', desc: 'Terms and conditions for using the TechnoStudios website and the FireEye product.' },
            es: { title: 'Términos de uso | TechnoStudios', desc: 'Términos y condiciones de uso del sitio de TechnoStudios y del producto FireEye.' }
        }
    };
    var pageFile = (location.pathname.split('/').pop() || 'iletisim.html').toLowerCase();
    var originalTitle = document.title;
    var originalDesc = (document.querySelector('meta[name="description"]') || {}).content || '';

    function applyPageLang(lang) {
        lang = normLang(lang);
        var dict = I18N[lang] || {};
        document.documentElement.lang = lang;
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (dict[key] != null) el.innerHTML = dict[key];
            else if (el.dataset.trHtml != null) el.innerHTML = el.dataset.trHtml;
        });
        // Dil seçici
        var sel = document.getElementById('ts-lang-select');
        if (sel) sel.value = lang;

        // Footer
        var year = new Date().getFullYear();
        var footerSpans = document.querySelectorAll('.site-footer > span');
        if (footerSpans.length >= 2) {
            footerSpans[0].innerHTML = '© <span id="ts-year">' + year + '</span> TechnoStudios · ' + ui('rights');
            footerSpans[1].innerHTML = ui('links');
        }

        // Başlık / açıklama
        var meta = META[pageFile];
        if (meta && lang !== 'tr' && meta[lang]) {
            document.title = meta[lang].title;
            var d = document.querySelector('meta[name="description"]');
            if (d) d.setAttribute('content', meta[lang].desc);
        } else {
            document.title = originalTitle;
            var d2 = document.querySelector('meta[name="description"]');
            if (d2) d2.setAttribute('content', originalDesc);
        }

        // İletişim sayfasına özel alanlar
        var ph = document.getElementById('c-message');
        if (ph) ph.setAttribute('placeholder', ui('phMessage'));
        var cards = document.querySelectorAll('.contact-card');
        if (cards.length >= 2) {
            var k0 = cards[0].querySelector('.k'); if (k0) k0.textContent = ui('contactEmail');
            var k1 = cards[1].querySelector('.k'); if (k1) k1.textContent = ui('contactHours');
            var v1 = cards[1].querySelector('.v'); if (v1) v1.textContent = ui('contactHoursValue');
        }
        updateThemeBtn();
    }

    function updateThemeBtn() {
        var btn = document.getElementById('ts-theme-btn');
        if (btn) btn.textContent = document.body.classList.contains('light') ? ui('themeDark') : ui('themeLight');
    }

    window.tsSetLang = function (lang) { applyPageLang(lang); };

    try {
        if (localStorage.getItem(THEME_KEY) === 'light') {
            document.body.classList.add('light');
        }
    } catch (e) { /* localStorage kapalı olabilir */ }

    window.toggleTsTheme = function (btn) {
        document.body.classList.toggle('light');
        var isLight = document.body.classList.contains('light');
        try { localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark'); } catch (e) {}
        updateThemeBtn();
    };

    document.addEventListener('DOMContentLoaded', function () {
        // Orijinal TR HTML'i sakla (geri dönüş için)
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            if (el.dataset.trHtml == null) el.dataset.trHtml = el.innerHTML;
        });
        applyPageLang(currentLang());
    });
})();
