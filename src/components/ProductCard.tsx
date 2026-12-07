import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { BlockShadow, Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

// One reusable card for any product. ADD hands the product back to the screen through onAdd.
export default function ProductCard({ product, onAdd }: ProductCardProps) {
  // Optional polish: show the first letter if the remote image fails to load.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View style={styles.fallback}>
          <Text style={styles.fallbackLetter}>{product.name[0]}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={product.name}
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.quantityChip}>
          <Text style={styles.quantity}>{product.quantity}</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            onPress={() => onAdd(product)}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}>
            <Text style={styles.addText}>+ ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.ink,
    borderRadius: Radius.md,
    overflow: 'hidden',
    boxShadow: BlockShadow,
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: Colors.paperDeep,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.ink,
  },
  fallback: {
    height: 120,
    backgroundColor: Colors.paperDeep,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.ink,
  },
  fallbackLetter: {
    fontSize: FontSize.display,
    fontWeight: '800',
    color: Colors.inkSoft,
  },
  body: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  name: {
    fontSize: FontSize.body,
    fontWeight: '800',
    color: Colors.ink,
    lineHeight: 19,
    minHeight: 38, // always room for 2 lines, so cards in a row line up
  },
  quantityChip: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.paperDeep,
    borderRadius: Radius.pill,
    paddingVertical: 2,
    paddingHorizontal: Spacing.sm,
  },
  quantity: {
    fontSize: FontSize.caption,
    fontWeight: '600',
    color: Colors.inkSoft,
  },
  footer: {
    marginTop: Spacing.xs,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: FontSize.bodyLg,
    fontWeight: '800',
    color: Colors.ink,
    backgroundColor: Colors.highlight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  addButton: {
    minHeight: 36,
    justifyContent: 'center',
    backgroundColor: Colors.ink,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
  },
  addButtonPressed: {
    backgroundColor: Colors.inkSoft,
  },
  addText: {
    fontSize: FontSize.caption,
    fontWeight: '800',
    color: Colors.paper,
  },
});
