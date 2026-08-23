import { useCallback, useRef, useState } from 'react';
import { Translator, liveTranslator } from '../../../services/translator';

interface TranslationRequest {
  text: string;
  targetLang: string;
  sourceLang?: string;
}

export interface UseTranslationResult {
  translation: string;
  loading: boolean;
  error: string | null;
  translate: (text: string, targetLang: string, sourceLang?: string) => Promise<void>;
  retry: () => Promise<void>;
  reset: () => void;
}

/**
 * Owns translation request state only. Accepts a Translator so the
 * caller (or a test) can inject a different implementation — the hook
 * never imports the concrete API client itself.
 *
 * The last request's parameters are kept in a ref so a failed attempt
 * can be retried verbatim via retry(), regardless of any input edits.
 */
export function useTranslation(translator: Translator = liveTranslator): UseTranslationResult {
  const [translation, setTranslation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastRequestRef = useRef<TranslationRequest | null>(null);

  const runRequest = useCallback(
    async (request: TranslationRequest) => {
      setLoading(true);
      setError(null);
      setTranslation('');
      try {
        const result = await translator.translate(request.text, request.targetLang, request.sourceLang);
        setTranslation(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Translation failed');
      } finally {
        setLoading(false);
      }
    },
    [translator],
  );

  const translate = useCallback(
    async (text: string, targetLang: string, sourceLang?: string) => {
      const trimmed = text.trim();
      if (!trimmed) {
        return;
      }
      const request: TranslationRequest = { text: trimmed, targetLang, sourceLang };
      lastRequestRef.current = request;
      await runRequest(request);
    },
    [runRequest],
  );

  const retry = useCallback(async () => {
    if (loading || !lastRequestRef.current) {
      return;
    }
    await runRequest(lastRequestRef.current);
  }, [loading, runRequest]);

  const reset = useCallback(() => {
    lastRequestRef.current = null;
    setTranslation('');
    setError(null);
  }, []);

  return { translation, loading, error, translate, retry, reset };
}
