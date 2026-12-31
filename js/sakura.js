/**
 * ETL Host LITE - Sakura Background
 * 12 CSS-animated petals, zero JS animation loop (PS4 friendly)
 */

(function () {
    'use strict';

    var container = document.getElementById('sakuraContainer');
    if (!container) return;

    var count = 12;
    var colors = ['#ffb6c1', '#ff69b4', '#ffc0cb'];
    var frag = document.createDocumentFragment();

    for (var i = 0; i < count; i++) {
        var petal = document.createElement('div');
        var size = Math.round(Math.random() * 11 + 9);
        var left = Math.random() * 100;
        var duration = Math.round(Math.random() * 12 + 14);
        var delay = Math.round(Math.random() * 15);
        var color = colors[i % colors.length];

        petal.className = 'sakura-petal';
        petal.style.left = left + '%';
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        petal.style.color = color;
        petal.style.opacity = '0.55';
        petal.style.animationDuration = duration + 's';
        petal.style.animationDelay = '-' + delay + 's';
        petal.innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 50 Q30 20 10 35 Q0 50 15 70 Q30 90 50 75 Q70 90 85 70 Q100 50 90 35 Q70 20 50 50 Z" fill="currentColor"/></svg>';
        frag.appendChild(petal);
    }

    container.appendChild(frag);
})();
