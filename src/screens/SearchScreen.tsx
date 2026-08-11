import React, { useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DetailsScreen from './DetailsScreen';
import LanguageSelector from '../components/LanguageSelector';
import { useTheme } from '../context/ThemeContext';
import { translateText } from '../services/translate';

type Mode = 'translate' | 'dictionary';

export default function SearchScreen() {
  const { colors, setMode } = useTheme();
  const [mode, setModeMode] = useState<Mode>('translate');
  const [query, setQuery] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('en');
  const [translation, setTranslation] = useState('');
  const [translationLoading, setTranslationLoading] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);

  const onTranslate = async () => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      return;
    }
    Keyboard.dismiss();
    setTranslationLoading(true);
    setTranslationError(null);
    setTranslation('');
    try {
      const result = await translateText(
        trimmedQuery,
        targetLang,
        sourceLang === 'auto' ? undefined : sourceLang,
      );
      setTranslation(result);
    } catch (error) {
      setTranslationError(error instanceof Error ? error.message : 'Translation failed');
    } finally {
      setTranslationLoading(false);
    }
  };

  const onSubmitDictionary = () => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      return;
    }
    setSubmittedQuery(trimmedQuery);
    Keyboard.dismiss();
  };

  const submitLabel = mode === 'translate' ? 'Translate' : 'Search';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>Instant Translate</Text>
      <Text style={[styles.description, { color: colors.label }]}>
        Translate words, phrases, or sentences between languages.
      </Text>

      <View style={styles.modeToggle}>
        <TouchableOpacity
          style={[styles.modeButton, mode === 'translate' && { backgroundColor: colors.primary }]}
          onPress={() => setModeMode('translate')}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Translate mode"
          accessibilityState={{ selected: mode === 'translate' }}
        >
          <Text style={[styles.modeButtonText, { color: mode === 'translate' ? colors.buttonText : colors.text }]}>
            Translate
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeButton, mode === 'dictionary' && { backgroundColor: colors.primary }]}
          onPress={() => setModeMode('dictionary')}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Dictionary mode"
          accessibilityState={{ selected: mode === 'dictionary' }}
        >
          <Text style={[styles.modeButtonText, { color: mode === 'dictionary' ? colors.buttonText : colors.text }]}>
            Dictionary
          </Text>
        </TouchableOpacity>
      </View>

      {mode === 'translate' ? (
        <View style={styles.languageRow}>
          <View style={styles.languageField}>
            <Text style={[styles.languageLabel, { color: colors.label }]}>From</Text>
            <LanguageSelector value={sourceLang} onChange={setSourceLang} allowAuto />
          </View>
          <Text style={[styles.languageArrow, { color: colors.label }]}>→</Text>
          <View style={styles.languageField}>
            <Text style={[styles.languageLabel, { color: colors.label }]}>To</Text>
            <LanguageSelector value={targetLang} onChange={setTargetLang} />
          </View>
        </View>
      ) : null}

      <TextInput
        style={[
          styles.input,
          { backgroundColor: colors.inputBackground, color: colors.inputText, borderColor: colors.border },
        ]}
        value={query}
        onChangeText={setQuery}
        placeholder={
          mode === 'translate'
            ? 'Type a word, phrase, or sentence'
            : 'Type a word to look up'
        }
        placeholderTextColor={colors.label}
        selectionColor={colors.primary}
        returnKeyType="search"
        onSubmitEditing={mode === 'translate' ? onTranslate : onSubmitDictionary}
        autoCapitalize="none"
        autoCorrect={false}
        multiline={mode === 'translate'}
        accessibilityLabel="Search input"
        accessibilityHint="Enter text to translate or look up"
      />

      <TouchableOpacity
        style={[styles.searchButton, { backgroundColor: colors.primary }]}
        activeOpacity={0.8}
        onPress={mode === 'translate' ? onTranslate : onSubmitDictionary}
        accessibilityRole="button"
        accessibilityLabel={submitLabel}
      >
        {translationLoading ? (
          <ActivityIndicator size="small" color={colors.buttonText} />
        ) : (
          <Text style={[styles.searchButtonText, { color: colors.buttonText }]}>{submitLabel}</Text>
        )}
      </TouchableOpacity>

      {mode === 'translate' ? (
        <View style={styles.resultContainer}>
          {translationError ? (
            <View style={[styles.resultBox, { backgroundColor: colors.card }]}>
              <Text style={[styles.resultLabel, { color: colors.label }]}>Error</Text>
              <Text style={[styles.resultText, { color: colors.text }]}>{translationError}</Text>
            </View>
          ) : null}
          {translation ? (
            <View style={[styles.resultBox, { backgroundColor: colors.card }]}>
              <Text style={[styles.resultLabel, { color: colors.label }]}>Translation</Text>
              <Text style={[styles.resultText, { color: colors.text }]}>{translation}</Text>
            </View>
          ) : null}
        </View>
      ) : (
        <View style={styles.resultsContainer}>
          {submittedQuery ? (
            <DetailsScreen query={submittedQuery} onClose={() => setSubmittedQuery(null)} />
          ) : (
            <ScrollView contentContainerStyle={styles.emptyState}>
              <Text style={[styles.emptyStateText, { color: colors.muted }]}>
                Search for any English word to see definitions, examples, and synonyms.
              </Text>
            </ScrollView>
          )}
        </View>
      )}

      <View style={styles.themeRow}>
        <Text style={[styles.themeLabel, { color: colors.label }]}>Theme</Text>
        <View style={styles.themeButtons}>
          <TouchableOpacity onPress={() => setMode('system')} style={styles.themeButton}>
            <Text style={{ color: colors.text }}>System</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setMode('light')} style={styles.themeButton}>
            <Text style={{ color: colors.text }}>Light</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setMode('dark')} style={styles.themeButton}>
            <Text style={{ color: colors.text }}>Dark</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    marginBottom: 20,
  },
  modeToggle: {
    flexDirection: 'row',
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  modeButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 12,
  },
  modeButtonText: {
    fontSize: 15,
    fontWeight: '700',
  },
  languageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  languageField: {
    flex: 1,
  },
  languageLabel: {
    fontSize: 13,
    marginBottom: 6,
  },
  languageArrow: {
    fontSize: 20,
    marginHorizontal: 12,
    marginBottom: 10,
  },
  input: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    minHeight: 48,
    textAlignVertical: 'top',
  },
  searchButton: {
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 20,
  },
  searchButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  resultContainer: {
    flex: 1,
  },
  resultBox: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  resultLabel: {
    fontSize: 13,
    marginBottom: 6,
  },
  resultText: {
    fontSize: 18,
    lineHeight: 26,
  },
  resultsContainer: {
    flex: 1,
  },
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    textAlign: 'center',
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 12,
  },
  themeLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  themeButtons: {
    flexDirection: 'row',
  },
  themeButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'transparent',
    marginLeft: 8,
  },
});
