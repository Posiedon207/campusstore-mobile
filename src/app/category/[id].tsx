import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BlockShadow, Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';

// One dynamic screen for every category: /category/stationery, /category/snacks, ...
export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // find returns the matching category, or undefined for an unknown id like "999".
  const category = categories.find((item) => item.id === id);

  // Go back if there is a previous screen, otherwise (e.g. opened from a link) go Home.
  const goBackOrHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <StatusBar style="dark" />
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView contentContainerStyle={styles.listContent}>
          <View style={styles.header}>
            <Image
              source={{ uri: category.image }}
              style={styles.cover}
              resizeMode="cover"
              accessibilityLabel={category.name}
            />
            <View style={styles.titleRow}>
              <Text style={styles.title}>{category.name}</Text>
            </View>
          </View>

          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderTag}>NEXT UPDATE</Text>
            <Text style={styles.body}>Products for this shelf are coming next.</Text>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
          <View style={styles.notFoundBadge}>
            <Text style={styles.notFoundBadgeText}>?</Text>
          </View>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={[styles.body, styles.centered]}>
            There is no shelf called “{id}” in CampusStore. It may have been moved or the link is wrong.
          </Text>
          <Pressable
            onPress={goBackOrHome}
            accessibilityRole="button"
            style={({ pressed }) => [styles.homeButton, pressed && styles.buttonPressed]}>
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  listContent: {
    padding: Spacing.lg,
    flexGrow: 1,
  },
  header: {
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  cover: {
    width: '100%',
    height: 140,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.ink,
    backgroundColor: Colors.paperDeep,
    boxShadow: BlockShadow,
  },
  titleRow: {
    marginTop: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: Colors.margin,
    paddingLeft: Spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: FontSize.heading,
    fontWeight: '800',
    color: Colors.ink,
  },
  placeholderCard: {
    alignItems: 'flex-start',
    gap: Spacing.sm,
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.inkSoft,
    borderRadius: Radius.md,
    padding: Spacing.xl,
  },
  placeholderTag: {
    fontSize: FontSize.caption,
    fontWeight: '800',
    letterSpacing: 1,
    color: Colors.ink,
    backgroundColor: Colors.highlight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 21,
    color: Colors.inkSoft,
  },
  centered: {
    textAlign: 'center',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    padding: Spacing.xl,
  },
  notFoundBadge: {
    width: 88,
    height: 88,
    borderRadius: Radius.pill,
    borderWidth: 3,
    borderColor: Colors.margin,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  notFoundBadgeText: {
    fontSize: 44,
    fontWeight: '800',
    color: Colors.margin,
  },
  notFoundTitle: {
    fontSize: FontSize.heading,
    fontWeight: '800',
    color: Colors.margin,
  },
  homeButton: {
    marginTop: Spacing.sm,
    minHeight: 48,
    justifyContent: 'center',
    backgroundColor: Colors.ink,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.xl,
  },
  homeButtonText: {
    fontSize: FontSize.bodyLg,
    fontWeight: '800',
    color: Colors.paper,
  },
});
