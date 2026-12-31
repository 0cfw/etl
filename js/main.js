/* ETL Host LITE - minimal HEN selector */
document.addEventListener('DOMContentLoaded', function () {
    var cards = document.querySelectorAll('.hen-card');
    var ghBox = document.getElementById('goldhenVersionContainer');
    var ghSel = document.getElementById('goldhenVersion');

    var saved = sessionStorage.getItem('etl_selected_hen') || 'nexhen';
    if (sessionStorage.getItem('etl_goldhen_version')) ghSel.value = sessionStorage.getItem('etl_goldhen_version');

    function update(hen) {
        for (var i = 0; i < cards.length; i++) {
            cards[i].className = 'hen-card' + (cards[i].getAttribute('data-hen') === hen ? ' selected' : '');
        }
        ghBox.style.display = hen === 'goldhen' ? 'block' : 'none';
    }
    update(saved);

    for (var i = 0; i < cards.length; i++) {
        cards[i].addEventListener('click', function () {
            var hen = this.getAttribute('data-hen');
            update(hen);
            sessionStorage.setItem('etl_selected_hen', hen);
        });
    }
    ghSel.addEventListener('change', function () {
        sessionStorage.setItem('etl_goldhen_version', ghSel.value);
    });

    document.getElementById('startExploitBtn').addEventListener('click', function () {
        window.location.href = 'exploit.html';
    });
});
