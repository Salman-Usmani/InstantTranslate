import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export interface ModeOption {
  key: string;
  label: string;
}

interface ModeToggleProps {
  options: ModeOption[];
  activeKey: string;
  onChange: (key: string) => void;
  colors: { primary: string; buttonText: string; text: string };
}

/**
 * Knows nothing about translation or dictionaries — just renders a
 * segmented toggle over whatever options it's given. Reusable for any
 * future set of modes without modification.
 */
export default function ModeToggle({ options, activeKey, onChange, colors }: ModeToggleProps) {
  return (
    <View style={styles.modeToggle}>
      {options.map((option) => {
        const isActive = option.key === activeKey;
        return (
          <TouchableOpacity
            key={option.key}
            style={[styles.modeButton, isActive && { backgroundColor: colors.primary }]}
            onPress={() => onChange(option.key)}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={`${option.label} mode`}
            accessibilityState={{ selected: isActive }}
          >
            <Text style={[styles.modeButtonText, { color: isActive ? colors.buttonText : colors.text }]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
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
});