import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, FontSize, Radius, Spacing, TabBarSpace } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        {/* Header: app identity, campus location and search */}
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Text style={styles.appName}>
              Campus<Text style={styles.appNameAccent}>Store</Text>
            </Text>
            <View style={styles.locationPill}>
              <Text style={styles.locationPillText}>North Campus</Text>
            </View>
          </View>
          <Text style={styles.tagline}>Ready for your next class?</Text>
          <Text style={styles.location}>Student Centre, Ground Floor · Open till 8 pm</Text>

          <Text style={styles.searchLabel}>What do you need today?</Text>
          <View style={styles.searchBox}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search notebooks, snacks, bottles..."
              placeholderTextColor={Colors.inkSoft}
              accessibilityLabel="Search CampusStore"
            />
          </View>
        </View>

        <View style={styles.body}>
          {/* Quick store facts in one row */}
          <View style={styles.infoRow}>
            <View style={styles.infoCell}>
              <Text style={styles.infoLabel}>Hours</Text>
              <Text style={styles.infoValue}>9 am – 8 pm</Text>
            </View>
            <View style={styles.infoCell}>
              <Text style={styles.infoLabel}>Days</Text>
              <Text style={styles.infoValue}>Mon – Sat</Text>
            </View>
            <View style={styles.infoCell}>
              <Text style={styles.infoLabel}>Pickup</Text>
              <Text style={styles.infoValue}>Counter 2</Text>
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
          </View>
          <Text style={styles.intro}>
            From first-lecture stationery to late-night snacks — here is what the shelves hold.
          </Text>

          {/* Text-only previews of the shelves — real category cards come in Assignment 2 */}
          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>Stationery & study gear</Text>
            <Text style={styles.noteText}>Notebooks, pens, calculators and desk lamps.</Text>
          </View>
          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>Snacks, bottles & mugs</Text>
            <Text style={styles.noteText}>Quick bites and refills between lectures.</Text>
          </View>
          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>Room essentials</Text>
            <Text style={styles.noteText}>Small things that make a hostel room work.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.ink, // colours the area behind the status bar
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
  titleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap', // pill drops to the next line on very narrow phones
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  appName: {
    fontSize: FontSize.display,
    fontWeight: '800',
    color: Colors.paper,
    letterSpacing: -0.5,
  },
  appNameAccent: {
    color: Colors.highlight,
  },
  locationPill: {
    backgroundColor: Colors.highlight,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  locationPillText: {
    fontSize: FontSize.caption,
    fontWeight: '800',
    color: Colors.ink,
  },
  tagline: {
    marginTop: Spacing.xs,
    fontSize: FontSize.title,
    fontWeight: '600',
    color: Colors.paper,
  },
  location: {
    fontSize: FontSize.caption,
    color: Colors.inkFaint,
  },
  searchLabel: {
    marginTop: Spacing.lg,
    fontSize: FontSize.caption,
    fontWeight: '800',
    color: Colors.inkFaint,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  searchBox: {
    marginTop: Spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
  },
  searchInput: {
    flex: 1,
    minHeight: 48,
    borderRadius: Radius.md, // keeps the focus ring rounded too
    paddingHorizontal: Spacing.md,
    fontSize: FontSize.bodyLg,
    color: Colors.ink,
  },
  body: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
  },
  infoCell: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  infoLabel: {
    fontSize: FontSize.caption,
    fontWeight: '700',
    color: Colors.inkSoft,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  infoValue: {
    fontSize: FontSize.body,
    fontWeight: '800',
    color: Colors.ink,
  },
  sectionHeader: {
    marginTop: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    borderLeftWidth: 4,
    borderLeftColor: Colors.margin,
    paddingLeft: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.ink,
  },
  noteCard: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.line,
    borderLeftWidth: 4,
    borderLeftColor: Colors.highlight,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    gap: Spacing.xs,
  },
  noteTitle: {
    fontSize: FontSize.bodyLg,
    fontWeight: '800',
    color: Colors.ink,
  },
  noteText: {
    fontSize: FontSize.body,
    color: Colors.inkSoft,
  },
  intro: {
    fontSize: FontSize.body,
    lineHeight: 21,
    color: Colors.inkSoft,
  },
});
