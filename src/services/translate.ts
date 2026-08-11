export const TRANSLATE_API = 'https://libretranslate.de/translate';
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

export async function translateWithLibre(
  sourceText: string,
  targetLanguage: string,
  sourceLanguage?: string,
): Promise<string> {
  const response = await fetch(TRANSLATE_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: sourceText,
      source: sourceLanguage || 'auto',
      target: targetLanguage,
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
  } catch {
    throw new Error(`LibreTranslate returned invalid JSON: ${responseText.slice(0, 200)}`);
  }

  return result.translatedText || '';
}

export async function translateWithGoogle(
  sourceText: string,
  targetLanguage: string,
  sourceLanguage?: string,
): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${
    sourceLanguage || 'auto'
  }&tl=${targetLanguage}&dt=t&q=${encodeURIComponent(sourceText)}`;
  const response = await fetch(url);
  const responseText = await response.text();

  if (!response.ok) {
    throw new Error(`Google fallback failed: ${response.status} ${responseText}`);
  }

  let result;
  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error(`Google fallback returned invalid JSON: ${responseText.slice(0, 200)}`);
  }

  const sentences = result?.[0];
  if (!Array.isArray(sentences)) {
    throw new Error(`Unexpected Google translate response format.`);
  }

  return sentences.map((segment: any) => segment?.[0] || '').join('');
}

/**
 * Translates a word, phrase, or sentence into the target language.
 * Uses LibreTranslate first and falls back to Google Translate.
 */
export async function translateText(
  sourceText: string,
  targetLanguage: string = 'en',
  sourceLanguage?: string,
): Promise<string> {
  try {
    return await translateWithLibre(sourceText, targetLanguage, sourceLanguage);
  } catch (primaryError) {
    try {
      return await translateWithGoogle(sourceText, targetLanguage, sourceLanguage);
    } catch {
      throw primaryError;
    }
  }
}
