import { NativeTabs } from 'expo-router/native-tabs';

import { Colors } from '@/constants/theme';

// Native tab bar (iOS / Android): Home and Explore.
export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={Colors.ink}
      indicatorColor={Colors.highlight}
      labelStyle={{ default: { color: Colors.inkFaint }, selected: { color: Colors.highlight } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
