import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { BlockShadow, Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

// One dynamic screen for every category: /category/stationery, /category/snacks, ...
export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // find -> the one matching category (or undefined). filter -> every product on that shelf.
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // Placeholder only: there is no cart yet, so ADD just names the product.
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added yet — the cart is on its way.`);
  };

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
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.gridCell}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.header}>
              <Image
                source={{ uri: category.image }}
                style={styles.cover}
                resizeMode="cover"
                accessibilityLabel={category.name}
              />
              <View style={styles.titleRow}>
                <Text style={styles.title}>{category.name}</Text>
                <View style={styles.countPill}>
                  <Text style={styles.countText}>
                    {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
                  </Text>
                </View>
              </View>
              <Text style={styles.subtitle}>Collect at Counter 2, Student Centre.</Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTag}>COMING SOON</Text>
              <Text style={styles.emptyTitle}>This shelf is still empty</Text>
              <Text style={[styles.body, styles.centered]}>
                We haven&apos;t stocked {category.name} yet. Check back next week, or browse another
                shelf.
              </Text>
              <Pressable
                onPress={goBackOrHome}
                accessibilityRole="button"
                style={({ pressed }) => [styles.outlineButton, pressed && styles.buttonPressed]}>
                <Text style={styles.outlineButtonText}>Browse other shelves</Text>
              </Pressable>
            </View>
          }
        />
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
  row: {
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  gridCell: {
    width: '47%', // two product cards per row, with room for the block shadow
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
  countPill: {
    backgroundColor: Colors.highlight,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  countText: {
    fontSize: FontSize.caption,
    fontWeight: '800',
    color: Colors.ink,
  },
  subtitle: {
    fontSize: FontSize.body,
    color: Colors.inkSoft,
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 21,
    color: Colors.inkSoft,
  },
  centered: {
    textAlign: 'center',
  },
  emptyCard: {
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.inkSoft,
    borderRadius: Radius.md,
    padding: Spacing.xl,
  },
  emptyTag: {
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
  emptyTitle: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.ink,
    textAlign: 'center',
  },
  outlineButton: {
    marginTop: Spacing.sm,
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.xl,
  },
  outlineButtonText: {
    fontSize: FontSize.body,
    fontWeight: '800',
    color: Colors.ink,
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
