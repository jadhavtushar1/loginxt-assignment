const WS_URL = 'wss://case-study-26cf.onrender.com';

export function createFleetWebSocket(onMessage) {
	const socket = new WebSocket(WS_URL);



		socket.addEventListener('message', (event) => {
		try {
			const data = JSON.parse(event.data);
				console.log('[WS] message', data);
			onMessage?.(data);
		} catch (error) {
			console.error('WebSocket message parse error', error);
		}
	});



	return socket;
}


