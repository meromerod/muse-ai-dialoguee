import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import type { Language } from "./LanguageSelector";

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  language: Language;
  disabled?: boolean;
}

export const VoiceInput = ({ onTranscript, language, disabled }: VoiceInputProps) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const [isSupported, setIsSupported] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      setIsSupported(true);
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      // Language codes for speech recognition
      const langCodes = {
        english: "en-IN",
        hindi: "hi-IN",
        kannada: "kn-IN",
      };
      
      recognitionInstance.lang = langCodes[language];
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.maxAlternatives = 1;

      recognitionInstance.onstart = () => {
        console.log("Voice recognition started");
        setIsListening(true);
      };

      recognitionInstance.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        console.log("Transcript:", transcript);
        onTranscript(transcript);
        setIsListening(false);
      };

      recognitionInstance.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        
        let errorMessage = "Could not recognize speech. Please try again.";
        if (language === "hindi") {
          errorMessage = "वाक् पहचान नहीं हो सकी। कृपया पुनः प्रयास करें।";
        } else if (language === "kannada") {
          errorMessage = "ಮಾತನ್ನು ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.";
        }

        // Only show error toast for actual errors, not user cancellation
        if (event.error !== "aborted" && event.error !== "no-speech") {
          toast({
            title: language === "english" ? "Voice input error" : language === "hindi" ? "वॉइस इनपुट त्रुटि" : "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ದೋಷ",
            description: errorMessage,
            variant: "destructive",
          });
        }
        setIsListening(false);
      };

      recognitionInstance.onend = () => {
        console.log("Voice recognition ended");
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    } else {
      setIsSupported(false);
    }
  }, [language, onTranscript, toast]);

  const toggleListening = () => {
    if (!recognition || !isSupported) {
      toast({
        title: language === "english" ? "Voice input not supported" : language === "hindi" ? "वॉइस इनपुट समर्थित नहीं" : "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಲ್ಲ",
        description: language === "english"
          ? "Your browser doesn't support voice input. Please use Chrome or Edge."
          : language === "hindi"
          ? "आपका ब्राउज़र वॉइस इनपुट का समर्थन नहीं करता। कृपया क्रोम या एज का उपयोग करें।"
          : "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು Chrome ಅಥವಾ Edge ಬಳಸಿ.",
        variant: "destructive",
      });
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      try {
        recognition.start();
        toast({
          title: language === "english" ? "Listening..." : language === "hindi" ? "सुन रहे हैं..." : "ಕೇಳುತ್ತಿದೆ...",
          description: language === "english" 
            ? "Speak now in " + language.charAt(0).toUpperCase() + language.slice(1)
            : language === "hindi"
            ? "अब हिंदी में बोलें"
            : "ಈಗ ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ",
        });
      } catch (error) {
        console.error("Error starting recognition:", error);
        setIsListening(false);
      }
    }
  };

  if (!isSupported) {
    return null; // Hide button if not supported
  }

  return (
    <Button
      type="button"
      size="lg"
      variant={isListening ? "destructive" : "secondary"}
      onClick={toggleListening}
      disabled={disabled}
      className="min-h-[56px] min-w-[56px] rounded-full p-0"
      title={isListening 
        ? (language === "english" ? "Stop listening" : language === "hindi" ? "सुनना बंद करें" : "ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ")
        : (language === "english" ? "Start voice input" : language === "hindi" ? "वॉइस इनपुट शुरू करें" : "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಪ್ರಾರಂಭಿಸಿ")}
    >
      {isListening ? <MicOff className="h-6 w-6 animate-pulse" /> : <Mic className="h-6 w-6" />}
    </Button>
  );
};

