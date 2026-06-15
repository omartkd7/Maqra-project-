import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const STAR_PATH =
  'M30 0l4.5 13.5h14.5l-11.5 8.5 4.5 13.5-12-8.5-12 8.5 4.5-13.5-11.5-8.5h14.5z';
const TILE = 60;

interface Props {
  cols?: number;
  rows?: number;
}

export default function ZelligePattern({ cols = 7, rows = 4 }: Props) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg
        width={cols * TILE}
        height={rows * TILE}
        style={{ opacity: 0.07 }}
      >
        {Array.from({ length: rows }).flatMap((_, row) =>
          Array.from({ length: cols }).map((_, col) => (
            <Path
              key={`${row}-${col}`}
              d={STAR_PATH}
              fill="#C9B894"
              translateX={col * TILE}
              translateY={row * TILE}
            />
          ))
        )}
      </Svg>
    </View>
  );
}
