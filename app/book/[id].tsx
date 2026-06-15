import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Share2, Star, Play, Pause, Square, BookOpen, Clock } from 'lucide-react-native';
import { Colors, Spacing, Radius, FontSize, FontFamily, Shadow } from '@/constants/theme';
import ProgressRing from '@/components/ui/ProgressRing';

type BookStatus = 'to_read' | 'reading' | 'done';
const STATUS_LABELS: Record<BookStatus, string> = {
  to_read: 'À lire',
  reading: 'En cours',
  done: 'Terminé',
};

export default function BookDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [status, setStatus] = useState<BookStatus>('reading');
  const [pageInput, setPageInput] = useState('142');
  const [rating, setRating] = useState(4);

  // Placeholder data — replace with store lookup by id
  const book = {
    title: 'Le Voyage d\'Ibn Battuta',
    author: 'Mohamed Ibn Battuta',
    currentPage: 142,
    totalPages: 320,
  };

  const pct = Math.round((book.currentPage / book.totalPages) * 100);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroBg} />
          <View style={styles.heroOverlay} />

          {/* Nav */}
          <View style={styles.heroNav}>
            <TouchableOpacity onPress={() => router.back()} style={styles.heroBtn} activeOpacity={0.8}>
              <ArrowLeft color="#fff" size={22} strokeWidth={2} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.heroBtn} activeOpacity={0.8}>
              <Share2 color="#fff" size={20} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {/* Cover + title */}
          <View style={styles.heroContent}>
            <View style={styles.coverThumb} />
            <Text style={styles.heroTitle}>{book.title}</Text>
            <Text style={styles.heroAuthor}>{book.author}</Text>
          </View>
        </View>

        <View style={styles.body}>

          {/* Status Selector */}
          <View style={styles.statusSelector}>
            {(['to_read', 'reading', 'done'] as BookStatus[]).map(s => (
              <TouchableOpacity
                key={s}
                onPress={() => setStatus(s)}
                style={[styles.statusBtn, status === s && styles.statusBtnActive]}
                activeOpacity={0.8}
              >
                <Text style={[styles.statusBtnText, status === s && styles.statusBtnTextActive]}>
                  {STATUS_LABELS[s]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Progress Ring */}
          <View style={styles.progressSection}>
            <ProgressRing
              current={pct}
              total={100}
              size={160}
              strokeWidth={10}
              centerLabel={`${pct}%`}
              subLabel={`${book.currentPage} / ${book.totalPages} pages`}
              color={Colors.primary}
            />

            {/* Star Rating */}
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map(n => (
                <TouchableOpacity key={n} onPress={() => setRating(n)} activeOpacity={0.7}>
                  <Star
                    color={Colors.saffron}
                    size={28}
                    strokeWidth={1.75}
                    fill={n <= rating ? Colors.saffron : 'transparent'}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Page Input */}
          <View style={styles.pageInputRow}>
            <View style={styles.pageInputWrap}>
              <Text style={styles.pageInputLabel}>Page actuelle</Text>
              <TextInput
                style={styles.pageInput}
                value={pageInput}
                onChangeText={setPageInput}
                keyboardType="number-pad"
                placeholder="142"
                placeholderTextColor={Colors.outline}
              />
            </View>
            <TouchableOpacity style={styles.updateBtn} activeOpacity={0.85}>
              <Text style={styles.updateBtnText}>Mettre à jour</Text>
            </TouchableOpacity>
          </View>

          {/* Timer */}
          <View style={styles.timerCard}>
            <Text style={styles.timerLabel}>Session de lecture</Text>
            <Text style={styles.timerDisplay}>00:00:00</Text>
            <View style={styles.timerButtons}>
              <TouchableOpacity style={[styles.timerBtn, { backgroundColor: Colors.saffron }]} activeOpacity={0.8}>
                <Pause color="#fff" size={24} strokeWidth={2} fill="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.timerBtnLg, { backgroundColor: Colors.mint }]} activeOpacity={0.8}>
                <Play color="#fff" size={28} strokeWidth={2} fill="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.timerBtn, { backgroundColor: Colors.terracotta }]} activeOpacity={0.8}>
                <Square color="#fff" size={22} strokeWidth={2} fill="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Counter Pills */}
          <View style={styles.counterRow}>
            <View style={styles.counterPill}>
              <BookOpen color={Colors.terracotta} size={14} strokeWidth={1.75} />
              <Text style={styles.counterText}>0 pages cette session</Text>
            </View>
            <View style={styles.counterPill}>
              <Clock color={Colors.majorelle} size={14} strokeWidth={1.75} />
              <Text style={styles.counterText}>0 min lus</Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.sand },
  scroll: { flex: 1 },

  // Hero
  hero: {
    height: 280,
    overflow: 'hidden',
    position: 'relative',
  },
  heroBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.primaryContainer,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.primary,
    opacity: 0.75,
  },
  heroNav: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.md,
    zIndex: 10,
  },
  heroBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingBottom: Spacing.base,
  },
  coverThumb: {
    width: 100,
    height: 140,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surfaceVariant,
    marginBottom: Spacing.sm,
    transform: [{ translateY: -16 }],
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  heroTitle: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.headlineLg,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    paddingHorizontal: Spacing.xl,
  },
  heroAuthor: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.bodyMd,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },

  // Body
  body: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
    paddingBottom: 40,
    gap: Spacing.huge,
  },

  // Status
  statusSelector: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.card,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '4D',
  },
  statusBtn: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: Radius.sm,
  },
  statusBtnActive: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  statusBtnText: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    fontWeight: '500',
    color: Colors.onSurfaceVariant,
  },
  statusBtnTextActive: {
    color: Colors.onPrimary,
    fontWeight: '700',
  },

  // Progress
  progressSection: {
    alignItems: 'center',
    gap: Spacing.base,
  },
  stars: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },

  // Page input
  pageInputRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-end',
  },
  pageInputWrap: { flex: 1 },
  pageInputLabel: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelSm,
    color: Colors.onSurfaceVariant,
    marginBottom: Spacing.xs,
    marginLeft: 2,
  },
  pageInput: {
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: Radius.card,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    fontFamily: FontFamily.heading,
    fontSize: FontSize.headlineMd,
    color: Colors.onSurface,
    borderWidth: 0,
  },
  updateBtn: {
    backgroundColor: Colors.terracotta,
    borderRadius: Radius.card,
    paddingHorizontal: Spacing.xl,
    height: 52,
    justifyContent: 'center',
    ...Shadow.card,
    shadowOpacity: 0.2,
  },
  updateBtnText: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    fontWeight: '700',
    color: '#fff',
  },

  // Timer
  timerCard: {
    backgroundColor: Colors.surfaceContainerLow,
    borderRadius: Radius.sheet,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '4D',
    ...Shadow.card,
  },
  timerLabel: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    color: Colors.onSurfaceVariant,
  },
  timerDisplay: {
    fontFamily: Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' }),
    fontSize: FontSize.headlineXl + 16,
    fontWeight: '500',
    color: Colors.primary,
    letterSpacing: 4,
  },
  timerButtons: {
    flexDirection: 'row',
    gap: Spacing.xl,
    alignItems: 'center',
  },
  timerBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
    shadowOpacity: 0.25,
  },
  timerBtnLg: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -4,
    ...Shadow.card,
    shadowOpacity: 0.3,
  },

  // Counter
  counterRow: {
    flexDirection: 'row',
    gap: Spacing.base,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  counterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.outlineVariant + '80',
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    ...Shadow.card,
  },
  counterText: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    fontWeight: '500',
    color: Colors.onSurfaceVariant,
  },
});
