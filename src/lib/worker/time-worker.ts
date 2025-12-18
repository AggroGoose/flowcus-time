let myTimer: ReturnType<typeof setInterval>;

self.onmessage = function (e) {
	const { action, current } = e.data;
	if (action === 'stop') {
		clearInterval(myTimer);
		postMessage(0);
		return;
	}

	if (action === 'start') {
		clearInterval(myTimer);
		let i = current;
		const start = performance.now() - current;

		myTimer = setInterval(function () {
			i = performance.now() - start;
			postMessage(Math.floor(i / 1000));
		}, 1000);
	}
};

export {};
