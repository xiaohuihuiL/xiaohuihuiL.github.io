function getCookie(name) {
    var match = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
    return match ? decodeURIComponent(match[2]) : null;
}

function setCookie(name, value, days) {
    var lifetime = days === undefined ? 365 : days;
    var expires = new Date(Date.now() + lifetime * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = name + '=' + encodeURIComponent(value) + ';path=/;SameSite=Lax;expires=' + expires;
}

function deleteCookie(name) {
    setCookie(name, '', -1);
}

function updateThemeToggle() {
    var toggle = document.getElementById('theme-toggle');
    var icon = document.getElementById('theme-toggle-icon');
    var isDark = document.body.classList.contains('dark');
    var label = isDark ? '切换到浅色模式' : '切换到深色模式';

    if (toggle) {
        toggle.setAttribute('aria-label', label);
        toggle.setAttribute('aria-pressed', String(isDark));
        toggle.setAttribute('title', label);
    }
    if (icon) {
        icon.textContent = isDark ? '☀' : '☾';
    }
}

function toggleDarkMode() {
    var isDark = document.body.classList.toggle('dark');
    setCookie('theme', isDark ? 'dark' : 'light');
    updateThemeToggle();
}

(function () {
    function initTheme() {
        var savedTheme = getCookie('theme');
        var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        var isDark = savedTheme === 'dark' || (savedTheme !== 'light' && prefersDark);

        document.body.classList.toggle('dark', isDark);
        updateThemeToggle();

        var toggle = document.getElementById('theme-toggle');
        if (toggle) {
            toggle.addEventListener('click', toggleDarkMode);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTheme);
    } else {
        initTheme();
    }
})();
