const BASE_URL = 'https://case-study-26cf.onrender.com';

async function httpGet(path) {
	const response = await fetch(`${BASE_URL}${path}`);
	if (!response.ok) {
		throw new Error(`Request failed ${response.status}: ${response.statusText}`);
	}
	const json = await response.json();
	return json?.data ?? json;
}

function normalizeVehicle(v) {
	return {
		id: v.id,
		code: v.vehicleNumber,
		driver: v.driverName,
		contact: v.driverPhone,
		statusKey: v.status, // 'en_route' | 'idle' | 'delivered'
		statusLabel: (v.status || '').replace('_', ' ').toUpperCase(),
		destination: v.destination,
		location: v.currentLocation,
		speed: v.speed,
		lastUpdate: v.lastUpdated,
		eta: v.estimatedArrival,
		batteryLevel: v.batteryLevel,
		fuelLevel: v.fuelLevel,
	};
}

function normalizeVehicles(list) {
	return Array.isArray(list) ? list.map(normalizeVehicle) : [];
}

function normalizeStats(s) {
	return {
		total: s.total,
		idle: s.idle,
		moving: s.en_route,
		delivered: s.delivered,
		avgSpeed: s.average_speed,
	};
}

export const Api = {
	async getVehicles() {
		const data = await httpGet('/api/vehicles');
		return normalizeVehicles(data);
	},
	async getVehicleById(id) {
		const data = await httpGet(`/api/vehicles/${id}`);
		return normalizeVehicle(data);
	},
	async getVehiclesByStatus(statusKey) {
		const data = await httpGet(`/api/vehicles/status/${statusKey}`);
		return normalizeVehicles(data);
	},
	async getStatistics() {
		const data = await httpGet('/api/statistics');
		return normalizeStats(data);
	},
};

export default Api;


