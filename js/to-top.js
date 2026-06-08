// Кнопка "Вверх"
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('to-top');
    if (!btn) return;
    function toggleBtn() {
        if (window.scrollY > 200) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    }
    window.addEventListener('scroll', toggleBtn);
    toggleBtn();
});

