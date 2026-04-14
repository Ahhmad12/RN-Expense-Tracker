import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { FONT_SIZE, HEIGHT_BASE_RATIO, WIDTH_BASE_RATIO } from '../../helpers/formulas';

type Props = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export const CategoryChip = ({ label, active, onPress }: Props) => (
  <Pressable onPress={onPress} style={[styles.chip, active && styles.activeChip]}>
    <Text style={[styles.chipText, active && styles.activeChipText]}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: '#4B5563',
    borderRadius: WIDTH_BASE_RATIO(16),
    paddingHorizontal: WIDTH_BASE_RATIO(10),
    paddingVertical: HEIGHT_BASE_RATIO(7),
    backgroundColor: '#111827',
  },
  activeChip: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  chipText: {
    color: '#D1D5DB',
    fontSize: FONT_SIZE(12),
    fontWeight: '600',
  },
  activeChipText: {
    color: '#FFFFFF',
  },
});
