import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Colors, Spacing, Radius, FontSize, FontFamily } from '@/constants/theme';
import { Book } from '@/types';

interface Props {
  book: Book;
  onPress?: () => void;
}

const STATUS_BG: Record<Book['status'], string> = {
  to_read: Colors.zelligeLine + '44',
  reading: Colors.saffron + '33',
  done: Colors.mint + '33',
};
const STATUS_TEXT: Record<Book['status'], string> = {
  to_read: Colors.inkSoft,
  reading: Colors.terracotta,
  done: Colors.mint,
};
const STATUS_LABEL: Record<Book['status'], string> = {
  to_read: 'À lire',
  reading: 'En cours',
  done: 'Terminé',
};
const LANG_LABEL: Record<Book['language'], string> = {
  ar: 'ع',
  fr: 'FR',
  amz: 'ⵣ',
};

export default function BookCard({ book, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
      <View style={styles.coverWrap}>
        {book.coverUri ? (
          <Image source={{ uri: book.coverUri }} style={styles.cover} />
        ) : (
          <View style={[styles.cover, styles.coverPlaceholder]} />
        )}
      </View>
      <View style={styles.info}>
        <View style={styles.topRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title} numberOfLines={1}>{book.title}</Text>
            <Text style={styles.author} numberOfLines={1}>{book.author}</Text>
          </View>
          <ChevronRight color={Colors.outlineVariant} size={20} strokeWidth={1.75} />
        </View>
        <View style={styles.tags}>
          <View style={[styles.pill, { backgroundColor: STATUS_BG[book.status] }]}>
            <Text style={[styles.pillText, { color: STATUS_TEXT[book.status] }]}>
              {STATUS_LABEL[book.status]}
            </Text>
          </View>
          <View style={[styles.pill, { backgroundColor: Colors.surfaceVariant + '80' }]}>
            <Text style={[styles.pillText, { color: Colors.inkSoft }]}>
              {LANG_LABEL[book.language]}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.clay,
    borderRadius: Radius.card,
    padding: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  coverWrap: {
    marginRight: Spacing.base,
  },
  cover: {
    width: 60,
    height: 90,
    borderRadius: Radius.sm,
  },
  coverPlaceholder: {
    backgroundColor: Colors.surfaceVariant,
  },
  info: {
    flex: 1,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.bodyLg,
    fontWeight: '600',
    color: Colors.onSurface,
  },
  author: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    color: Colors.inkSoft,
    marginTop: 2,
  },
  tags: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  pill: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.pill,
  },
  pillText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontFamily: FontFamily.body,
  },
});
