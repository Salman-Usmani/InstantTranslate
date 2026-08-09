export const TRANSLATE_API = 'https://libretranslate.de/translate';
export const TARGET_LANGUAGE = 'en';
export const DICTIONARY_API = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

type DictionaryResult = {
  word: string;
  phonetics?: Array<{ text?: string }>;
  meanings?: Array<{
    partOfSpeech?: string;
    definitions?: Array<{ definition?: string; example?: string; synonyms?: string[] }>;
  }>;
};

export async function lookupDefinition(sourceText: string) {
  const response = await fetch(`${DICTIONARY_API}${encodeURIComponent(sourceText)}`);
  const json = await response.json();

  if (!response.ok || !Array.isArray(json) || json.length === 0) {
    throw new Error(json?.title || json?.message || 'No definition available.');
  }

  const entry = json[0] as DictionaryResult;
  const definition = entry.meanings
    ?.flatMap(meaning => meaning.definitions ?? [])
    .map(item => item.definition || '')
    .filter(Boolean)[0];

  if (!definition) {
    throw new Error('No definition available.');
  }

  return definition;
}

export async function translateWithLibre(sourceText: string) {
  const response = await fetch(TRANSLATE_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: sourceText,
      source: 'auto',
      target: TARGET_LANGUAGE,
      format: 'text',
    }),
  });

  const responseText = await response.text();
  if (!response.ok) {
    throw new Error(`LibreTranslate failed: ${response.status} ${responseText}`);
  }

  let result;
  try {
    result = JSON.parse(responseText);
  } catch (error) {
    throw new Error(`LibreTranslate returned invalid JSON: ${responseText.slice(0, 200)}`);
  }

  return result.translatedText || '';
}

export async function translateWithGoogle(sourceText: string) {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${TARGET_LANGUAGE}&dt=t&q=${encodeURIComponent(
    sourceText,
  )}`;
  const response = await fetch(url);
  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(`Google fallback failed: ${response.status} ${responseText}`);
  }

  let result;
  try {
    result = JSON.parse(responseText);
  } catch (error) {
    throw new Error(`Google fallback returned invalid JSON: ${responseText.slice(0, 200)}`);
  }

  const sentences = result?.[0];
  if (!Array.isArray(sentences)) {
    throw new Error(`Unexpected Google translate response format.`);
  }

  return sentences.map((segment: any) => segment?.[0] || '').join('');
}
