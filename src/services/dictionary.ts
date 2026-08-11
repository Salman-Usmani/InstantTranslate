const DICTIONARY_API = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

type DictionaryLookupOptions = {
  signal?: AbortSignal;
  timeoutMs?: number;
};

export type DictionaryEntry = {
  word: string;
  pronunciation?: string;
  definitions: string[];
  example?: string;
  synonyms: string[];
  origin?: string;
};

export async function fetchDictionaryEntry(
  query: string,
  options: DictionaryLookupOptions = {},
): Promise<DictionaryEntry> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), options.timeoutMs ?? 10000);

  try {
    const response = await fetch(`${DICTIONARY_API}${encodeURIComponent(query)}`, {
      signal: options.signal ?? controller.signal,
    });
    const body = await response.json();

  if (!response.ok || !Array.isArray(body) || body.length === 0) {
    throw new Error(body?.title || body?.message || 'No definition found for this word.');
  }

  const entry = body[0] as Record<string, any>;
  const meanings = Array.isArray(entry.meanings) ? entry.meanings : [];
  const definitions = meanings
    .flatMap((meaning: any) => Array.isArray(meaning.definitions) ? meaning.definitions : [])
    .map((item: any) => item.definition)
    .filter(Boolean);

  const synonyms = meanings
    .flatMap((meaning: any) => Array.isArray(meaning.synonyms) ? meaning.synonyms : [])
    .filter(Boolean);

    return {
      word: entry.word ?? query,
      pronunciation: entry.phonetic || entry.phonetics?.[0]?.text,
      definitions,
      example: meanings[0]?.definitions?.[0]?.example,
      synonyms,
      origin: entry.origin || entry.phonetic || entry.phonetics?.[0]?.text,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
