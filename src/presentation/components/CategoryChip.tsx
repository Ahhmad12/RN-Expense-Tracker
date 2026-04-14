import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';

type Props = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export const CategoryChip = ({label, active, onPress}: Props) => (
  <Pressable onPress={onPress} style={[styles.chip, active && styles.activeChip]}>
    <Text style={[styles.chipText, active && styles.activeChipText]}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: '#4B5563',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 7,
    backgroundColor: '#111827',
  },
  activeChip: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  chipText: {
    color: '#D1D5DB',
    fontSize: 12,
    fontWeight: '600',
  },
  activeChipText: {
    color: '#FFFFFF',
  },
});
