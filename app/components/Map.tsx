'use client';

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Custom icons for different types of markers with different colors for each city
const createCityIcon = (color: string) => new L.Icon({
  iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// צבעים זוהרים לערים
const cityColors: { [key: string]: string } = {
  // צפון
  "חיפה": "#4FD1C5", // טורקיז בהיר
  "נשר": "#68D391", // ירוק מנטה
  "טירת הכרמל": "#F6AD55", // כתום אפרסק
  "עכו": "#B794F4", // סגול לבנדר
  "כרמיאל": "#F687B3", // ורוד פוקסיה
  "צפת": "#63B3ED", // תכלת בהיר
  
  // מרכז
  "תל אביב": "#4299E1", // כחול שמיים
  "פתח תקווה": "#48BB78", // ירוק אביבי
  "הוד השרון": "#ED64A6", // ורוד עדין
  "כפר סבא": "#9F7AEA", // סגול בהיר
  "ראש העין": "#38B2AC", // טורקיז עמוק
};

const icons = {
  mountain: createCityIcon('red'),
  // צבעים שונים לכל עיר
  cities: {
    "חיפה": createCityIcon('blue'),
    "נשר": createCityIcon('green'),
    "טירת הכרמל": createCityIcon('orange'),
    "עכו": createCityIcon('violet'),
    "כרמיאל": createCityIcon('pink'),
    "צפת": createCityIcon('blue'),
    "תל אביב": createCityIcon('blue'),
    "פתח תקווה": createCityIcon('green'),
    "הוד השרון": createCityIcon('pink'),
    "כפר סבא": createCityIcon('violet'),
    "ראש העין": createCityIcon('cadetblue'),
  } as { [key: string]: L.Icon }
};

// מיקומי ערים מרכזיות בישראל
const cityCoordinates: { [key: string]: [number, number] } = {
  // צפון
  "חיפה": [32.7940, 34.9896],
  "נשר": [32.7662, 35.0488],
  "טירת הכרמל": [32.7602, 34.9718],
  "עכו": [32.9281, 35.0820],
  "כרמיאל": [32.9146, 35.2960],
  "צפת": [32.9646, 35.4960],
  
  // מרכז
  "תל אביב": [32.0853, 34.7818],
  "פתח תקווה": [32.0898, 34.8867],
  "הוד השרון": [32.1590, 34.8938],
  "כפר סבא": [32.1750, 34.9069],
  "ראש העין": [32.0956, 34.9517],
};

// מיקומי הרים עיקריים
const mountainCoordinates: { [key: string]: [number, number] } = {
  "הר הכרמל": [32.7390, 35.0300],
  "רכס הגליל": [32.9890, 35.3000],
  "הר מירון": [32.9940, 35.4380],
  "הרי השומרון": [32.2480, 35.2210],
  "הרי ירושלים": [31.7683, 35.2137],
};

interface ServiceArea {
  name: string;
  center: [number, number];
  cities: string[];
  mountains: string[];
  response: string;
  color: string;
}

interface MapProps {
  serviceAreas: ServiceArea[];
}

const Map: React.FC<MapProps> = ({ serviceAreas }) => {
  return (
    <MapContainer
      center={[32.4, 35]}
      zoom={8.5}
      style={{ height: "100%", width: "100%" }}
      className="z-10"
      scrollWheelZoom={true}
      zoomControl={false}
    >
      <ZoomControl position="topright" />
      {/* שינוי סגנון המפה לסגנון בבעוני ומודרני */}
      <TileLayer
        url="https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors'
      />
      {serviceAreas.map((area) => (
        area.cities.map((city, cityIndex) => {
          const coordinates = cityCoordinates[city];
          if (coordinates) {
            return (
              <React.Fragment key={`${city}-${cityIndex}`}>
                {/* עיגול זוהר לכל עיר */}
                <Circle
                  center={coordinates}
                  radius={8000}
                  pathOptions={{
                    fillColor: cityColors[city],
                    fillOpacity: 0.25,
                    color: cityColors[city],
                    weight: 2
                  }}
                />
                {/* עיגול פנימי קטן יותר */}
                <Circle
                  center={coordinates}
                  radius={4000}
                  pathOptions={{
                    fillColor: cityColors[city],
                    fillOpacity: 0.35,
                    color: cityColors[city],
                    weight: 1.5
                  }}
                />
                {/* עיגול פנימי הכי קטן - חדש */}
                <Circle
                  center={coordinates}
                  radius={1500}
                  pathOptions={{
                    fillColor: cityColors[city],
                    fillOpacity: 0.45,
                    color: cityColors[city],
                    weight: 1
                  }}
                />
                <Marker 
                  position={coordinates}
                  icon={icons.cities[city]}
                >
                  <Popup className="custom-popup">
                    <div className="text-right bg-white p-4 rounded-lg shadow-lg">
                      <h3 className="font-bold text-lg mb-2" style={{ color: cityColors[city] }}>{city}</h3>
                      <p className="text-sm text-gray-600">אזור: {area.name}</p>
                      <p className="text-sm" style={{ color: cityColors[city] }}>זמן הגעה: {area.response}</p>
                      <div className="mt-2">
                        <p className="font-medium">הרים קרובים:</p>
                        <p className="text-sm">{area.mountains.join(", ")}</p>
                      </div>
                      <div className="mt-2">
                        <p className="font-medium">שירותים זמינים:</p>
                        <ul className="text-sm list-disc list-inside">
                          <li>תיקון נזילות</li>
                          <li>פתיחת סתימות</li>
                          <li>התקנת מערכות אינסטלציה</li>
                          <li>שירותי חירום 24/7</li>
                        </ul>
                      </div>
                      <div className="mt-2 text-sm flex items-center" style={{ color: cityColors[city] }}>
                        <span className="animate-pulse mr-2">●</span>
                        זמין כעת לקריאות שירות
                      </div>
                    </div>
                  </Popup>
                </Marker>
              </React.Fragment>
            );
          }
          return null;
        })
      ))}
      {/* סמנים להרים */}
      {serviceAreas.map((area) => (
        area.mountains.map((mountain, mountainIndex) => {
          const coordinates = mountainCoordinates[mountain];
          if (coordinates) {
            return (
              <Marker 
                key={`${mountain}-${mountainIndex}`} 
                position={coordinates}
                icon={icons.mountain}
              >
                <Popup className="custom-popup">
                  <div className="text-right bg-white p-4 rounded-lg shadow-lg">
                    <h3 className="font-bold text-lg mb-2 text-red-600">{mountain}</h3>
                    <p className="text-sm text-gray-600">אזור: {area.name}</p>
                    <div className="mt-2">
                      <p className="font-medium">מידע על האזור:</p>
                      <ul className="text-sm list-disc list-inside">
                        <li>שירות מותאם לאזורים הרריים</li>
                        <li>ציוד מיוחד ללחצי מים גבוהים</li>
                        <li>צוות מיומן בעבודה בתנאי שטח</li>
                      </ul>
                    </div>
                    <div className="mt-2">
                      <p className="font-medium">ערים קרובות:</p>
                      <p className="text-sm">{area.cities.join(", ")}</p>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          }
          return null;
        })
      ))}
    </MapContainer>
  );
}

export default Map; 