window.addEventListener('load', function() {
	document.addEventListener('keydown', function(e) {
		if (e.keyCode === 461) { // webOS back button
			webOS.platformBack();
		}
	});
});