// OFFBITE case study — minimal, progressive-enhancement JS.
// Only job: give the signature motion an accessible play/pause control.
// The <video> element already has native autoplay/muted/loop/playsinline
// attributes in the HTML, so this works even if JS fails to load.

(function () {
	const video = document.getElementById('signature-video');
	const toggle = document.getElementById('video-toggle');
	if (!video || !toggle) return;

	const label = toggle.querySelector('.video-toggle__label');

	function syncLabel() {
		const playing = !video.paused && !video.ended;
		label.textContent = playing ? 'Pause' : 'Play';
		toggle.setAttribute('aria-pressed', String(playing));
	}

	toggle.addEventListener('click', () => {
		if (video.paused) {
			video.play();
		} else {
			video.pause();
		}
	});

	video.addEventListener('play', syncLabel);
	video.addEventListener('pause', syncLabel);

	// Respect reduced-motion preference: don't force autoplay on users
	// who asked for less motion.
	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReducedMotion) {
		video.pause();
		video.removeAttribute('autoplay');
	}

	syncLabel();
})();
