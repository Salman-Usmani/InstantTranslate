import React from 'react';
import { useDictionaryLookup } from '../features/dictionary/hooks/useDictionaryLookup';
import { DictionaryDetails } from '../features/dictionary/components/DictionaryDetails';

type DetailsScreenProps = {
  query: string;
  onClose: () => void;
};

export default function DetailsScreen({ query, onClose }: DetailsScreenProps) {
  const { entry, loading, error } = useDictionaryLookup(query);

  return (
    <DictionaryDetails loading={loading} error={error} entry={entry} onClose={onClose} />
  );
}
