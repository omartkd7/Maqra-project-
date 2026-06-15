import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors, FontSize, FontFamily } from '@/constants/theme';

interface Props {
  current: number;
  total: number;
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  subLabel?: string;
  color?: string;
}

export default function ProgressRing({
  current,
  total,
  size = 96,
  strokeWidth = 8,
  centerLabel,
  subLabel,
  color = Colors.majorelle,
}: Props) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(current / total, 1) : 0;
  const offset = circumference * (1 - ratio);
  const cx = size / 2;
  const cy = size / 2;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle
          cx={cx}
          cy={cy}
          r={radius}
          stroke={Colors.outlineVariant}
          strokeWidth={strokeWidth}
          fill="none"
          opacity={0.3}
        />
        <Circle
          cx={cx}
          cy={cy}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          rotation={-90}
          originX={cx}
          originY={cy}
        />
      </Svg>
      <View style={{ alignItems: 'center' }}>
        <Text style={[styles.center, { color, fontSize: size < 100 ? FontSize.headlineMd : FontSize.headlineXl }]}>
          {centerLabel ?? current}
        </Text>
        {subLabel ? (
          <Text style={styles.sub}>{subLabel}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    fontFamily: FontFamily.heading,
    fontWeight: '700',
    lineHeight: undefined,
  },
  sub: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelSm,
    color: Colors.inkSoft,
    marginTop: 2,
  },
});
