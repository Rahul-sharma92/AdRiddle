(function () {
    const form = document.querySelector('form[name="sales"]');

    // On the thank-you page: count a lead once, and only after a real form submission
    if (!form) {
        try {
            if (sessionStorage.getItem('salesLead')) {
                sessionStorage.removeItem('salesLead');
                gtag('event', 'generate_lead');
                fbq('track', 'Lead');
            }
        } catch (error) {
            // Storage is blocked, so the lead is still saved but not counted here
        }
        return;
    }

    // Save which ad, campaign and keyword brought the visitor along with their details
    const params = new URLSearchParams(window.location.search);
    form.querySelectorAll('input[data-from-link]').forEach(function (input) {
        input.value = (params.get(input.name) || '').slice(0, 300);
    });

    const button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function () {
        button.disabled = true;
        try {
            sessionStorage.setItem('salesLead', '1');
        } catch (error) {
            // Storage is blocked; the form still sends
        }
    });

    // Coming back with the browser's Back button must leave the form usable
    window.addEventListener('pageshow', function () {
        button.disabled = false;
    });

    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
        link.addEventListener('click', function () {
            gtag('event', 'phone_click');
            fbq('track', 'Contact');
        });
    });

    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (link) {
        link.addEventListener('click', function () {
            gtag('event', 'whatsapp_click');
            fbq('track', 'Contact');
        });
    });
})();
