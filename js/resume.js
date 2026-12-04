(function ($) {
  "use strict"; // Start of use strict

  // Smooth scrolling using jQuery easing
  $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function () {
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
      if (target.length) {
        $('html, body').animate({
          scrollTop: (target.offset().top)
        }, 1000, "easeInOutExpo");
        return false;
      }
    }
  });

  // Closes responsive menu when a scroll trigger link is clicked
  $('.js-scroll-trigger').click(function () {
    $('.navbar-collapse').collapse('hide');
  });

  // Activate scrollspy to add active class to navbar items on scroll
  $('body').scrollspy({
    target: '#sideNav'
  });

  $('ul.term-list').each(function () {
    if ($(this).find('li').length > 5) {
      $('li', this).eq(4).nextAll().hide().addClass('toggleable');
      $(this).append('<li class="cursorShown" role="button" tabindex="0">See more news</li>');
    }
    $(this).on('click', '.cursorShown', toggleShow);
  });


  function toggleShow() {
    var opened = $(this).hasClass('less');
    $(this).text(opened ? 'See more news' : 'Show less').toggleClass('less', !opened);
    $(this).siblings('li.toggleable').slideToggle();
  }

})(jQuery); // End of use strict
