import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { BlockShadow, Colors, FontSize, Radius, Spacing } from '@/constants/theme';
import { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: () => void;
};

// One reusable card for any category. The parent screen decides what a tap does.
export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  // Optional polish: if the remote image fails (e.g. offline) show the first letter instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${category.name} category`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      {imageFailed ? (
        <View style={styles.fallback}>
          <Text style={styles.fallbackLetter}>{category.name[0]}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={category.name}
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.footer}>
        <Text style={styles.name} numberOfLines={1}>
          {category.name}
        </Text>
        <Text style={styles.browse}>Browse shelf →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.ink,
    borderRadius: Radius.md,
    overflow: 'hidden',
    boxShadow: BlockShadow,
  },
  cardPressed: {
    // Looks like the card is pressed into the page.
    boxShadow: 'none',
    transform: [{ translateX: 2 }, { translateY: 2 }],
  },
  image: {
    width: '100%',
    height: 104,
    backgroundColor: Colors.paperDeep,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.ink,
  },
  fallback: {
    height: 104,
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
  footer: {
    gap: 2,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  name: {
    fontSize: FontSize.bodyLg,
    fontWeight: '800',
    color: Colors.ink,
  },
  browse: {
    fontSize: FontSize.caption,
    fontWeight: '700',
    color: Colors.inkSoft,
  },
});
