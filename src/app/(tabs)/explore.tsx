import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BlockShadow, Colors, FontSize, Radius, Spacing, TabBarSpace } from '@/constants/theme';

type InfoCardProps = {
  label: string;
  value: string;
};

// Small reusable card for one piece of store information.
function InfoCard({ label, value }: InfoCardProps) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="light" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>How the campus store works</Text>
        </View>

        <View style={styles.body}>
          <InfoCard label="Store hours" value="Mon–Sat, 9 am – 8 pm" />
          <InfoCard label="Where" value="Student Centre, Ground Floor" />
          <InfoCard label="Good to know" value="Browsing only for now — ordering comes later" />

          {/* A sticky note, slightly tilted like it was stuck on by hand */}
          <View style={styles.stickyNote}>
            <Text style={styles.stickyTitle}>How it works</Text>
            <View style={styles.stickyLine}>
              <Text style={styles.stickyNumber}>1</Text>
              <Text style={styles.stickyText}>Pick a category on Home</Text>
            </View>
            <View style={styles.stickyLine}>
              <Text style={styles.stickyNumber}>2</Text>
              <Text style={styles.stickyText}>Browse the shelf</Text>
            </View>
            <View style={styles.stickyLine}>
              <Text style={styles.stickyNumber}>3</Text>
              <Text style={styles.stickyText}>Collect at Counter 2</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.ink,
  },
  scroll: {
    backgroundColor: Colors.paper,
  },
  content: {
    paddingBottom: TabBarSpace,
  },
  header: {
    backgroundColor: Colors.ink,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: Radius.lg,
    borderBottomRightRadius: Radius.lg,
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.display,
    fontWeight: '800',
    color: Colors.paper,
  },
  subtitle: {
    fontSize: FontSize.bodyLg,
    color: Colors.inkFaint,
  },
  body: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  infoCard: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.line,
    borderLeftWidth: 4,
    borderLeftColor: Colors.margin,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    gap: Spacing.xs,
  },
  infoLabel: {
    fontSize: FontSize.caption,
    fontWeight: '800',
    color: Colors.inkSoft,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  infoValue: {
    fontSize: FontSize.bodyLg,
    fontWeight: '600',
    color: Colors.ink,
  },
  stickyNote: {
    marginTop: Spacing.md,
    marginHorizontal: Spacing.sm,
    backgroundColor: Colors.highlight,
    borderWidth: 1.5,
    borderColor: Colors.ink,
    borderRadius: Radius.sm,
    padding: Spacing.lg,
    gap: Spacing.sm,
    boxShadow: BlockShadow,
    transform: [{ rotate: '-1.5deg' }],
  },
  stickyTitle: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.ink,
  },
  stickyLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: Colors.ink,
  },
  stickyNumber: {
    width: 24,
    height: 24,
    borderRadius: Radius.pill,
    backgroundColor: Colors.ink,
    color: Colors.highlight,
    fontSize: FontSize.caption,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 24,
    overflow: 'hidden',
  },
  stickyText: {
    fontSize: FontSize.bodyLg,
    fontWeight: '600',
    color: Colors.ink,
  },
});
