import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type ThemeSelection = 'system' | 'light' | 'dark';

interface ThemeSwitcherProps {
  onSelect: (mode: ThemeSelection) => void;
  colors: { text: string; label: string };
}

const OPTIONS: Array<{ key: ThemeSelection; label: string }> = [
  { key: 'system', label: 'System' },
  { key: 'light', label: 'Light' },
  { key: 'dark', label: 'Dark' },
];

export default function ThemeSwitcher({ onSelect, colors }: ThemeSwitcherProps) {
  return (
    <View style={styles.themeRow}>
      <Text style={[styles.themeLabel, { color: colors.label }]}>Theme</Text>
      <View style={styles.themeButtons}>
        {OPTIONS.map((option) => (
          <TouchableOpacity key={option.key} onPress={() => onSelect(option.key)} style={styles.themeButton}>
            <Text style={{ color: colors.text }}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
