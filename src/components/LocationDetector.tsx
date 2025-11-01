import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Language } from "./LanguageSelector";

interface LocationDetectorProps {
  onLocationDetected: (location: { lat: number; lng: number }) => void;
  language: Language;
}

export const LocationDetector = ({ onLocationDetected, language }: LocationDetectorProps) => {
  const { toast } = useToast();

  const detectLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          onLocationDetected({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          toast({
            title: language === "english" ? "Location detected" : language === "hindi" ? "स्थान मिला" : "ಸ್ಥಳ ಪತ್ತೆಯಾಗಿದೆ",
            description: language === "english" 
              ? "Finding nearby health centers..." 
              : language === "hindi" 
              ? "नज़दीकी स्वास्थ्य केंद्र खोजे जा रहे हैं..."
              : "ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
          });
        },
        (error) => {
          toast({
            title: language === "english" ? "Location error" : language === "hindi" ? "स्थान त्रुटि" : "ಸ್ಥಳ ದೋಷ",
            description: language === "english"
              ? "Please enable location access in your browser settings."
              : language === "hindi"
              ? "कृपया अपने ब्राउज़र सेटिंग्स में स्थान पहुंच सक्षम करें।"
              : "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಸ್ಥಳ ಪ್ರವೇಶವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.",
            variant: "destructive",
          });
        }
      );
    } else {
      toast({
        title: language === "english" ? "Not supported" : language === "hindi" ? "समर्थित नहीं" : "ಬೆಂಬಲಿತವಲ್ಲ",
        description: language === "english"
          ? "Your browser doesn't support location detection."
          : language === "hindi"
          ? "आपका ब्राउज़र स्थान पहचान का समर्थन नहीं करता।"
          : "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸ್ಥಳ ಪತ್ತೆಯನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ.",
        variant: "destructive",
      });
    }
  };

  return (
    <Button
      onClick={detectLocation}
      variant="outline"
      size="lg"
      className="w-full min-h-[56px] gap-2 hover:bg-primary/10 hover:border-primary border-2"
    >
      <MapPin className="h-5 w-5" />
      {language === "english"
        ? "Detect My Location & Find Health Centers"
        : language === "hindi"
        ? "मेरा स्थान खोजें और स्वास्थ्य केंद्र खोजें"
        : "ನನ್ನ ಸ್ಥಳ ಪತ್ತೆ ಮಾಡಿ ಮತ್ತು ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಿ"}
    </Button>
  );
};
