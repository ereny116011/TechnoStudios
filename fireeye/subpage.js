// FireEye alt sayfaları (indir / güvenlik): dil + tema desteği
(function () {
    var page = /security\.html$/i.test(location.pathname) ? 'security' : 'download';
    var DICT = {
        tr: {
            pageTitleDownload: 'FireEye - İndir',
            pageTitleSecurity: 'FireEye - Güvenlik',
            back: '← Ana Portala Dön',
            subtitle: 'Akıllı Yangın Algılama & Erken Müdahale Sistemi',
            navFeatures: 'Özellikler',
            navSecurity: 'Güvenlik',
            navDownload: 'İndir',
            downloadLatest: 'FireEye APK İndir ({v})',
            fileInfo: 'Sürüm: {v} | Android 7.0+ Uyumluluğu',
            oldReleasesTitle: 'Eski Sürümler',
            oldReleasesSub: 'Önceki kararlı sürümleri arşivden indirebilirsin.',
            oldReleaseDownload: 'İndir {v}',
            secBadgeTitle: '0/67 - Temiz & Güvenli',
            secDesc: 'FireEye APK dosyası VirusTotal üzerinden sektör lideri 67 farklı antivirüs motoru (Kaspersky, BitDefender, vb.) tarafından taranmış ve sistemin tamamen güvenli olduğu doğrulanmıştır.',
            secVtLink: 'VirusTotal Raporunu Görüntüle ↗'
        },
        en: {
            pageTitleDownload: 'FireEye - Download',
            pageTitleSecurity: 'FireEye - Security',
            back: '← Back to Portal',
            subtitle: 'Smart Fire Detection & Early Response System',
            navFeatures: 'Features',
            navSecurity: 'Security',
            navDownload: 'Download',
            downloadLatest: 'Download FireEye APK ({v})',
            fileInfo: 'Version: {v} | Android 7.0+ compatible',
            oldReleasesTitle: 'Older Versions',
            oldReleasesSub: 'You can download previous stable versions from the archive.',
            oldReleaseDownload: 'Download {v}',
            secBadgeTitle: '0/67 - Clean & Safe',
            secDesc: 'The FireEye APK has been scanned on VirusTotal by 67 industry-leading antivirus engines (Kaspersky, BitDefender, etc.) and confirmed to be completely safe.',
            secVtLink: 'View VirusTotal Report ↗'
        },
        es: {
            pageTitleDownload: 'FireEye - Descargar',
            pageTitleSecurity: 'FireEye - Seguridad',
            back: '← Volver al portal',
            subtitle: 'Sistema inteligente de detección de incendios y respuesta temprana',
            navFeatures: 'Funciones',
            navSecurity: 'Seguridad',
            navDownload: 'Descargar',
            downloadLatest: 'Descargar APK de FireEye ({v})',
            fileInfo: 'Versión: {v} | Compatible con Android 7.0+',
            oldReleasesTitle: 'Versiones anteriores',
            oldReleasesSub: 'Puedes descargar versiones estables anteriores del archivo.',
            oldReleaseDownload: 'Descargar {v}',
            secBadgeTitle: '0/67 - Limpio y seguro',
            secDesc: 'El archivo APK de FireEye ha sido analizado en VirusTotal por 67 motores antivirus líderes del sector (Kaspersky, BitDefender, etc.) y se ha confirmado que es totalmente seguro.',
            secVtLink: 'Ver informe de VirusTotal ↗'
        }
    };
    var LANG_KEY = 'ts-lang';
    var THEME_KEY = 'ts-theme';
    function normLang(v) { return DICT[v] ? v : 'tr'; }
    function currentLang() {
        try { return normLang(localStorage.getItem(LANG_KEY) || 'tr'); } catch (e) { return 'tr'; }
    }
    window.feSubLang = currentLang;
    window.feSubText = function (key, vars) {
        var d = DICT[currentLang()] || DICT.tr;
        var s = d[key] != null ? d[key] : (DICT.tr[key] != null ? DICT.tr[key] : key);
        Object.keys(vars || {}).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
        return s;
    };
    window.applySubLang = function (lang) {
        lang = normLang(lang);
        var d = DICT[lang] || DICT.tr;
        document.documentElement.lang = lang;
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var k = el.getAttribute('data-i18n');
            if (d[k] != null) el.textContent = d[k];
        });
        document.title = page === 'security' ? d.pageTitleSecurity : d.pageTitleDownload;
        var meta = document.querySelector('meta[name="description"]');
        if (meta) {
            meta.setAttribute('content', page === 'security'
                ? d.secDesc
                : (lang === 'en' ? 'Download the FireEye Android app. Latest version and older release archive.' : lang === 'es' ? 'Descarga la aplicación FireEye para Android. Última versión y archivo de versiones anteriores.' : 'FireEye Android uygulamasını indir. Güncel sürüm ve eski sürüm arşivi.'));
        }
        var sel = document.getElementById('feSubLang');
        if (sel) sel.value = lang;
        if (typeof window.feSubOnLangChange === 'function') window.feSubOnLangChange(lang);
    };
    window.feSubSetLang = function (lang) { window.applySubLang(lang); };

    function applyTheme() {
        var light = false;
        try { light = (localStorage.getItem(THEME_KEY) || localStorage.getItem('theme')) === 'light'; } catch (e) {}
        document.body.classList.toggle('light', light);
        var b = document.getElementById('feSubThemeBtn');
        if (b) b.textContent = light ? '☀️' : '🌙';
    }
    window.feSubToggleTheme = function () {
        document.body.classList.toggle('light');
        var light = document.body.classList.contains('light');
        try { localStorage.setItem(THEME_KEY, light ? 'light' : 'dark'); } catch (e) {}
        var b = document.getElementById('feSubThemeBtn');
        if (b) b.textContent = light ? '☀️' : '🌙';
    };
    document.addEventListener('DOMContentLoaded', function () {
        applyTheme();
        window.applySubLang(currentLang());
    });
})();
