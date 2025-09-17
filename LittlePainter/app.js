window.addEventListener('load', function() {
	document.addEventListener('keydown', function(e) {
		if (e.keyCode === 461) { // webOS back button
			webOS.platformBack();
		}
	});
	
	setTimeout(function() {
		document.getElementById('splash').style.display = 'none';
		document.getElementById('main').style.display = 'table';
	}, 2000);
});