import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AUTO_DETECT, LANGUAGES, getLanguageName } from '../constants/languages';
import type { Language } from '../constants/languages';
import { useTheme } from '../context/ThemeContext';

type LanguageSelectorProps = {
  value: string;
  onChange: (code: string) => void;
  allowAuto?: boolean;
};

export default function LanguageSelector({
  value,
  onChange,
  allowAuto = false,
}: LanguageSelectorProps) {
  const { colors } = useTheme();
  const [open, setOpen] = useState(false);

  const options: Language[] = allowAuto
    ? [{ code: AUTO_DETECT, name: 'Auto detect', nativeName: 'Auto detect' }, ...LANGUAGES]
    : LANGUAGES;

  const renderOption = ({ item }: { item: Language }) => {
    const selected = item.code === value;
    return (
      <TouchableOpacity
        style={[styles.option, selected && { backgroundColor: colors.primary }]}
        onPress={() => {
          onChange(item.code);
          setOpen(false);
        }}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={item.name}
        accessibilityState={{ selected }}
      >
        <Text style={[styles.optionText, { color: selected ? colors.buttonText : colors.text }]}>
          {item.nativeName}
          <Text style={{ color: selected ? colors.buttonText : colors.label }}>{`  ·  ${item.name}`}</Text>
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.trigger, { backgroundColor: colors.inputBackground, borderColor: colors.border }]}
        onPress={() => setOpen(true)}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Select language"
      >
        <Text style={[styles.triggerText, { color: colors.text }]} numberOfLines={1}>
          {getLanguageName(value)}
        </Text>
        <Text style={[styles.chevron, { color: colors.label }]}>▾</Text>
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="slide"
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.modalRoot}>
          <Pressable style={styles.backdrop} onPress={() => setOpen(false)} />
          <View style={[styles.sheet, { backgroundColor: colors.card }]}>
            <Text style={[styles.sheetTitle, { color: colors.text }]}>Select language</Text>
            <FlatList
              data={options}
              keyExtractor={item => item.code}
              renderItem={renderOption}
              style={styles.list}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  triggerText: {
    fontSize: 15,
    flexShrink: 1,
  },
  chevron: {
    fontSize: 14,
    marginLeft: 8,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheet: {
    maxHeight: '75%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  list: {
    flexGrow: 0,
  },
  option: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  optionText: {
    fontSize: 16,
  },
});
