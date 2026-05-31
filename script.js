// ============================================
// Emergency Services Data (Chennai)
// ============================================
const emergencyData = [
    // Hospitals
    { name: "Apollo Hospital", lat: 13.0674, lng: 80.2376, phone: "+91-44-2829-0202", address: "21 Greams Lane, Thousand Lights, Chennai", category: "hospital" },
    { name: "Fortis Malar Hospital", lat: 13.0115, lng: 80.2365, phone: "+91-44-4289-2222", address: "52, 1st Main Road, Gandhinagar, Adyar, Chennai", category: "hospital" },
    { name: "Sri Ramachandra Hospital", lat: 13.0589, lng: 80.1488, phone: "+91-44-2476-8060", address: "No.1, Ramachandra Nagar, Porur, Chennai", category: "hospital" },
    { name: "MIOT International", lat: 13.0827, lng: 80.1447, phone: "+91-44-2249-2288", address: "4/112, Mount Poonamallee Road, Manapakkam, Chennai", category: "hospital" },
    { name: "Government General Hospital", lat: 13.0889, lng: 80.2739, phone: "+91-44-2536-0235", address: "EVR Salai, Park Town, Chennai", category: "hospital" },
    { name: "SIMS Hospital", lat: 13.0521, lng: 80.2069, phone: "+91-44-4285-4285", address: "1, 100 Feet Road, Vadapalani, Chennai", category: "hospital" },

    // Police Stations
    { name: "Anna Nagar Police Station", lat: 13.0889, lng: 80.2095, phone: "+91-44-2621-3100", address: "2nd Avenue, Anna Nagar, Chennai", category: "police" },
    { name: "T Nagar Police Station", lat: 13.0418, lng: 80.2342, phone: "+91-44-2434-1022", address: "Sir Thyagaraya Nagar, Chennai", category: "police" },
    { name: "Adyar Police Station", lat: 13.0067, lng: 80.2564, phone: "+91-44-2441-3905", address: "3rd Cross Street, Gandhi Nagar, Adyar, Chennai", category: "police" },
    { name: "Kilpauk Police Station", lat: 13.0789, lng: 80.2444, phone: "+91-44-2642-1855", address: "Poonamallee High Road, Kilpauk, Chennai", category: "police" },
    { name: "Mylapore Police Station", lat: 13.0329, lng: 80.2679, phone: "+91-44-2464-1300", address: "Kutchery Road, Mylapore, Chennai", category: "police" },
    { name: "Nungambakkam Police Station", lat: 13.0589, lng: 80.2453, phone: "+91-44-2827-4100", address: "Nungambakkam High Road, Chennai", category: "police" },

    // Towing Services
    { name: "Chennai Roadside Assistance", lat: 13.0674, lng: 80.2200, phone: "+91-98400-12345", address: "Anna Salai, Guindy, Chennai", category: "towing" },
    { name: "Quick Tow Chennai", lat: 13.0500, lng: 80.2100, phone: "+91-97900-67890", address: "Mount Road, Saidapet, Chennai", category: "towing" },
    { name: "Fast Track Towing", lat: 13.0800, lng: 80.2700, phone: "+91-98760-54321", address: "Poonamallee High Road, Aminjikarai, Chennai", category: "towing" },
    { name: "Metro Towing Service", lat: 13.0400, lng: 80.2300, phone: "+91-94450-11223", address: "GST Road, Chromepet, Chennai", category: "towing" },
    { name: "24/7 Road Help", lat: 13.0600, lng: 80.2500, phone: "+91-97890-44556", address: "Inner Ring Road, Kodungaiyur, Chennai", category: "towing" },
    { name: "South Chennai Towing", lat: 13.0100, lng: 80.2400, phone: "+91-98840-77889", address: "Rajiv Gandhi Salai, Sholinganallur, Chennai", category: "towing" }
];

// ============================================
// Application State
// ============================================
let map, userMarker, userLat, userLng;
let currentCategory = null;
let serviceMarkers = [];
let searchMarker = null;
let searchTimeout = null;

// ============================================
// DOM References
// ============================================
const loadingOverlay = document.getElementById('loading-overlay');
const sidebar = document.getElementById('sidebar');
const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');
const searchDropdown = document.getElementById('search-dropdown');
const resultsContent = document.getElementById('results-content');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const menuToggle = document.getElementById('menu-toggle');
const locateBtn = document.getElementById('locate-btn');
const emergencyBtns = document.querySelectorAll('.emergency-btn');

// ============================================
// Map Initialization
// ============================================
function initMap() {
    map = L.map('map', {
        zoomControl: false,
        center: [13.0827, 80.2707],
        zoom: 12
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);

    L.control.zoom({ position: 'topright' }).addTo(map);
}

// ============================================
// Geolocation
// ============================================
function getUserLocation() {
    if (!navigator.geolocation) {
        setLocationFallback();
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLat = position.coords.latitude;
            userLng = position.coords.longitude;
            onLocationReady();
        },
        () => {
            setLocationFallback();
        },
        { timeout: 8000, enableHighAccuracy: true }
    );
}

function setLocationFallback() {
    userLat = 13.0827;
    userLng = 80.2707;
    onLocationReady();
}

function onLocationReady() {
    map.setView([userLat, userLng], 13);
    addUserMarker(userLat, userLng);
    hideLoading();
}

function addUserMarker(lat, lng) {
    if (userMarker) map.removeLayer(userMarker);

    const icon = L.divIcon({
        className: 'user-location-wrapper',
        html: '<div class="user-loc-pulse"></div><div class="user-loc-dot"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
    });

    userMarker = L.marker([lat, lng], { icon: icon, zIndexOffset: 1000 }).addTo(map);
}

function hideLoading() {
    loadingOverlay.classList.add('hidden');
    setTimeout(() => { loadingOverlay.style.display = 'none'; }, 400);
}

// ============================================
// Haversine Distance
// ============================================
function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// ============================================
// Search (Nominatim)
// ============================================
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

const debouncedSearch = debounce(performSearch, 500);

async function performSearch(query) {
    if (!query || query.length < 3) {
        hideSearchDropdown();
        return;
    }

    try {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`
        );
        const data = await response.json();
        showSearchDropdown(data);
    } catch (err) {
        showSearchDropdown([]);
    }
}

function showSearchDropdown(results) {
    searchDropdown.innerHTML = '';

    if (results.length === 0) {
        searchDropdown.innerHTML = '<div class="search-dropdown-empty">No results found</div>';
    } else {
        results.forEach((result) => {
            const item = document.createElement('div');
            item.className = 'search-dropdown-item';
            item.setAttribute('role', 'option');
            item.innerHTML = `<span class="material-icons">location_on</span><span>${result.display_name}</span>`;
            item.addEventListener('click', () => selectSearchResult(result));
            searchDropdown.appendChild(item);
        });
    }
    searchDropdown.classList.add('visible');
}

function hideSearchDropdown() {
    searchDropdown.classList.remove('visible');
}

function selectSearchResult(result) {
    const lat = parseFloat(result.lat);
    const lng = parseFloat(result.lon);
    map.flyTo([lat, lng], 15, { duration: 1.2 });
    addSearchMarker(lat, lng);
    const shortName = result.display_name.split(',')[0];
    searchInput.value = shortName;
    searchClear.classList.add('visible');
    hideSearchDropdown();
}

function addSearchMarker(lat, lng) {
    if (searchMarker) map.removeLayer(searchMarker);
    const icon = L.divIcon({
        className: 'search-marker-wrapper',
        html: '<div class="search-marker-dot"></div>',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });
    searchMarker = L.marker([lat, lng], { icon: icon }).addTo(map);
}

// ============================================
// Emergency Button Handlers
// ============================================
function handleCategorySelect(category) {
    if (currentCategory === category) {
        currentCategory = null;
        clearServiceMarkers();
        clearResults();
        updateButtonStates();
        return;
    }

    currentCategory = category;
    updateButtonStates();
    const results = getNearestServices(category, 5);
    renderResults(results, category);
    clearServiceMarkers();
    addServiceMarkers(results, category);
    fitBoundsToResults(results);
}

function updateButtonStates() {
    emergencyBtns.forEach(btn => {
        const cat = btn.getAttribute('data-category');
        if (cat === currentCategory) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function getNearestServices(category, count) {
    const filtered = emergencyData.filter(d => d.category === category);
    const withDistance = filtered.map(d => ({
        ...d,
        distance: haversineDistance(userLat, userLng, d.lat, d.lng)
    }));
    withDistance.sort((a, b) => a.distance - b.distance);
    return withDistance.slice(0, count);
}

// ============================================
// Results Rendering
// ============================================
let currentAiMessage = null;

function renderResults(results, category) {
    const categoryNames = { hospital: 'Hospitals', police: 'Police Stations', towing: 'Towing Services' };
    const categoryIcons = { hospital: 'local_hospital', police: 'local_police', towing: 'build' };

    let html = '';

    if (currentAiMessage) {
        html += `<div id="ai-response" class="ai-response visible">
                    <span class="material-icons">smart_toy</span>
                    <span>${currentAiMessage}</span>
                 </div>`;
    }

    if (results.length === 0) {
        html += `<div class="empty-state">
                    <span class="material-icons">search_off</span>
                    <p>No ${categoryNames[category].toLowerCase()} found nearby</p>
                 </div>`;
    } else {
        results.forEach((r, i) => {
            const distStr = r.distance < 1 ? `${Math.round(r.distance * 1000)} m` : `${r.distance.toFixed(1)} km`;
            const directionsUrl = `https://www.google.com/maps/dir/${userLat},${userLng}/${r.lat},${r.lng}`;
            html += `
                <div class="result-card" data-index="${i}" data-lat="${r.lat}" data-lng="${r.lng}">
                    <div class="result-card-header">
                        <div class="result-card-name ${r.category}">
                            <span class="material-icons">${categoryIcons[r.category]}</span>
                            ${r.name}
                        </div>
                        <span class="result-card-distance">${distStr}</span>
                    </div>
                    <div class="result-card-address">${r.address}</div>
                    <div class="result-card-actions">
                        <a href="tel:${r.phone}" class="result-card-phone" onclick="event.stopPropagation();">
                            <span class="material-icons">call</span>
                            ${r.phone}
                        </a>
                        <button class="result-card-directions" onclick="event.stopPropagation(); window.open('${directionsUrl}', '_blank');">
                            <span class="material-icons">directions</span>
                            Directions
                        </button>
                    </div>
                </div>`;
        });
    }

    resultsContent.innerHTML = html;

    // Attach card click handlers
    document.querySelectorAll('.result-card').forEach(card => {
        card.addEventListener('click', () => {
            const lat = parseFloat(card.getAttribute('data-lat'));
            const lng = parseFloat(card.getAttribute('data-lng'));
            map.flyTo([lat, lng], 16, { duration: 0.8 });
            const marker = serviceMarkers.find(m =>
                m.getLatLng().lat === lat && m.getLatLng().lng === lng
            );
            if (marker) setTimeout(() => marker.openPopup(), 400);
        });
    });
}

function clearResults() {
    resultsContent.innerHTML = `
        <div class="empty-state" id="empty-state">
            <span class="material-icons">crisis_alert</span>
            <p>Select an emergency service above to find the nearest locations</p>
        </div>`;
    currentAiMessage = null;
}

// ============================================
// Map Markers
// ============================================
function createServiceIcon(category) {
    const colors = { hospital: '#D93025', police: '#1A73E8', towing: '#1E8E3E' };
    const icons = { hospital: 'local_hospital', police: 'local_police', towing: 'build' };
    const color = colors[category];
    return L.divIcon({
        className: 'custom-marker-wrapper',
        html: `<div class="map-marker">
                   <div class="marker-circle" style="background:${color};">
                       <span class="material-icons">${icons[category]}</span>
                   </div>
                   <div class="marker-tip" style="border-top-color:${color};"></div>
               </div>`,
        iconSize: [34, 45],
        iconAnchor: [17, 45],
        popupAnchor: [0, -45]
    });
}

function addServiceMarkers(results, category) {
    const icon = createServiceIcon(category);
    results.forEach(r => {
        const directionsUrl = `https://www.google.com/maps/dir/${userLat},${userLng}/${r.lat},${r.lng}`;
        const popupHtml = `
            <div class="popup-content">
                <div class="popup-header">
                    <span class="material-icons" style="color:${category === 'hospital' ? 'var(--red)' : category === 'police' ? 'var(--blue)' : 'var(--green)'}">
                        ${category === 'hospital' ? 'local_hospital' : category === 'police' ? 'local_police' : 'build'}
                    </span>
                    <strong>${r.name}</strong>
                </div>
                <p class="popup-address">${r.address}</p>
                <div class="popup-actions">
                    <a href="tel:${r.phone}" class="popup-action-btn popup-call">
                        <span class="material-icons">call</span>Call
                    </a>
                    <a href="${directionsUrl}" target="_blank" class="popup-action-btn popup-directions">
                        <span class="material-icons">directions</span>Directions
                    </a>
                </div>
            </div>`;
        const marker = L.marker([r.lat, r.lng], { icon: icon })
            .bindPopup(popupHtml, { maxWidth: 260, closeButton: true })
            .addTo(map);
        serviceMarkers.push(marker);
    });
}

function clearServiceMarkers() {
    serviceMarkers.forEach(m => map.removeLayer(m));
    serviceMarkers = [];
}

function fitBoundsToResults(results) {
    if (results.length === 0) return;
    const points = results.map(r => L.latLng(r.lat, r.lng));
    points.push(L.latLng(userLat, userLng));
    const bounds = L.latLngBounds(points);
    map.fitBounds(bounds, { padding: [60, 60], maxZoom: 15, duration: 0.8 });
}

// ============================================
// Chat / AI Handler
// ============================================
function handleChatInput() {
    const query = chatInput.value.trim().toLowerCase();
    if (!query) return;

    let category = null;
    let message = '';

    if (/ambulance|hospital|medical|doctor|health|emergency room|er\b|blood|injury|hurt|chest pain|breath/.test(query)) {
        category = 'hospital';
        message = 'Showing nearest hospitals near you';
    } else if (/police|theft|crime|safety|danger|assault|robbery|violence|stolen|attack/.test(query)) {
        category = 'police';
        message = 'Showing nearest police stations near you';
    } else if (/tow|puncture|flat|breakdown|car.?stuck|repair|mechanic|accident|roadside|engine|tire|tyre|battery|jump.?start/.test(query)) {
        category = 'towing';
        message = 'Showing nearest towing services near you';
    } else if (/help|sos|emergency|urgent|rescue/.test(query)) {
        category = 'hospital';
        message = 'Showing nearest emergency services';
    } else {
        message = 'I can help with hospitals, police, or towing. Try: "I need an ambulance" or "car broke down"';
        currentAiMessage = message;
        renderResults([], currentCategory);
        chatInput.value = '';
        return;
    }

    currentAiMessage = message;
    currentCategory = category;
    updateButtonStates();
    const results = getNearestServices(category, 5);
    renderResults(results, category);
    clearServiceMarkers();
    addServiceMarkers(results, category);
    fitBoundsToResults(results);
    chatInput.value = '';
}

// ============================================
// Locate Me
// ============================================
function recenterOnUser() {
    if (userLat && userLng) {
        map.flyTo([userLat, userLng], 14, { duration: 0.8 });
    }
}

// ============================================
// Mobile Toggle
// ============================================
function toggleSidebar() {
    sidebar.classList.toggle('open');
    const icon = menuToggle.querySelector('.material-icons');
    if (sidebar.classList.contains('open')) {
        icon.textContent = 'close';
    } else {
        icon.textContent = 'menu';
    }
}

// ============================================
// Event Listeners Setup
// ============================================
function setupEventListeners() {
    searchInput.addEventListener('input', () => {
        const val = searchInput.value.trim();
        searchClear.classList.toggle('visible', val.length > 0);
        debouncedSearch(val);
    });

    searchInput.addEventListener('focus', () => {
        if (searchInput.value.trim().length >= 3) {
            debouncedSearch(searchInput.value.trim());
        }
    });

    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchClear.classList.remove('visible');
        hideSearchDropdown();
        if (searchMarker) {
            map.removeLayer(searchMarker);
            searchMarker = null;
        }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            hideSearchDropdown();
        }
    });

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const firstItem = searchDropdown.querySelector('.search-dropdown-item');
            if (firstItem) {
                firstItem.click();
            } else {
                performSearch(searchInput.value.trim());
            }
        }
    });

    emergencyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            handleCategorySelect(btn.getAttribute('data-category'));
        });
    });

    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleChatInput();
        }
    });
    chatSend.addEventListener('click', handleChatInput);
    locateBtn.addEventListener('click', recenterOnUser);
    menuToggle.addEventListener('click', toggleSidebar);
    map.on('click', () => {
        if (window.innerWidth < 768 && sidebar.classList.contains('open')) {
            toggleSidebar();
        }
    });
}

// ============================================
// Initialize Application
// ============================================
function init() {
    initMap();
    setupEventListeners();
    getUserLocation();
}

document.addEventListener('DOMContentLoaded', init);