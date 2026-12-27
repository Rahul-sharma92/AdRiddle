// Show the back to top button once the visitor has scrolled down
(function () {
    const button = document.querySelector('.back-to-top');
    const update = function () {
        button.classList.toggle('show', window.scrollY > 600);
    };

    window.addEventListener('scroll', update, { passive: true });
    update();

    button.addEventListener('click', function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0 });
    });
})();


// Close the phone menu after tapping a link to a section of the same page
document.querySelectorAll('a[href^="#"]:not([data-bs-toggle])').forEach(function (link) {
    link.addEventListener('click', function () {
        const menu = document.getElementById('navbarCollapse');
        if (menu && menu.classList.contains('show')) {
            bootstrap.Collapse.getInstance(menu).hide();
        }
    });
});


// Stop an enquiry from being sent twice by a double tap
document.querySelectorAll('form[data-netlify], form[name="form 1"], form[name="newsletter"]').forEach(function (form) {
    const button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function () {
        button.disabled = true;
    });

    // Coming back with the browser's Back button must leave the form usable
    window.addEventListener('pageshow', function () {
        button.disabled = false;
    });
});
