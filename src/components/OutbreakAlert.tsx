import { AlertTriangle, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import type { Language } from "./LanguageSelector";

interface OutbreakAlertProps {
  language: Language;
  onClose: () => void;
}

const alerts = {
  english: {
    title: "Health Alert: Dengue Cases Rising",
    description: "Dengue cases are increasing in your area. Use mosquito repellent, wear long sleeves, and remove standing water. Visit nearest health center if you have fever.",
  },
  hindi: {
    title: "स्वास्थ्य चेतावनी: डेंगू के मामले बढ़ रहे हैं",
    description: "आपके क्षेत्र में डेंगू के मामले बढ़ रहे हैं। मच्छर भगाने वाली क्रीम का उपयोग करें, फुल बाजू के कपड़े पहनें, और खड़े पानी को हटाएं। बुखार होने पर निकटतम स्वास्थ्य केंद्र जाएं।",
  },
  kannada: {
    title: "ಆರೋಗ್ಯ ಎಚ್ಚರಿಕೆ: ಡೆಂಗ್ಯೂ ಪ್ರಕರಣಗಳು ಹೆಚ್ಚುತ್ತಿವೆ",
    description: "ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಡೆಂಗ್ಯೂ ಪ್ರಕರಣಗಳು ಹೆಚ್ಚುತ್ತಿವೆ. ಸೊಳ್ಳೆ ನಿವಾರಕ ಬಳಸಿ, ಉದ್ದನೆಯ ತೋಳುಗಳ ಬಟ್ಟೆ ಧರಿಸಿ, ಮತ್ತು ನಿಂತ ನೀರನ್ನು ತೆಗೆದುಹಾಕಿ. ಜ್ವರ ಬಂದರೆ ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
  },
};

export const OutbreakAlert = ({ language, onClose }: OutbreakAlertProps) => {
  const alert = alerts[language];

  return (
    <Alert className="bg-destructive/10 border-destructive/50 relative animate-in slide-in-from-top-4 duration-500">
      <AlertTriangle className="h-5 w-5 text-destructive" />
      <AlertTitle className="text-lg font-bold">{alert.title}</AlertTitle>
      <AlertDescription className="text-base leading-relaxed mt-2">
        {alert.description}
      </AlertDescription>
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2"
        onClick={onClose}
      >
        <X className="h-4 w-4" />
      </Button>
    </Alert>
  );
};
