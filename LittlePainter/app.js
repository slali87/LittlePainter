window.addEventListener('load', function() {
	let canvas, ctx, isDrawing = false, drawingEnabled = false, lastX = 0, lastY = 0;

	document.addEventListener('keydown', function(e) {
		switch(e.key) {
			case 'GoBack':
				webOS.platformBack();
				break;
			case '1':
				if(ctx)
					ctx.clearRect(0, 0, canvas.width, canvas.height);
				drawingEnabled = false;
				isDrawing = false;
				break;
		}
	});

	document.addEventListener('pointerdown', function(e) {
		drawingEnabled = !drawingEnabled;
		isDrawing = false;
	});

	setTimeout(function() {
		document.getElementById('splash').style.display = 'none';
		document.getElementById('main').style.display = 'table';
		
		canvas = document.getElementById('canvas');
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
		ctx = canvas.getContext('2d');
		ctx.strokeStyle = '#ff0000ff';
		ctx.lineWidth = 3;
		ctx.lineCap = 'round';
	}, 2000);

	document.addEventListener('pointermove', function(e) {
		if (!canvas || !drawingEnabled) return;
		
		if (!isDrawing) {
			isDrawing = true;
			lastX = e.clientX;
			lastY = e.clientY;
			return;
		}
		
		ctx.beginPath();
		ctx.moveTo(lastX, lastY);
		ctx.lineTo(e.clientX, e.clientY);
		ctx.stroke();
		
		lastX = e.clientX;
		lastY = e.clientY;
	});
});