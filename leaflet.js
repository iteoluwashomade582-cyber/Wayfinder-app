const map = new LeafletMap('map').setView([51.505, -0.09], 13);

new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

const busIcon = L.Icon({
	iconUrl: "images/coffeebeanworks-travel-bus.png",
	iconSize: [25, 25],
	iconAnchor: [0, 0],
	popupAnchor: [0, 0]
})
