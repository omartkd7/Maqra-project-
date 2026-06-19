import {
  Colors,
  FontFamily,
  FontSize,
  Radius,
  Spacing,
} from "@/constants/theme";
import { Camera, Clock, Flame } from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Rect, Text as SvgText } from "react-native-svg";

const MONTHS = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun"];
const MONTHLY_DATA = [2, 3, 5, 8, 4, 6];
const MAX_VAL = Math.max(...MONTHLY_DATA);

const SESSIONS = [
  {
    id: "1",
    title: "Le Prophète",
    date: "Hier",
    duration: "45 min",
    pages: 15,
  },
  {
    id: "2",
    title: "Al-Muqaddima",
    date: "Il y a 2 jours",
    duration: "1h 20m",
    pages: 32,
  },
  {
    id: "3",
    title: "Le Pain Nu",
    date: "Il y a 3 jours",
    duration: "32 min",
    pages: 18,
  },
];

type Lang = "AR" | "FR" | "ⵣ";

export default function ProfileScreen() {
  const [lang, setLang] = useState<Lang>("FR");

  const BAR_HEIGHT = 120;

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Profile */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar} />
            <TouchableOpacity style={styles.cameraBtn} activeOpacity={0.8}>
              <Camera color={Colors.onPrimary} size={14} strokeWidth={2} />
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>Mohamed Harbouli</Text>
          <Text style={styles.since}>Membre depuis juin 2026</Text>
        </View>

        {/* Stat Grid */}
        <View style={styles.statGrid}>
          <View style={styles.statCell}>
            <Text style={styles.statLabel}>Livres lus</Text>
            <View style={styles.statValueRow}>
              <Text style={styles.statValue}>24</Text>
              <Text style={styles.statUnit}>volumes</Text>
            </View>
          </View>
          <View style={styles.statCell}>
            <Text style={styles.statLabel}>Pages totales</Text>
            <Text style={styles.statValue}>8 432</Text>
          </View>
          <View style={styles.statCell}>
            <Text style={styles.statLabel}>Temps total</Text>
            <Text style={styles.statValue}>12h 34m</Text>
          </View>
          <View style={styles.statCell}>
            <Text style={styles.statLabel}>Série</Text>
            <View style={styles.statValueRow}>
              <Text style={styles.statValue}>7 jours</Text>
              <Flame color={Colors.saffron} size={20} fill={Colors.saffron} />
            </View>
          </View>
        </View>

        {/* Bar Chart */}
        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>Livres terminés par mois</Text>
          <Svg
            width="100%"
            height={BAR_HEIGHT + 32}
            viewBox={`0 0 ${MONTHS.length * 48} ${BAR_HEIGHT + 32}`}
          >
            {MONTHS.map((month, i) => {
              const barH =
                MAX_VAL > 0 ? (MONTHLY_DATA[i] / MAX_VAL) * BAR_HEIGHT : 0;
              const x = i * 48 + 8;
              const y = BAR_HEIGHT - barH;
              const isLast = i === MONTHS.length - 1;
              return (
                <React.Fragment key={month}>
                  {/* Track */}
                  <Rect
                    x={x}
                    y={0}
                    width={32}
                    height={BAR_HEIGHT}
                    rx={4}
                    fill={Colors.terracotta}
                    opacity={0.15}
                  />
                  {/* Fill */}
                  <Rect
                    x={x}
                    y={y}
                    width={32}
                    height={barH}
                    rx={4}
                    fill={Colors.terracotta}
                  />
                  {/* Label */}
                  <SvgText
                    x={x + 16}
                    y={BAR_HEIGHT + 20}
                    textAnchor="middle"
                    fontSize={10}
                    fontWeight={isLast ? "700" : "400"}
                    fill={isLast ? Colors.majorelle : Colors.outline}
                  >
                    {month}
                  </SvgText>
                </React.Fragment>
              );
            })}
          </Svg>
        </View>

        {/* Session History */}
        <View style={styles.historySection}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>Historique de lecture</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Tout voir</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.historyList}>
            {SESSIONS.map((s) => (
              <View key={s.id} style={styles.sessionRow}>
                <View style={styles.sessionCover} />
                <View style={styles.sessionInfo}>
                  <Text style={styles.sessionTitle} numberOfLines={1}>
                    {s.title}
                  </Text>
                  <View style={styles.sessionMeta}>
                    <Clock
                      color={Colors.inkSoft}
                      size={12}
                      strokeWidth={1.75}
                    />
                    <Text style={styles.sessionMetaText}>
                      {s.duration} · {s.date}
                    </Text>
                  </View>
                </View>
                <View style={styles.sessionPages}>
                  <Text style={styles.sessionPagesNum}>+{s.pages}</Text>
                  <Text style={styles.sessionPagesLabel}>pages</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Settings */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Paramètres</Text>

          <Text style={styles.settingsLabel}>Langue de l&apos;application</Text>
          <View style={styles.langSelector}>
            {(["AR", "FR", "ⵣ"] as Lang[]).map((l, i) => (
              <React.Fragment key={l}>
                {i > 0 && <View style={styles.langDivider} />}
                <TouchableOpacity
                  onPress={() => setLang(l)}
                  style={[styles.langBtn, lang === l && styles.langBtnActive]}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.langBtnText,
                      lang === l && styles.langBtnTextActive,
                    ]}
                  >
                    {l}
                  </Text>
                </TouchableOpacity>
              </React.Fragment>
            ))}
          </View>

          <TouchableOpacity style={styles.resetBtn} activeOpacity={0.8}>
            <Text style={styles.resetText}>Réinitialiser les données</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.sand },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
    paddingTop: Spacing.xl,
    gap: Spacing.xl,
  },

  // Profile
  profileSection: { alignItems: "center" },
  avatarWrap: { position: "relative", marginBottom: Spacing.base },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.surfaceContainerHighest,
    borderWidth: 3,
    borderColor: Colors.surfaceContainerHigh,
  },
  cameraBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.terracotta,
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.headlineLg,
    fontWeight: "700",
    color: Colors.onSurface,
  },
  since: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.bodyMd,
    color: Colors.onSurfaceVariant,
    marginTop: 2,
  },

  // Stat Grid
  statGrid: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.base },
  statCell: {
    width: "47%",
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: Radius.card,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.zelligeLine + "4D",
  },
  statLabel: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    color: Colors.onSurfaceVariant,
    marginBottom: Spacing.xs,
  },
  statValueRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: Spacing.xs,
  },
  statValue: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.headlineLg,
    fontWeight: "700",
    color: Colors.primary,
  },
  statUnit: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelSm,
    color: Colors.outline,
    marginBottom: 3,
  },

  // Chart
  chartCard: {
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: Radius.card,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.zelligeLine + "4D",
  },
  sectionTitle: {
    fontFamily: FontFamily.heading,
    fontSize: FontSize.headlineMd,
    fontWeight: "500",
    color: Colors.onSurface,
    marginBottom: Spacing.lg,
  },

  // History
  historySection: { gap: 0 },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.base,
  },
  seeAll: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    color: Colors.majorelle,
  },
  historyList: { gap: Spacing.md },
  sessionRow: {
    backgroundColor: Colors.surfaceContainer,
    borderRadius: Radius.sm,
    padding: Spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.zelligeLine + "1A",
  },
  sessionCover: {
    width: 48,
    height: 64,
    borderRadius: 4,
    backgroundColor: Colors.outlineVariant,
  },
  sessionInfo: { flex: 1 },
  sessionTitle: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.bodyMd,
    fontWeight: "600",
    color: Colors.onSurface,
  },
  sessionMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: Spacing.xs,
  },
  sessionMetaText: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelSm,
    color: Colors.onSurfaceVariant,
  },
  sessionPages: { alignItems: "flex-end" },
  sessionPagesNum: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.bodyMd,
    fontWeight: "700",
    color: Colors.terracotta,
  },
  sessionPagesLabel: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelSm,
    color: Colors.outline,
  },

  // Settings
  settingsSection: {
    borderTopWidth: 1,
    borderTopColor: Colors.zelligeLine + "4D",
    paddingTop: Spacing.xl,
    gap: Spacing.lg,
  },
  settingsLabel: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    color: Colors.onSurfaceVariant,
  },
  langSelector: {
    flexDirection: "row",
    backgroundColor: Colors.surfaceContainerHigh,
    borderRadius: Radius.card,
    borderWidth: 1,
    borderColor: Colors.zelligeLine + "33",
    padding: 4,
    alignItems: "center",
  },
  langDivider: {
    width: 1,
    height: 20,
    backgroundColor: Colors.zelligeLine + "4D",
  },
  langBtn: {
    flex: 1,
    paddingVertical: Spacing.base,
    alignItems: "center",
    borderRadius: Radius.sm,
  },
  langBtnActive: {
    backgroundColor: Colors.majorelle,
    shadowColor: Colors.majorelle,
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  langBtnText: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.labelMd,
    fontWeight: "700",
    color: Colors.onSurfaceVariant,
  },
  langBtnTextActive: { color: Colors.onPrimary },
  resetBtn: {
    borderWidth: 2,
    borderColor: Colors.error,
    borderRadius: Radius.card,
    paddingVertical: Spacing.lg,
    alignItems: "center",
  },
  resetText: {
    fontFamily: FontFamily.body,
    fontSize: FontSize.bodyMd,
    fontWeight: "700",
    color: Colors.error,
  },
});
