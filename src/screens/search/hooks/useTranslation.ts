import { useCallback, useState } from 'react';
import { Translator, liveTranslator } from '../../../services/translator';

interface UseTranslationResult {
  translation: string;
  loading: boolean;
  error: string | null;
  translate: (text: string, targetLang: string, sourceLang?: string) => Promise<void>;
  reset: () => void;
}

/**
 * Owns translation request state only. Accepts a Translator so the
 * caller (or a test) can inject a different implementation — the hook
 * never imports the concrete API client itself.
 */
export function useTranslation(translator: Translator = liveTranslator): UseTranslationResult {
  const [translation, setTranslation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const translate = useCallback(
    async (text: string, targetLang: string, sourceLang?: string) => {
      const trimmed = text.trim();
      if (!trimmed) {
        return;
      }
      setLoading(true);
      setError(null);
      setTranslation('');
      try {
        const result = await translator.translate(trimmed, targetLang, sourceLang);
        setTranslation(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Translation failed');
      } finally {
        setLoading(false);
      }
    },
    [translator],
  );

  const reset = useCallback(() => {
    setTranslation('');
    setError(null);
  }, []);

  return { translation, loading, error, translate, reset };
}
