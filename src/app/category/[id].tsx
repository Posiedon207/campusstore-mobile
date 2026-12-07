import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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
              <View style={styles.countPill}>
                <Text style={styles.countText}>
                  {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
                </Text>
              </View>
            </View>
            <Text style={styles.subtitle}>Collect at Counter 2, Student Centre.</Text>
          </View>

          {categoryProducts.length === 0 && (
            <Text style={styles.body}>No products on this shelf yet.</Text>
          )}

          <View style={styles.grid}>
            {categoryProducts.map((product) => (
              <View key={product.id} style={styles.gridCell}>
                <ProductCard product={product} onAdd={handleAdd} />
              </View>
            ))}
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.lg,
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
