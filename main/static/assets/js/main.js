/*
	Editorial by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$head = $('head'),
		$body = $('body');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1281px',  '1680px' ],
			large:    [ '981px',   '1280px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ '361px',   '480px'  ],
			xxsmall:  [ null,      '360px'  ],
			'xlarge-to-max':    '(min-width: 1681px)',
			'small-to-xlarge':  '(min-width: 481px) and (max-width: 1680px)'
		});

	// Stops animations/transitions until the page has ...

		// ... loaded.
			$window.on('load', function() {
				window.setTimeout(function() {
					$body.removeClass('is-preload');
				}, 100);
			});

		// ... stopped resizing.
			var resizeTimeout;

			$window.on('resize', function() {

				// Mark as resizing.
					$body.addClass('is-resizing');

				// Unmark after delay.
					clearTimeout(resizeTimeout);

					resizeTimeout = setTimeout(function() {
						$body.removeClass('is-resizing');
					}, 100);

			});

	// Fixes.

		// Object fit images.
			if (!browser.canUse('object-fit')
			||	browser.name == 'safari')
				$('.image.object').each(function() {

					var $this = $(this),
						$img = $this.children('img');

					// Hide original image.
						$img.css('opacity', '0');

					// Set background.
						$this
							.css('background-image', 'url("' + $img.attr('src') + '")')
							.css('background-size', $img.css('object-fit') ? $img.css('object-fit') : 'cover')
							.css('background-position', $img.css('object-position') ? $img.css('object-position') : 'center');

				});

	// Site navigation.
		var $header = $('#site-header'),
			$nav = $('#site-nav'),
			$navToggle = $header.find('.site-nav-toggle');

		var closeNav = function() {
			$header.removeClass('nav-open');
			$navToggle.attr('aria-expanded', 'false');
		};

		// Mobile menu button.
			$navToggle.on('click', function(event) {
				event.preventDefault();
				var isOpen = !$header.hasClass('nav-open');
				$header.toggleClass('nav-open', isOpen);
				$navToggle.attr('aria-expanded', isOpen ? 'true' : 'false');
			});

		// Submenu buttons (dropdowns on desktop, expanders on mobile).
			$nav.on('click', '.site-nav-sub-toggle', function(event) {
				event.preventDefault();
				event.stopPropagation();
				var $li = $(this).closest('li'),
					isOpen = !$li.hasClass('is-open');
				$li.siblings('.is-open').removeClass('is-open')
					.find('.site-nav-sub-toggle').attr('aria-expanded', 'false');
				$li.toggleClass('is-open', isOpen);
				$(this).attr('aria-expanded', isOpen ? 'true' : 'false');
			});

		// Close open menus on outside click or Escape.
			$(document).on('click', function(event) {
				if (!$(event.target).closest('#site-header').length) {
					$nav.find('li.is-open').removeClass('is-open')
						.find('.site-nav-sub-toggle').attr('aria-expanded', 'false');
					closeNav();
				}
			});

			$(document).on('keydown', function(event) {
				if (event.key === 'Escape') {
					$nav.find('li.is-open').removeClass('is-open')
						.find('.site-nav-sub-toggle').attr('aria-expanded', 'false');
					closeNav();
				}
			});

		// Reset the mobile menu when the window grows past the mobile breakpoint.
			breakpoints.on('>medium', closeNav);

})(jQuery);
