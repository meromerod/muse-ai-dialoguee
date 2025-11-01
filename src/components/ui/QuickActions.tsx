import { Syringe, Stethoscope, AlertCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Language } from "./LanguageSelector";

interface QuickActionsProps {
  language: Language;
  onActionClick: (prompt: string) => void;
}

const actions = {
  english: [
    { icon: Syringe, label: "Vaccination Schedule", prompt: "What vaccines should I get and when?" },
    { icon: Stethoscope, label: "Common Symptoms", prompt: "I have fever and headache. What should I do?" },
    { icon: AlertCircle, label: "Emergency Help", prompt: "What are the warning signs of a medical emergency?" },
    { icon: MapPin, label: "Find Health Center", prompt: "Where is the nearest health center or clinic?" },
  ],
  hindi: [
    { icon: Syringe, label: "टीकाकरण कार्यक्रम", prompt: "मुझे कौन से टीके और कब लगवाने चाहिए?" },
    { icon: Stethoscope, label: "सामान्य लक्षण", prompt: "मुझे बुखार और सिरदर्द है। मुझे क्या करना चाहिए?" },
    { icon: AlertCircle, label: "आपातकालीन सहायता", prompt: "चिकित्सा आपातकाल के चेतावनी संकेत क्या हैं?" },
    { icon: MapPin, label: "स्वास्थ्य केंद्र खोजें", prompt: "निकटतम स्वास्थ्य केंद्र या क्लिनिक कहाँ है?" },
  ],
  kannada: [
    { icon: Syringe, label: "ವ್ಯಾಕ್ಸಿನೇಷನ್ ವೇಳಾಪಟ್ಟಿ", prompt: "ನಾನು ಯಾವ ಲಸಿಕೆಗಳನ್ನು ಮತ್ತು ಯಾವಾಗ ಪಡೆಯಬೇಕು?" },
    { icon: Stethoscope, label: "ಸಾಮಾನ್ಯ ರೋಗಲಕ್ಷಣಗಳು", prompt: "ನನಗೆ ಜ್ವರ ಮತ್ತು ತಲೆನೋವು ಇದೆ. ನಾನು ಏನು ಮಾಡಬೇಕು?" },
    { icon: AlertCircle, label: "ತುರ್ತು ಸಹಾಯ", prompt: "ವೈದ್ಯಕೀಯ ತುರ್ತುಸ್ಥಿತಿಯ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು ಯಾವುವು?" },
    { icon: MapPin, label: "ಆರೋಗ್ಯ ಕೇಂದ್ರ ಹುಡುಕಿ", prompt: "ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಅಥವಾ ಕ್ಲಿನಿಕ್ ಎಲ್ಲಿದೆ?" },
  ],
};

export const QuickActions = ({ language, onActionClick }: QuickActionsProps) => {
  const langActions = actions[language];

  return (
    <div className="grid grid-cols-2 gap-3 mb-4">
      {langActions.map((action, index) => (
        <Button
          key={index}
          variant="outline"
          className="h-auto py-4 px-3 flex flex-col items-center gap-2 text-center hover:bg-primary/10 hover:border-primary"
          onClick={() => onActionClick(action.prompt)}
        >
          <action.icon className="h-8 w-8 text-primary" />
          <span className="text-sm font-semibold leading-tight">{action.label}</span>
        </Button>
      ))}
    </div>
  );
};
