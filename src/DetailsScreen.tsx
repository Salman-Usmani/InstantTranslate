import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from './theme';

type DetailsScreenProps = {
  query: string;
  onClose: () => void;
};

type WordDetails = {
  word: string;
  pronunciation?: string;
  definitions: string[];
  example?: string;
  synonyms: string[];
  origin?: string;
};

const DICTIONARY_API = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

export default function DetailsScreen({ query, onClose }: DetailsScreenProps) {
  const { colors } = useTheme();
  const [details, setDetails] = useState<WordDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchDetails() {
      setLoading(true);
      setError(null);
      setDetails(null);

      try {
        const response = await fetch(`${DICTIONARY_API}${encodeURIComponent(query)}`);
        const body = await response.json();

        if (!response.ok || !Array.isArray(body) || body.length === 0) {
          throw new Error(
            body?.title || body?.message || 'No definition found for this word.',
          );
        }

        const entry = body[0];
        const meanings = entry.meanings ?? [];
        const definitions = meanings
          .flatMap((meaning: any) => meaning.definitions ?? [])
          .map((item: any) => item.definition)
          .filter(Boolean);

        const synonyms = meanings
          .flatMap((meaning: any) => meaning.synonyms ?? [])
          .filter(Boolean);

        const origin = entry.origin || entry.phonetic || entry.phonetics?.[0]?.text;

        if (active) {
          setDetails({
            word: entry.word ?? query,
            pronunciation: entry.phonetic || entry.phonetics?.[0]?.text,
            definitions,
            example: meanings[0]?.definitions?.[0]?.example,
            synonyms,
            origin,
          });
        }
      } catch (fetchError) {
        if (active) {
          setError(fetchError instanceof Error ? fetchError.message : 'Unable to load details.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchDetails();

    return () => {
      active = false;
    };
  }, [query]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <View style={styles.header}>
        <Text style={styles.title}>Word Details</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorTitle}>No Definitions Found</Text>
          <Text style={styles.errorMessage}>
            Sorry pal, we couldn't find definitions for the word you were looking for.
          </Text>
          <Text style={styles.errorResolution}>
            You can try the search again at later time or head to the web instead.
          </Text>
        </View>
      ) : details ? (
        <ScrollView style={styles.content}>
          <Text style={styles.word}>{details.word}</Text>
          {details.pronunciation ? <Text style={styles.pronunciation}>{details.pronunciation}</Text> : null}
          <Text style={styles.sectionTitle}>Definitions</Text>
          {details.definitions.map((definition, index) => (
            <Text key={index} style={styles.definition}>
              {index + 1}. {definition}
            </Text>
          ))}
          {details.example ? (
            <>
              <Text style={styles.sectionTitle}>Example</Text>
              <Text style={styles.definition}>{details.example}</Text>
            </>
          ) : null}
          {details.synonyms.length > 0 ? (
            <>
              <Text style={styles.sectionTitle}>Synonyms</Text>
              <Text style={styles.definition}>{details.synonyms.join(', ')}</Text>
            </>
          ) : null}
          {details.origin ? (
            <>
              <Text style={styles.sectionTitle}>Origin / Etymology</Text>
              <Text style={styles.definition}>{details.origin}</Text>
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
    backgroundColor: '#fff',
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
    backgroundColor: '#007AFF',
    borderRadius: 16,
  },
  closeButtonText: {
    color: '#fff',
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
    color: '#C62828',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorResolution: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  word: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  pronunciation: {
    fontSize: 16,
    color: '#666',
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
    color: '#111',
    lineHeight: 24,
    marginBottom: 8,
  },
});
