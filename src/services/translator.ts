import { translateText } from './translate';

/**
 * Abstraction that translation-consuming code depends on.
 * Anything (live API, cached translator, mock for tests, offline model)
 * can satisfy this shape and be swapped in without touching callers.
 */
export interface Translator {
  translate(text: string, targetLang: string, sourceLang?: string): Promise<string>;
}

/** Default adapter wrapping the existing service module. */
export const liveTranslator: Translator = {
  translate: (text, targetLang, sourceLang) => translateText(text, targetLang, sourceLang),
};
