import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Radius, FontSize, FontFamily } from '@/constants/theme';

interface Props {
  value: string;
  label: string;
}

export default function StatCard({ value, label }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.sm,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  value: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.headlineLg,
    color: Colors.onSurface,
    fontWeight: '700',
  },
  label: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelSm,
    color: Colors.outline,
    marginTop: 2,
    letterSpacing: 0.3,
  },
});
