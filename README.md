# RoadSoS – Emergency Services Locator

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active-brightgreen" alt="Status">
  <img src="https://img.shields.io/badge/License-MIT-blue" alt="License">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
</p>

RoadSoS is a lightweight, fast, and intuitive web application designed to locate the nearest emergency services—Hospitals, Police Stations, and Towing Services—with a single click. Built with a Google Maps-inspired interface, it prioritizes zero-friction user experience when it matters most.

---

## 🚀 Features

- **One-Click Emergency Search:** Instantly display the 5 nearest hospitals, police stations, or towing services.
- **Smart AI Chat Input:** Type natural language queries like *"I need an ambulance"* or *"Car broke down"*, and the app automatically triggers the correct emergency category search.
- **Haversine Distance Calculation:** Accurately calculates and sorts the nearest services based on the user's current geolocation.
- **Click-to-Call & Directions:** Direct `tel:` links for instant calling and integrated Google Maps directions for navigation.
- **Google Maps-Style UI:** Familiar sidebar layout with Material Icons, ensuring zero learning curve during stressful situations.
- **Responsive Design:** Desktop sidebar layout seamlessly converts into a mobile-friendly bottom sheet for on-the-go access.
- **Nominatim Geocoding:** Built-in address search to find and fly to any location.

---

## 📂 Project Structure

The project is organized into standard web development files for maintainability:

```text
├── index.html   # The core HTML structure and layout
├── style.css    # Styling, CSS variables, responsive rules, and Material Design elements
└── script.js    # Application logic, Leaflet map, Haversine formula, and AI chat matching
```

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (No heavy frameworks)
- **Mapping:** [Leaflet.js](https://leafletjs.com/) + [OpenStreetMap](https://www.openstreetmap.org/)
- **Icons:** [Google Material Icons](https://fonts.googleapis.com/icon?family=Material+Icons)
- **Fonts:** Google Fonts (DM Sans, Roboto)
- **Geocoding:** [Nominatim](https://nominatim.openstreetmap.org/) (Free, no API key required)
- **Data:** Pre-loaded JavaScript array (No external database required)

---

## ⚙️ Getting Started

Because RoadSoS uses the Browser Geolocation API, it is recommended to run the project over a local server. Browsers restrict geolocation on `file://` protocols.

### Option 1: Using VS Code Live Server (Recommended)
1. Clone the repository.
2. Open the folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and select **"Open with Live Server"**.

### Option 2: Using Python HTTP Server
1. Clone the repository and navigate to the folder in your terminal.
2. Run the following command:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and go to `http://localhost:8000`

### Option 3: Direct File Open (Limited)
You can simply double-click `index.html` to open it in your browser. However, **geolocation may not work** depending on your browser's security settings.

---

## ⚠️ Important Note on Offline Functionality

Currently, RoadSoS requires an active internet connection to:
1. Load OpenStreetMap map tiles.
2. Use the Nominatim address search feature.

**Offline Capability is marked as a Future Enhancement.** 
While the emergency contact data is embedded directly in the `script.js` file (meaning the app doesn't need a database to function), true offline support requires implementing a Service Worker to cache the application shell and map tiles for use without a network. This is on our development roadmap.

---

## 🗺️ How It Works

1. **Geolocation:** On load, the app requests the user's location via the Browser Geolocation API (Falls back to Chennai, India if denied).
2. **Data Filtering:** When a category is selected, the app filters the embedded `emergencyData` array.
3. **Distance Calculation:** The Haversine formula calculates the great-circle distance between the user and each service.
4. **Rendering:** The top 5 closest results are rendered in the sidebar, and custom Leaflet DivIcon markers are placed on the map.
5. **AI Matching:** The chat input uses Regex keyword matching to map user intent (e.g., "ambulance", "stolen", "flat tire") to the appropriate category.

---

## 🔮 Future Scope

- [ ] **Offline Support (PWA):** Implement Service Workers to cache map tiles and the app shell for true offline functionality.
- [ ] **Live Open Data APIs:** Integrate government APIs for real-time ER bed availability.
- [ ] **SMS/IVR Fallback:** Twilio integration to request help via SMS for feature phones.
- [ ] **Volunteer Network:** Crowd-sourced first responder locations.
- [ ] **Multi-Language Support:** Regional language UI and voice input.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
```