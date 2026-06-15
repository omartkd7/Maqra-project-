import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Bell, Plus, Search } from 'lucide-react-native';
import { Colors, Spacing, Radius, FontSize, FontFamily, Shadow } from '@/constants/theme';
import ZelligePattern from '@/components/ui/ZelligePattern';
import ProgressRing from '@/components/ui/ProgressRing';
import StatCard from '@/components/ui/StatCard';
import FilterChip from '@/components/ui/FilterChip';
import BookCard from '@/components/ui/BookCard';
import { Book } from '@/types';

const FILTERS = ['Tous', 'À lire', 'En cours', 'Terminé', 'ع', 'FR', 'ⵣ'];

const SAMPLE_BOOKS: Book[] = [
  {
    id: '1',
    title: 'Le Pain Nu',
    author: 'Mohamed Choukri',
    language: 'ar',
    totalPages: 250,
    currentPage: 142,
    status: 'reading',
    rating: 4,
    createdAt: Date.now(),
  },
  {
    id: '2',
    title: "L'Étranger",
    author: 'Albert Camus',
    language: 'fr',
    totalPages: 184,
    currentPage: 184,
    status: 'done',
    rating: 5,
    createdAt: Date.now(),
  },
  {
    id: '3',
    title: 'Mille ans, un jour',
    author: 'Tahar Ben Jelloun',
    language: 'fr',
    totalPages: 320,
    currentPage: 0,
    status: 'to_read',
    rating: 0,
    createdAt: Date.now(),
  },
];

export default function LibraryScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [search, setSearch] = useState('');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <ZelligePattern cols={7} rows={3} />
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.greeting}>
                {'السلام عليكم، '}
                <Text style={styles.greetingName}>Mohamed</Text>
              </Text>
              <Text style={styles.subGreeting}>Prêt pour votre lecture quotidienne ?</Text>
            </View>
            <TouchableOpacity style={styles.bellBtn} activeOpacity={0.8}>
              <Bell color={Colors.inkSoft} size={22} strokeWidth={1.75} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.content}>

          {/* Goal Card */}
          <View style={styles.goalCard}>
            <ProgressRing
              current={7}
              total={24}
              size={96}
              subLabel="/ 24"
            />
            <View style={styles.goalText}>
              <Text style={styles.goalTitle}>Objectif 2026</Text>
              <Text style={styles.goalSub}>
                Continuez ainsi ! Plus que 17 livres pour atteindre votre but.
              </Text>
            </View>
          </View>

          {/* Stat Row */}
          <View style={styles.statRow}>
            <StatCard value="12" label="Total" />
            <StatCard value="4.2k" label="Pages lues" />
            <StatCard value="3" label="Ce mois" />
          </View>

          {/* Search */}
          <View style={styles.searchBox}>
            <Search color={Colors.outline} size={18} strokeWidth={1.75} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher un livre..."
              placeholderTextColor={Colors.outline}
              value={search}
              onChangeText={setSearch}
            />
          </View>

          {/* Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filters}
          >
            {FILTERS.map(f => (
              <FilterChip
                key={f}
                label={f}
                active={activeFilter === f}
                onPress={() => setActiveFilter(f)}
              />
            ))}
          </ScrollView>

          {/* Book List */}
          <View style={styles.bookList}>
            {SAMPLE_BOOKS.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onPress={() => router.push(`/book/${book.id}`)}
              />
            ))}
          </View>

        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
        <Plus color={Colors.onPrimary} size={28} strokeWidth={2} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.sand,
  },
  scroll: {
    flex: 1,
  },

  // Header
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.headlineLg,
    color: Colors.onSurface,
    fontWeight: '700',
  },
  greetingName: {
    fontFamily: FontFamily.heading,
    fontWeight: '400',
  },
  subGreeting: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Content
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 120,
    gap: Spacing.xl,
  },

  // Goal Card
  goalCard: {
    backgroundColor: Colors.clay,
    borderRadius: Radius.card,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadow.card,
  },
  goalText: {
    flex: 1,
    marginLeft: Spacing.base,
  },
  goalTitle: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.headlineMd,
    fontWeight: '500',
    color: Colors.onSurface,
  },
  goalSub: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.bodyMd,
    color: Colors.onSurfaceVariant,
    marginTop: Spacing.xs,
    lineHeight: 20,
  },

  statRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },

  // Search
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.sand,
    borderWidth: 1,
    borderColor: Colors.zelligeLine,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.body,
    fontSize: FontSize.bodyMd,
    color: Colors.onSurface,
    padding: 0,
  },

  filters: {
    gap: Spacing.sm,
    paddingRight: Spacing.base,
  },

  bookList: {
    gap: Spacing.md,
  },

  // FAB
  fab: {
    position: 'absolute',
    bottom: 80,
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.terracotta,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
});
