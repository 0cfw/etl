/**
 * ETL Host LITE - Main JavaScript
 * Minimal, PS4 browser friendly
 */

document.addEventListener('DOMContentLoaded', function () {
    initHENSelection();
    initNavigation();
    initCTAButton();
});

function initHENSelection() {
    var henCards = document.querySelectorAll('.hen-card');
    var goldhenContainer = document.getElementById('goldhenVersionContainer');
    var versionSelect = document.getElementById('goldhenVersion');

    var selectedHEN = sessionStorage.getItem('etl_selected_hen') || 'nexhen';
    var savedVersion = sessionStorage.getItem('etl_goldhen_version') || '6.00';
    if (versionSelect) versionSelect.value = savedVersion;

    function update(hen) {
        henCards.forEach(function (card) {
            if (card.getAttribute('data-hen') === hen) card.classList.add('selected');
            else card.classList.remove('selected');
        });
        if (goldhenContainer) {
            if (hen === 'goldhen') goldhenContainer.classList.add('active');
            else goldhenContainer.classList.remove('active');
        }
    }

    update(selectedHEN);

    henCards.forEach(function (card) {
        card.addEventListener('click', function () {
            var hen = card.getAttribute('data-hen');
            update(hen);
            sessionStorage.setItem('etl_selected_hen', hen);
        });
    });

    if (versionSelect) {
        versionSelect.addEventListener('change', function (e) {
            sessionStorage.setItem('etl_goldhen_version', e.target.value);
        });
    }
}

function initNavigation() {
    var links = document.querySelectorAll('.nav-link');
    links.forEach(function (link) {
        link.addEventListener('click', function (e) {
            var target = link.getAttribute('href');
            if (!target || target === '#') { e.preventDefault(); return; }
            if (target.charAt(0) === '#') {
                e.preventDefault();
                links.forEach(function (l) { l.classList.remove('active'); });
                link.classList.add('active');
                var el = document.querySelector(target);
                if (el) el.scrollIntoView();
            }
        });
    });
}

function initCTAButton() {
    var btn = document.getElementById('startExploitBtn');
    var overlay = document.getElementById('loadingOverlay');
    if (!btn) return;

    btn.addEventListener('click', function () {
        if (overlay) overlay.classList.add('active');
        setTimeout(function () {
            window.location.href = 'exploit.html';
        }, 800);
    });
}
