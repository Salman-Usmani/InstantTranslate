import { SearchModeDefinition } from '../../../types';
import TranslateMode from './TranslateMode';
import DictionaryMode from './DictionaryMode';

/**
 * To add a new mode (e.g. "Conjugation"), write a self-contained
 * component satisfying SearchModeComponent and add one line here.
 * SearchScreen never needs to change.
 */
export const searchModes: SearchModeDefinition[] = [
  { key: 'translate', label: 'Translate', Component: TranslateMode },
  { key: 'dictionary', label: 'Dictionary', Component: DictionaryMode },
];