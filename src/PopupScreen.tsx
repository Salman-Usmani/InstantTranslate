import React, { useEffect, useMemo, useState } from 'react';
import {
    BackHandler,
    Linking,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from './theme';
import { lookupDefinition, translateWithGoogle, translateWithLibre } from './translate';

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
    if (translation.loading) {
      return;
    }

    const detailsQuery = translation.definition
      ? text
      : (translation.translatedText?.trim() || text);

    try {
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
    <SafeAreaView style={[styles.overlay, { backgroundColor: colors.overlay }]}>
      <View style={[styles.card, { backgroundColor: colors.card }]}> 
        <Text style={[styles.title,{ color: colors.text }]}>Instant Translate</Text>

        <Text style={[styles.label, { color: colors.label }]}>Selected Text</Text>
        <Text style={[styles.text, { color: colors.text }]}> {displayText}</Text>

        <Text style={[styles.label, { color: colors.label }]}>{translationLabel}</Text>
        <Text style={[styles.text, { color: colors.text }]}> 
          {translation.loading
            ? 'Loading…'
            : translation.error
            ? translation.error
            : translation.definition || translation.translatedText || 'No translation available.'}
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} activeOpacity={0.8} onPress={onDetails}>
            <Text style={[styles.buttonText, { color: colors.buttonText }]}>More details</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: colors.primary }]} activeOpacity={0.8} onPress={onShare}>
            <Text style={[styles.buttonText, { color: colors.buttonText }]}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: colors.buttonSecondaryBackground }]} activeOpacity={0.8} onPress={onClose}>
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
    borderWidth: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
  },
  text: {
    fontSize: 18,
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
  buttonText: {
    fontWeight: '600',
  },
});
