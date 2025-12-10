document.addEventListener("DOMContentLoaded", function () {

    fetch("header.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("header-container").innerHTML = data;
        });

    fetch("footer.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("footer-container").innerHTML = data;
        });

    const initialsEl = document.querySelector('.avatar');
    const name = 'Ana Lívia Simões Soares';

    if (initialsEl) {
        const parts = name.trim().split(' ');
        const initials =
            (parts[0]?.[0] || '') +
            (parts[parts.length - 1]?.[0] || '');

        initialsEl.textContent = initials.toUpperCase();
    }
});
