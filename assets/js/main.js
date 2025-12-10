

/*----------------------------------------------

[ALL CONTENTS]

1. Preloader
2. Responsive Menu
3. Navigation
7. AOS
8. Wow JS

/*----------------------------------------------
1. Preloader
----------------------------------------------*/
(function ($) {
	'use strict';

	$(window).on('load', function() {
		$('.preloader-wapper').addClass('loaded');

		if ($('.preloader-wapper').hasClass('loaded')) {
			$('.preloader-main').delay(1200).queue(function () {
				$(this).remove();
			});
		}
	})

}(jQuery));

/*----------------------------------------------
2. Responsive Menu
----------------------------------------------*/
(function ($) {

	'use strict';

	// Clone the navbar for the responsive menu
	function navResponsive() {
		let navbar = $('.navbar .items');
		let menu = $('#menu .items');

		menu.html('');
		navbar.clone().appendTo(menu);

		$('.menu .icon-arrow-right').removeClass('icon-arrow-right').addClass('icon-arrow-down');
	}

	navResponsive();

	// Re-trigger cloning on window resize
	$(window).on('resize', function () {
		navResponsive();
	});

	// Add a class for dropdowns based on the number of child items
	$('.menu .dropdown-menu').each(function () {
		var children = $(this).children('.dropdown').length;
		$(this).addClass('children-' + children);
	});

	// Add 'prevent' class to nav items with dropdowns
	$('.menu .nav-item.dropdown').each(function () {
		var children = $(this).children('.nav-link');
		children.addClass('prevent');
	});

	// Toggle dropdown menu and rotate icon-arrow-down
	$(document).on('click', '#menu .nav-item .nav-link', function (event) {
		if ($(this).hasClass('prevent')) {
			event.preventDefault();
		}

		var nav_link = $(this);
		var parentNav = nav_link.closest('.nav-item'); // Get the parent nav-item
		var currentDropdown = nav_link.next('.dropdown-menu'); // Get the current dropdown
		var arrowIcon = nav_link.find('.icon-arrow-down'); // Get the arrow icon

		// Close sibling dropdowns and reset their arrow icons
		parentNav.siblings().find('.dropdown-menu.show').slideUp(300).removeClass('show');
		parentNav.siblings().find('.icon-arrow-down').removeClass('rotate-arrow'); // Reset arrow rotation

		// Toggle the current dropdown and rotate the arrow icon
		currentDropdown.slideToggle(300).toggleClass('show');
		arrowIcon.toggleClass('rotate-arrow'); // Add rotation class to arrow icon

		if (nav_link.hasClass('smooth-anchor')) {
			$('#menu').modal('hide');
		}
	});

}(jQuery));

/*----------------------------------------------
3. Navigation
----------------------------------------------*/
(function ($) {

	'use strict';

	var position = $(window).scrollTop();
	var navbar = $('.navbar');
	var toTop = $('#scroll-to-top');

	// Hide navbar initially if scroll position > 0
	$(document).ready(function () {
		if (position > 0) {
			navbar.hide();
		}
	});

	toTop.hide();

// Sticky and fade behavior when scrolling
$(window).scroll(function () {
    let scroll = $(window).scrollTop();
    let navbar = $('.navbar');
    
    // Set a threshold for when sticky should activate
    const stickyThreshold = 100; // Adjust this value as needed
    
    if (!navbar.hasClass('relative')) {
        // Always apply sticky behavior based on scroll position
        if (scroll > stickyThreshold) {
            // When scrolled past threshold, make navbar sticky
            navbar.addClass('navbar-sticky');
            navbar.css({
                'position': 'fixed',
                'top': '0',
                'width': '100%',
                'z-index': '1000',
                'background-color': 'white', // Or your preferred background
                'box-shadow': '0 2px 10px rgba(0,0,0,0.1)' // Optional shadow
            });
            
            // Fade out on desktop, sticky on mobile
            if (window.screen.width >= 767) {
                navbar.fadeIn('fast'); // Changed from fadeOut to fadeIn for sticky
            }
        } else {
            // When at top, remove sticky behavior
            navbar.removeClass('navbar-sticky');
            navbar.css({
                'position': 'relative',
                'box-shadow': 'none'
            });
            navbar.slideDown('fast');
        }
        
        // Back to top button logic (kept from original)
        if (scroll > 1023) {
            if (window.screen.width >= 767) {
                toTop.fadeIn('fast');
            }
        } else {
            toTop.fadeOut('fast');
        }
        
        position = scroll;
    }
});

	// Smooth scrolling for internal links
	$('.nav-link').each(function () {
		let href = $(this).attr('href');
		if (href.length > 1 && href.indexOf('#') != -1) {
			$(this).addClass('smooth-anchor');
		}
	});

	// Smooth scroll on click
	$(document).on('click', '.smooth-anchor', function (event) {
		event.preventDefault();
		$('html, body').animate({
			scrollTop: $($.attr(this, 'href')).offset().top
		}, 500);
	});

	// Prevent default action for empty anchor links
	$(document).on('click', 'a[href="#"]', function (event) {
		event.preventDefault();
	});

	// Dropdown hover effect for desktop
	$('.dropdown-menu').each(function () {
		let dropdown = $(this);
		dropdown.hover(function () {
			dropdown.parent().find('.nav-link').first().addClass('active');
		}, function () {
			dropdown.parent().find('.nav-link').first().removeClass('active');
		});
	});

}(jQuery));


/*----------------------------------------------
7. AOS
----------------------------------------------*/
(function ($) {

	'use strict';

	AOS.init();

}(jQuery));

/*----------------------------------------------
8. Wow JS
----------------------------------------------*/
(function ($) {

	'use strict';

	new WOW().init();

}(jQuery));
