import React, { useState } from 'react';
import { ActivityIndicator, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTranslation } from '../hooks/useTranslation';
import { useTheme } from '../../../context/ThemeContext';
import LanguageSelector from '../../../components/LanguageSelector';


/**
 * Everything the "translate" mode needs, in one place. It satisfies the
 * SearchModeComponent contract (no required props) so it can sit in the
 * mode registry alongside any other mode.
 */
export default function TranslateMode() {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('en');
  const { translation, loading, error, translate, retry } = useTranslation();

  const onSubmit = () => {
    Keyboard.dismiss();
    translate(query, targetLang, sourceLang === 'auto' ? undefined : sourceLang);
  };

  return (
    <View style={styles.container}>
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

      <TextInput
        style={[
          styles.input,
          { backgroundColor: colors.inputBackground, color: colors.inputText, borderColor: colors.border },
        ]}
        value={query}
        onChangeText={setQuery}
        placeholder="Type a word, phrase, or sentence"
        placeholderTextColor={colors.label}
        selectionColor={colors.primary}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        autoCapitalize="none"
        autoCorrect={false}
        multiline
        accessibilityLabel="Search input"
        accessibilityHint="Enter text to translate"
      />

      <TouchableOpacity
        style={[styles.searchButton, { backgroundColor: colors.primary }]}
        activeOpacity={0.8}
        onPress={onSubmit}
        accessibilityRole="button"
        accessibilityLabel="Translate"
      >
        {loading ? (
          <ActivityIndicator size="small" color={colors.buttonText} />
        ) : (
          <Text style={[styles.searchButtonText, { color: colors.buttonText }]}>Translate</Text>
        )}
      </TouchableOpacity>

      <View style={styles.resultContainer}>
        {error ? (
          <View style={[styles.resultBox, { backgroundColor: colors.card }]}>
            <Text style={[styles.resultLabel, { color: colors.label }]}>Error</Text>
            <Text style={[styles.resultText, { color: colors.text }]}>{error}</Text>
            {!loading ? (
              <TouchableOpacity
                style={[styles.retryButton, { backgroundColor: colors.primary }]}
                activeOpacity={0.8}
                onPress={retry}
                accessibilityRole="button"
                accessibilityLabel="Retry translation"
              >
                <Text style={[styles.searchButtonText, { color: colors.buttonText }]}>Retry</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        ) : null}
        {translation ? (
          <View style={[styles.resultBox, { backgroundColor: colors.card }]}>
            <Text style={[styles.resultLabel, { color: colors.label }]}>Translation</Text>
            <Text style={[styles.resultText, { color: colors.text }]}>{translation}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  retryButton: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginTop: 14,
  },
  resultContainer: {
    flex: 1,
  },
  resultBox: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1
  },
  resultLabel: {
    fontSize: 13,
    marginBottom: 6,
  },
  resultText: {
    fontSize: 18,
    lineHeight: 26,
  },
});