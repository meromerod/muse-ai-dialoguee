import { Globe, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type Language = "english" | "hindi" | "kannada";

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const languages: { value: Language; label: string; nativeLabel: string }[] = [
  { value: "english", label: "English", nativeLabel: "English" },
  { value: "hindi", label: "Hindi", nativeLabel: "हिन्दी" },
  { value: "kannada", label: "Kannada", nativeLabel: "ಕನ್ನಡ" },
];

export const LanguageSelector = ({ currentLanguage, onLanguageChange }: LanguageSelectorProps) => {
  const currentLang = languages.find(l => l.value === currentLanguage);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="lg"
          className="min-h-[56px] text-lg font-semibold border-2 gap-3 hover:bg-primary/10"
        >
          <Globe className="h-6 w-6" />
          {currentLang?.nativeLabel}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.value}
            onClick={() => onLanguageChange(lang.value)}
            className="text-lg py-3 cursor-pointer"
          >
            <span className="font-semibold">{lang.nativeLabel}</span>
            <span className="ml-2 text-muted-foreground text-sm">({lang.label})</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
