/* ETL Host LITE - 6 static petals, zero animation loop */
(function () {
    var c = document.getElementById('sakuraContainer');
    if (!c) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 6; i++) {
        var p = document.createElement('div');
        p.className = 'petal';
        var s = 12 + (i % 3) * 4;
        p.style.width = s + 'px';
        p.style.height = s + 'px';
        p.style.left = (8 + i * 16) + '%';
        p.style.top = (12 + (i * 37) % 75) + '%';
        frag.appendChild(p);
    }
    c.appendChild(frag);
})();
