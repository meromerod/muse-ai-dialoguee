import { useState, useRef, useEffect } from "react";
import { Send, Heart, Activity, Home, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { LanguageSelector, type Language } from "@/components/LanguageSelector";
import { ChatMessage } from "@/components/ChatMessage";
import { VoiceInput } from "@/components/VoiceInput";
import { OutbreakAlert } from "@/components/OutbreakAlert";
import { QuickActions } from "@/components/QuickActions";
import { LocationDetector } from "@/components/LocationDetector";
import { LocationMap } from "@/components/LocationMap";
import { streamChat } from "@/utils/chatStream";

type Message = { role: "user" | "assistant"; content: string };
type UserLocation = { lat: number; lng: number } | null;

const Index = () => {
  const [language, setLanguage] = useState<Language>("english");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [showMap, setShowMap] = useState(false);
  const [userLocation, setUserLocation] = useState<UserLocation>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const welcomeMessages = {
    english: "Welcome to Health Assistant! I'm here to help you with preventive healthcare, disease information, and vaccination schedules. How can I help you today?",
    hindi: "स्वास्थ्य सहायक में आपका स्वागत है! मैं यहां रोकथाम स्वास्थ्य देखभाल, रोग जानकारी और टीकाकरण कार्यक्रम में आपकी मदद करने के लिए हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
    kannada: "ಆರೋಗ್ಯ ಸಹಾಯಕಕ್ಕೆ ಸ್ವಾಗತ! ತಡೆಗಟ್ಟುವ ಆರೋಗ್ಯ ಸೇವೆ, ರೋಗ ಮಾಹಿತಿ ಮತ್ತು ವ್ಯಾಕ್ಸಿನೇಷನ್ ವೇಳಾಪಟ್ಟಿಗಳಲ್ಲಿ ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ನಾನು ಇಲ್ಲಿದ್ದೇನೆ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
  };

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ role: "assistant", content: welcomeMessages[language] }]);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    setMessages([{ role: "assistant", content: welcomeMessages[newLanguage] }]);
  };

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMsg: Message = { role: "user", content: messageText };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    let assistantContent = "";
    const updateAssistant = (chunk: string) => {
      assistantContent += chunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) =>
            i === prev.length - 1 ? { ...m, content: assistantContent } : m
          );
        }
        return [...prev, { role: "assistant", content: assistantContent }];
      });
    };

    try {
      await streamChat({
        messages: [...messages, userMsg],
        language,
        onDelta: updateAssistant,
        onDone: () => setIsLoading(false),
      });
    } catch (error) {
      console.error("Chat error:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to get response",
        variant: "destructive",
      });
      setIsLoading(false);
      setMessages((prev) => prev.slice(0, -1));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleLocationDetected = (location: UserLocation) => {
    setUserLocation(location);
    setShowMap(true);
  };

  const handleBackToHome = () => {
    setShowMap(false);
    setMessages([{ role: "assistant", content: welcomeMessages[language] }]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Health Assistant</h1>
                <p className="text-sm text-muted-foreground">AI-Powered Healthcare Guide</p>
              </div>
            </div>
            {showMap && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBackToHome}
                className="gap-2"
              >
                <Home className="h-4 w-4" />
                {language === "english" ? "Back to Chat" : language === "hindi" ? "चैट पर वापस जाएं" : "ಚಾಟ್‌ಗೆ ಹಿಂತಿರುಗಿ"}
              </Button>
            )}
            <LanguageSelector currentLanguage={language} onLanguageChange={handleLanguageChange} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {showMap ? (
          /* Map View */
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg border border-border/50 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Map className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">
                  {language === "english"
                    ? "Nearby Health Centers"
                    : language === "hindi"
                    ? "नज़दीकी स्वास्थ्य केंद्र"
                    : "ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು"}
                </h2>
              </div>
              <LocationMap language={language} userLocation={userLocation} />
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  {language === "english"
                    ? "🟢 Green markers show health centers. Click any marker for details."
                    : language === "hindi"
                    ? "🟢 हरे मार्कर स्वास्थ्य केंद्र दिखाते हैं। विवरण के लिए किसी भी मार्कर पर क्लिक करें।"
                    : "🟢 ಹಸಿರು ಮಾರ್ಕರ್‌ಗಳು ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ತೋರಿಸುತ್ತವೆ. ವಿವರಗಳಿಗಾಗಿ ಯಾವುದೇ ಮಾರ್ಕರ್ ಕ್ಲಿಕ್ ಮಾಡಿ."}
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Chat View */
          <>
            {/* Outbreak Alert */}
            {showAlert && (
              <div className="mb-6">
                <OutbreakAlert language={language} onClose={() => setShowAlert(false)} />
              </div>
            )}

            {/* Location Detector */}
            <div className="mb-6">
              <LocationDetector language={language} onLocationDetected={handleLocationDetected} />
            </div>

            {/* Quick Actions */}
            {messages.length <= 1 && (
              <div className="mb-6">
                <QuickActions language={language} onActionClick={sendMessage} />
              </div>
            )}

        {/* Chat Messages */}
        <div className="bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg border border-border/50 min-h-[500px] max-h-[600px] overflow-y-auto p-6 mb-6 space-y-4">
          {messages.map((msg, idx) => (
            <ChatMessage key={idx} role={msg.role} content={msg.content} />
          ))}
          {isLoading && (
            <div className="flex gap-2 items-center text-muted-foreground">
              <Activity className="h-5 w-5 animate-pulse" />
              <span className="text-sm">Thinking...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg border border-border/50 p-4">
          <form onSubmit={handleSubmit} className="flex gap-3 items-end">
            <div className="flex-1">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  language === "english"
                    ? "Ask about symptoms, vaccines, or health advice..."
                    : language === "hindi"
                    ? "लक्षण, टीके या स्वास्थ्य सलाह के बारे में पूछें..."
                    : "ರೋಗಲಕ್ಷಣಗಳು, ಲಸಿಕೆಗಳು ಅಥವಾ ಆರೋಗ್ಯ ಸಲಹೆಯ ಬಗ್ಗೆ ಕೇಳಿ..."
                }
                className="min-h-[56px] text-lg resize-none border-2"
                disabled={isLoading}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
            </div>
            <VoiceInput
              onTranscript={(text) => setInput(text)}
              language={language}
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="lg"
              disabled={!input.trim() || isLoading}
              className="min-h-[56px] min-w-[56px] rounded-full p-0"
            >
              <Send className="h-6 w-6" />
            </Button>
          </form>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>
            {language === "english"
              ? "For emergencies, call 108 or visit your nearest health center"
              : language === "hindi"
              ? "आपातकाल के लिए, 108 पर कॉल करें या अपने निकटतम स्वास्थ्य केंद्र पर जाएं"
              : "ತುರ್ತುಸ್ಥಿತಿಗಳಿಗೆ, 108 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ"}
          </p>
        </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Index;
