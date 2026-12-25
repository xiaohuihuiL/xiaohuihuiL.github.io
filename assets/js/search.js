---
---

(function () {
    function initSearch() {
        var search = document.querySelector('.search-container');
        var toggle = document.getElementById('search-toggle');
        var overlay = document.getElementById('search-overlay');
        var input = document.getElementById('searchbar');
        var results = document.getElementById('search-results');

        if (!search || !toggle || !overlay || !input || !results || typeof SimpleJekyllSearch !== 'function') {
            return;
        }

        SimpleJekyllSearch({
            searchInput: input,
            resultsContainer: results,
            json: input.dataset.searchUrl || '/search.json',
            searchResultTemplate: '<a class="search-result" href="{url}"><span>{title}</span><span class="search-result-arrow" aria-hidden="true">↗</span></a>',
            noResultsText: '<p class="search-empty">没有找到相关文章</p>',
            limit: 10
        });

        function openSearch() {
            overlay.hidden = false;
            document.body.classList.add('search-open');
            toggle.setAttribute('aria-expanded', 'true');
            input.focus();
        }

        function closeSearch(restoreFocus) {
            overlay.hidden = true;
            document.body.classList.remove('search-open');
            toggle.setAttribute('aria-expanded', 'false');
            if (restoreFocus) {
                toggle.focus();
            }
        }

        toggle.addEventListener('click', function () {
            if (overlay.hidden) {
                openSearch();
            } else {
                closeSearch();
            }
        });

        overlay.addEventListener('click', function (event) {
            if (event.target === overlay) {
                closeSearch(true);
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !overlay.hidden) {
                closeSearch(true);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSearch);
    } else {
        initSearch();
    }
})();

