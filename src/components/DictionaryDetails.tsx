import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import type { DictionaryEntry } from '../services/dictionary';

type DictionaryDetailsProps = {
  loading: boolean;
  error?: string | null;
  entry?: DictionaryEntry | null;
  onClose: () => void;
};

export function DictionaryDetails({ loading, error, entry, onClose }: DictionaryDetailsProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Word Details</Text>
        <TouchableOpacity onPress={onClose} style={[styles.closeButton, { backgroundColor: colors.primary }]} accessibilityRole="button" accessibilityLabel="Close word details"> 
          <Text style={[styles.closeButtonText, { color: colors.buttonText }]}>Close</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={[styles.errorTitle, { color: colors.text }]}>No Definitions Found</Text>
          <Text style={[styles.errorMessage, { color: colors.text }]}>Sorry, we couldn't find definitions for the word you were looking for.</Text>
          <Text style={[styles.errorResolution, { color: colors.label }]}>You can try the search again later or head to the web instead.</Text>
        </View>
      ) : entry ? (
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <Text style={[styles.word, { color: colors.text }]}>{entry.word}</Text>
          {entry.pronunciation ? <Text style={[styles.pronunciation, { color: colors.label }]}>{entry.pronunciation}</Text> : null}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Definitions</Text>
          {entry.definitions.map((definition, index) => (
            <Text key={`${definition}-${index}`} style={[styles.definition, { color: colors.text }]}> 
              {index + 1}. {definition}
            </Text>
          ))}
          {entry.example ? (
            <>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Example</Text>
              <Text style={[styles.definition, { color: colors.text }]}>{entry.example}</Text>
            </>
          ) : null}
          {entry.synonyms.length > 0 ? (
            <>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Synonyms</Text>
              <Text style={[styles.definition, { color: colors.text }]}>{entry.synonyms.join(', ')}</Text>
            </>
          ) : null}
          {entry.origin ? (
            <>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Origin / Etymology</Text>
              <Text style={[styles.definition, { color: colors.text }]}>{entry.origin}</Text>
            </>
          ) : null}
        </ScrollView>
      ) : (
        <View style={styles.center}>
          <Text style={styles.error}>No details available.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  closeButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  closeButtonText: {
    fontWeight: '600',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: '#C62828',
    fontSize: 16,
    textAlign: 'center',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  errorResolution: {
    fontSize: 14,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 16,
  },
  word: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  pronunciation: {
    fontSize: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  definition: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
  },
});
