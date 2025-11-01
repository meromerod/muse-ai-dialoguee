import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { supabase } from "@/integrations/supabase/client";
import type { Language } from "./LanguageSelector";

interface LocationMapProps {
  language: Language;
  userLocation: { lat: number; lng: number } | null;
}

const healthCenters = [
  { name: "Primary Health Centre", coords: [77.5946, 12.9716], type: "PHC" },
  { name: "Community Health Centre", coords: [77.6034, 12.9822], type: "CHC" },
  { name: "District Hospital", coords: [77.5812, 12.9634], type: "Hospital" },
  { name: "Vaccination Center", coords: [77.6145, 12.9556], type: "Vaccine" },
];

export const LocationMap = ({ language, userLocation }: LocationMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const { data, error } = await supabase.functions.invoke("get-mapbox-token");
        if (error) throw error;
        setMapboxToken(data.token);
      } catch (error) {
        console.error("Error fetching Mapbox token:", error);
      }
    };
    fetchToken();
  }, []);

  useEffect(() => {
    if (!mapContainer.current || !mapboxToken || !userLocation) return;

    mapboxgl.accessToken = mapboxToken;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [userLocation.lng, userLocation.lat],
      zoom: 12,
    });

    // Add user location marker
    new mapboxgl.Marker({ color: "#0891b2" })
      .setLngLat([userLocation.lng, userLocation.lat])
      .setPopup(
        new mapboxgl.Popup().setHTML(
          `<strong>${language === "english" ? "Your Location" : language === "hindi" ? "आपका स्थान" : "ನಿಮ್ಮ ಸ್ಥಳ"}</strong>`
        )
      )
      .addTo(map.current);

    // Add health center markers
    healthCenters.forEach((center) => {
      const marker = new mapboxgl.Marker({ color: "#16a34a" })
        .setLngLat(center.coords as [number, number])
        .setPopup(
          new mapboxgl.Popup().setHTML(
            `<strong>${center.name}</strong><br>${center.type}`
          )
        )
        .addTo(map.current!);
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), "top-right");

    return () => {
      map.current?.remove();
    };
  }, [mapboxToken, userLocation, language]);

  if (!userLocation) {
    return (
      <div className="w-full h-[400px] rounded-2xl bg-muted flex items-center justify-center text-muted-foreground">
        {language === "english"
          ? "Waiting for location permission..."
          : language === "hindi"
          ? "स्थान अनुमति की प्रतीक्षा है..."
          : "ಸ್ಥಳ ಅನುಮತಿಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ..."}
      </div>
    );
  }

  return (
    <div className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-lg border border-border">
      <div ref={mapContainer} className="absolute inset-0" />
    </div>
  );
};
