import { useCallback, useState } from 'react';

interface UseDictionarySearchResult {
  submittedQuery: string | null;
  submit: (query: string) => void;
  clear: () => void;
}

/** Owns "what word was searched" state only — nothing about rendering. */
export function useDictionarySearch(): UseDictionarySearchResult {
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);

  const submit = useCallback((query: string) => {
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }
    setSubmittedQuery(trimmed);
  }, []);

  const clear = useCallback(() => setSubmittedQuery(null), []);

  return { submittedQuery, submit, clear };
}
