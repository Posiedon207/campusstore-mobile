import { Tabs, TabList, TabTrigger, TabSlot, TabTriggerSlotProps } from 'expo-router/ui';
import { Image, ImageSourcePropType, Pressable, StyleSheet, Text } from 'react-native';

import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

// Web tab bar: same two tabs as the native one, drawn as a bottom bar.
export default function AppTabs() {
  return (
    <Tabs style={styles.tabs}>
      <TabSlot style={styles.slot} />
      <TabList style={styles.tabList}>
        <TabTrigger name="home" href="/" asChild>
          <TabButton icon={require('@/assets/images/tabIcons/home.png')}>Home</TabButton>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" asChild>
          <TabButton icon={require('@/assets/images/tabIcons/explore.png')}>Explore</TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = TabTriggerSlotProps & {
  icon: ImageSourcePropType;
};

function TabButton({ children, isFocused, onPress, icon }: TabButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      style={[styles.tabButton, isFocused && styles.tabButtonFocused]}>
      <Image
        source={icon}
        style={[styles.tabIcon, { tintColor: isFocused ? Colors.ink : Colors.inkFaint }]}
      />
      <Text style={[styles.tabLabel, isFocused && styles.tabLabelFocused]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  slot: {
    flex: 1,
  },
  tabList: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.ink,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    minHeight: 48,
    borderRadius: Radius.pill,
  },
  tabButtonFocused: {
    backgroundColor: Colors.highlight,
  },
  tabIcon: {
    width: 20,
    height: 20,
  },
  tabLabel: {
    fontSize: FontSize.body,
    fontWeight: '600',
    color: Colors.inkFaint,
  },
  tabLabelFocused: {
    color: Colors.ink,
    fontWeight: '800',
  },
});
