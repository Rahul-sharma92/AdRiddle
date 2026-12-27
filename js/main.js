(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').addClass('show');
        } else {
            $('.back-to-top').removeClass('show');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Project and Testimonial carousel
    $(".project-carousel, .testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        loop: true,
        center: true,
        dots: false,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
			0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });

    // Name the carousel arrows for screen readers
    $('.owl-prev').removeAttr('role').attr('aria-label', 'Previous');
    $('.owl-next').removeAttr('role').attr('aria-label', 'Next');

})(jQuery);


// FAQ: open the clicked answer, or close it if it is already open
function toggleFaq(button) {
    const answer = button.nextElementSibling;
    const wasOpen = answer.style.display === 'block';

    document.querySelectorAll('.faq-answer').forEach(function (item) {
        const itemButton = item.previousElementSibling;
        item.style.display = 'none';
        itemButton.lastElementChild.textContent = '+';
        itemButton.setAttribute('aria-expanded', 'false');
    });

    if (!wasOpen) {
        answer.style.display = 'block';
        button.lastElementChild.textContent = '–';
        button.setAttribute('aria-expanded', 'true');
    }
}

