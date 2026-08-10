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
import { useTheme } from './theme';

export default function SearchScreen() {
  const { colors, setMode } = useTheme();
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);

  const onSubmit =() => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      return;
    }
    setSearching(true);
    setSubmittedQuery(trimmedQuery);
    Keyboard.dismiss();
    setSearching(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={[styles.heading, { color: colors.text }]}>Instant Translate</Text>
      <Text style={[styles.description, { color: colors.label }]}>
        Enter a word, phrase, or sentence to get definitions, examples, and synonyms.
      </Text>
      <TextInput
        style={[styles.input, { backgroundColor: colors.inputBackground, color: colors.inputText, borderColor: colors.border }]}
        value={query}
        onChangeText={setQuery}
        placeholder="Type a word or phrase"
        placeholderTextColor={colors.label}
        selectionColor={colors.primary}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel="Search input"
        accessibilityHint="Enter a word or phrase to look up"
      />
      <TouchableOpacity style={[styles.searchButton, { backgroundColor: colors.primary }]} activeOpacity={0.8} onPress={onSubmit} accessibilityRole="button" accessibilityLabel="Search for definitions">
        <Text style={[styles.searchButtonText, { color: colors.buttonText }]}>Search</Text>
      </TouchableOpacity>
      <View style={styles.themeRow}>
        <Text style={[styles.themeLabel, { color: colors.label }]}>Theme</Text>
        <View style={styles.themeButtons}>
          <TouchableOpacity onPress={() => setMode('system')} style={styles.themeButton}><Text style={{ color: colors.text }}>System</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => setMode('light')} style={styles.themeButton}><Text style={{ color: colors.text }}>Light</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => setMode('dark')} style={styles.themeButton}><Text style={{ color: colors.text }}>Dark</Text></TouchableOpacity>
        </View>
      </View>
      {searching ? (
        <View style={styles.status}>
          <ActivityIndicator size="small" color={colors.primary} />
          <Text style={[styles.statusText, { color: colors.text }]}>Preparing results…</Text>
        </View>
      ) : null}
      {submittedQuery ? (
        <View style={styles.resultsContainer}>
            <DetailsScreen query={submittedQuery} onClose={() => setSubmittedQuery(null)} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.emptyState}>
          <Text style={[styles.emptyStateText, { color: colors.muted }]}> 
            Search for any English word or phrase to see definitions and examples.
          </Text>
        </ScrollView>
      )}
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
  input: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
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
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusText: {
    marginLeft: 8,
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
