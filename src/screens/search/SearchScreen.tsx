import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ThemeSwitcher from '../../components/ThemeSwitcher';
import { useTheme } from '../../context/ThemeContext';
import ModeToggle from '../../components/ModeToggle';
import { searchModes } from './modes/registry';

/**
 * Pure orchestration: picks the active mode and renders it. No
 * translation logic, no dictionary logic, no knowledge of what a
 * "mode" actually does internally — that's each mode's own job.
 */
export default function SearchScreen() {
  const { colors, setMode } = useTheme();
  const [activeModeKey, setActiveModeKey] = useState(searchModes[0].key);

  const ActiveMode = searchModes.find((mode) => mode.key === activeModeKey)?.Component ?? searchModes[0].Component;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>Instant Translate</Text>
      <Text style={[styles.description, { color: colors.label }]}>
        Translate words, phrases, or sentences between languages.
      </Text>

      <ModeToggle
        options={searchModes.map(({ key, label }) => ({ key, label }))}
        activeKey={activeModeKey}
        onChange={setActiveModeKey}
        colors={colors}
      />

      <ActiveMode />

      <ThemeSwitcher onSelect={setMode} colors={colors} />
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
});