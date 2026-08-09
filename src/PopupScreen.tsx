import React, { useEffect, useMemo, useState } from 'react';
import {
  BackHandler,
  Linking,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from './theme';

type PopupScreenProps = {
  selectedText: string;
};

type TranslationState = {
  translatedText: string;
  loading: boolean;
  error?: string;
  definition?: string;
};

type DictionaryResult = {
  word: string;
  phonetics?: Array<{ text?: string }>;
  meanings?: Array<{
    partOfSpeech?: string;
    definitions?: Array<{ definition?: string; example?: string; synonyms?: string[] }>;
  }>;
};

const TRANSLATE_API = 'https://libretranslate.de/translate';
const TARGET_LANGUAGE = 'en';
const DICTIONARY_API = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

async function lookupDefinition(sourceText: string) {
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

async function translateWithLibre(sourceText: string) {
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

async function translateWithGoogle(sourceText: string) {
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

export default function PopupScreen({ selectedText }: PopupScreenProps) {
  const { colors } = useTheme();
  const text = selectedText?.trim() ?? '';
  const [translation, setTranslation] = useState<TranslationState>({
    translatedText: '',
    loading: false,
  });

  const hasText = !!text;
  const displayText = hasText ? text : 'No text available.';

  useEffect(() => {
    if (!hasText) {
      return;
    }

    let active = true;
    async function fetchTranslation() {
      setTranslation({ translatedText: '', loading: true });

      try {
        const definition = await lookupDefinition(text);
        if (active) {
          setTranslation({
            translatedText: definition,
            definition,
            loading: false,
          });
          return;
        }
      } catch {
        // word not found as dictionary entry, fall back to translation.
      }

      try {
        const translatedText = await translateWithLibre(text);
        if (active) {
          setTranslation({ translatedText, loading: false });
          return;
        }
      } catch (primaryError) {
        try {
          const translatedText = await translateWithGoogle(text);
          if (active) {
            setTranslation({ translatedText, loading: false });
            return;
          }
        } catch (fallbackError) {
          if (active) {
            setTranslation({
              translatedText: '',
              loading: false,
              error:
                primaryError instanceof Error
                  ? primaryError.message
                  : 'Translation failed',
            });
          }
        }
      }
    }

    fetchTranslation();
    return () => {
      active = false;
    };
  }, [hasText, text]);

  const translationLabel = useMemo(() => {
    if (translation.loading) return 'Translating...';
    if (translation.error) return 'Translation failed';
    if (translation.definition) return 'Definition';
    return 'Translation';
  }, [translation.definition, translation.error, translation.loading]);

  const onShare = async () => {
    try {
      await Share.share({
        title: 'Instant Translate',
        message: translation.definition || translation.translatedText || text,
      });
    } catch {
      // ignore share failure
    }
  };

  const onDetails = async () => {
    // prefer to open details for the English translation so dictionary lookup succeeds
    const detailsQuery = translation.translatedText || text;

    try {
      // Prefer native launcher so Android provides initial props to RN
      const { DetailsLauncher } = require('react-native').NativeModules;
      if (DetailsLauncher && typeof DetailsLauncher.openDetails === 'function') {
        DetailsLauncher.openDetails(detailsQuery);
        return;
      }
    } catch (_e) {
      // fall back to Linking
    }

    const url = `instanttranslate://details?query=${encodeURIComponent(detailsQuery)}`;
    try {
      await Linking.openURL(url);
    } catch {
      // ignore deep-link failure
    }
  };

  const onClose = () => {
    BackHandler.exitApp();
  };

  return (
    <SafeAreaView style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.22)' }]}>
      <View style={[styles.card, { backgroundColor: colors.card }]}> 
        <Text style={styles.title}>Instant Translate</Text>

        <Text style={styles.label}>Selected Text</Text>
        <Text style={styles.text}>{displayText}</Text>

        <Text style={[styles.label, { color: colors.label }]}>{translationLabel}</Text>
        <Text style={[styles.text, { color: colors.text }]}> 
          {translation.loading
            ? 'Loading…'
            : translation.error
            ? translation.error
            : translation.definition || translation.translatedText || 'No translation available.'}
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity style={[styles.button, styles.primaryButton]} activeOpacity={0.8} onPress={onDetails}>
            <Text style={styles.buttonText}>More details</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.primaryButton]} activeOpacity={0.8} onPress={onShare}>
            <Text style={styles.buttonText}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.secondaryButton]} activeOpacity={0.8} onPress={onClose}>
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.22)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '90%',
    maxWidth: 460,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  label: {
    color: '#666',
    fontSize: 14,
    marginBottom: 8,
  },
  text: {
    fontSize: 18,
    color: '#111',
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'column',
    width: '100%',
  },
  button: {
    width: '100%',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  secondaryButton: {
    backgroundColor: '#F4F4F4',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#111',
  },
});
