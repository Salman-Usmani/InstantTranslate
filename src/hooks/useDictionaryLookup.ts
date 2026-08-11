import { useEffect, useState } from 'react';
import { fetchDictionaryEntry } from '../services/dictionary';
import type { DictionaryEntry } from '../services/dictionary';

export function useDictionaryLookup(query: string) {
  const [entry, setEntry] = useState<DictionaryEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const abortController = new AbortController();
    let active = true;

    async function run() {
      if (!query.trim()) {
        setEntry(null);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      setEntry(null);

      try {
        const nextEntry = await fetchDictionaryEntry(query, { signal: abortController.signal });
        if (active) {
          setEntry(nextEntry);
        }
      } catch (fetchError) {
        const isAbortError =
          fetchError instanceof Error && 'name' in fetchError && fetchError.name === 'AbortError';
        if (active && !isAbortError) {
          setError(fetchError instanceof Error ? fetchError.message : 'Unable to load details.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    run();

    return () => {
      active = false;
      abortController.abort();
    };
  }, [query]);

  return { entry, loading, error };
}
