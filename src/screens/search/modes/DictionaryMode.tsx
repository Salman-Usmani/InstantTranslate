import React, { useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDictionarySearch } from '../hooks/useDictionarySearch';
import { useTheme } from '../../../context/ThemeContext';
import DetailsScreen from '../../DetailsScreen';


export default function DictionaryMode() {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const { submittedQuery, submit, clear } = useDictionarySearch();

  const onSubmit = () => {
    submit(query);
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.input,
          { backgroundColor: colors.inputBackground, color: colors.inputText, borderColor: colors.border },
        ]}
        value={query}
        onChangeText={setQuery}
        placeholder="Type a word to look up"
        placeholderTextColor={colors.label}
        selectionColor={colors.primary}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel="Search input"
        accessibilityHint="Enter a word to look up"
      />

      <TouchableOpacity
        style={[styles.searchButton, { backgroundColor: colors.primary }]}
        activeOpacity={0.8}
        onPress={onSubmit}
        accessibilityRole="button"
        accessibilityLabel="Search"
      >
        <Text style={[styles.searchButtonText, { color: colors.buttonText }]}>Search</Text>
      </TouchableOpacity>

      <View style={styles.resultsContainer}>
        {submittedQuery ? (
          <DetailsScreen query={submittedQuery} onClose={clear} />
        ) : (
          <ScrollView contentContainerStyle={styles.emptyState}>
            <Text style={[styles.emptyStateText, { color: colors.muted }]}>
              Search for any English word to see definitions, examples, and synonyms.
            </Text>
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
  },
  input: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    minHeight: 48,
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
});