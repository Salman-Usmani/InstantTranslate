import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Pressable,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LanguageSelector from '../components/LanguageSelector';
import NativeDetailsLauncher from '../specs/NativeDetailsLauncher';
import { useTheme } from '../context/ThemeContext';
import { lookupDefinition, translateWithGoogle, translateWithLibre } from '../services/translate';

type PopupScreenProps = {
  selectedText: string;
};

type TranslationState = {
  translatedText: string;
  loading: boolean;
  error?: string;
  definition?: string;
};

export default function PopupScreen({ selectedText }: PopupScreenProps) {
  const { colors } = useTheme();
  const text = selectedText?.trim() ?? '';
  const [translation, setTranslation] = useState<TranslationState>({
    translatedText: '',
    loading: false,
  });
  const [targetLang, setTargetLang] = useState('en');

  const hasText = !!text;
  const displayText = hasText ? text : 'No text available.';

  // Attempt token: only the latest invocation may update state, so stale
  // responses (unmounts, language changes, newer retries) are discarded.
  const attemptRef = useRef(0);

  const runTranslation = useCallback(async () => {
    if (!hasText) {
      return;
    }
    const attempt = ++attemptRef.current;
    const isCurrent = () => attempt === attemptRef.current;

    setTranslation({ translatedText: '', loading: true });

    if (targetLang === 'en') {
      try {
        const definition = await lookupDefinition(text);
        if (isCurrent()) {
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
    }

    try {
      const translatedText = await translateWithLibre(text, targetLang);
      if (isCurrent()) {
        setTranslation({ translatedText, loading: false });
        return;
      }
    } catch (primaryError) {
      try {
        const translatedText = await translateWithGoogle(text, targetLang);
        if (isCurrent()) {
          setTranslation({ translatedText, loading: false });
          return;
        }
      } catch {
        if (isCurrent()) {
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
  }, [hasText, text, targetLang]);

  useEffect(() => {
    // No cleanup needed: every new invocation (dep change or retry) bumps
    // the attempt token, discarding any still-in-flight older attempt.
    runTranslation();
  }, [runTranslation]);

  const translationLabel = translation.loading
    ? 'Translating...'
    : translation.error
      ? 'Translation failed'
      : translation.definition
        ? 'Definition'
        : 'Translation';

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

  const onDetails = () => {
    if (translation.loading) {
      return;
    }

    const detailsQuery = translation.definition
      ? text
      : (translation.translatedText?.trim() || text);

    NativeDetailsLauncher.openDetails(detailsQuery);
  };

  const onClose = () => {
    NativeDetailsLauncher.closePopup();
  };

  const onRetry = () => {
    runTranslation();
  };

  return (
    <SafeAreaView style={[styles.overlay, { backgroundColor: colors.overlay }]}>
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Dismiss popup"
      />
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>Instant Translate</Text>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.label }]}>Selected Text</Text>
          <Text style={[styles.text, { color: colors.text }]}> {displayText}</Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.label }]}>Translate to</Text>
          <LanguageSelector value={targetLang} onChange={setTargetLang} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.label }]}>{translationLabel}</Text>
          <Text style={[styles.text, { color: colors.text }]}>
            {translation.loading
              ? 'Loading…'
              : translation.error
                ? translation.error
                : translation.definition || translation.translatedText || 'No translation available.'}
          </Text>
          {translation.error && !translation.loading ? (
            <TouchableOpacity
              style={[styles.retryButton, { backgroundColor: colors.primary }]}
              activeOpacity={0.8}
              onPress={onRetry}
              accessibilityRole="button"
              accessibilityLabel="Retry translation"
            >
              <Text style={[styles.buttonText, { color: colors.buttonText }]}>Retry</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} activeOpacity={0.8} onPress={onDetails} accessibilityRole="button" accessibilityLabel="Show more details">
            <Text style={[styles.buttonText, { color: colors.buttonText }]}>More details</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} activeOpacity={0.8} onPress={onShare} accessibilityRole="button" accessibilityLabel="Share translation">
            <Text style={[styles.buttonText, { color: colors.buttonText }]}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: colors.buttonSecondaryBackground }]} activeOpacity={0.8} onPress={onClose} accessibilityRole="button" accessibilityLabel="Close translation popup">
            <Text style={[styles.buttonText, { color: colors.text }]}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '90%',
    maxWidth: 460,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 10,
    gap: 10

  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 5,
  },
  section: {
    gap: 5,
    marginBottom: 10,

  },
  label: {
    fontSize: 14,
  },
  text: {
    fontSize: 18,
  },
  retryButton: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginTop: 6,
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
  buttonText: {
    fontWeight: '600',
  },
});
