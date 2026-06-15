import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Radius, FontSize, FontFamily } from '@/constants/theme';

interface Props {
  label: string;
  active?: boolean;
  onPress?: () => void;
}

export default function FilterChip({ label, active = false, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.chip, active && styles.active]}
    >
      <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: Radius.pill,
  },
  active: {
    backgroundColor: Colors.majorelle,
    shadowColor: Colors.majorelle,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    fontWeight: '500',
    color: Colors.onSurfaceVariant,
  },
  activeLabel: {
    color: Colors.onPrimary,
  },
});
