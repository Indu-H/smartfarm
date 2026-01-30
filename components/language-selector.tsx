'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Languages } from 'lucide-react';

export const availableLanguages = [
  'Spanish',
  'French',
  'German',
  'Hindi',
  'Mandarin',
  'Japanese',
  'Bengali',
  'Tamil',
  'Telugu',
  'Marathi',
  'Gujarati',
  'Kannada',
  'Punjabi',
];

interface LanguageSelectorProps {
  onTranslate: (language: string) => void;
  disabled?: boolean;
}

export function LanguageSelector({ onTranslate, disabled }: LanguageSelectorProps) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Languages className="w-5 h-5 text-muted-foreground" />
      <Select onValueChange={onTranslate} disabled={disabled}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Translate..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="English">English (Original)</SelectItem>
          {availableLanguages.map((lang) => (
            <SelectItem key={lang} value={lang}>
              {lang}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
