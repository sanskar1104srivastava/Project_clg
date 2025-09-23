/*import { Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { StatusBar, Platform } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <>
      {/* Fix for black line on Android/iOS 
      <StatusBar
        barStyle="light-content"
        backgroundColor="#DCFCE7" // same as tab bar background
      />

      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#064E3B', // dark green for active icon
          tabBarInactiveTintColor: '#A7F3D0', // light green for inactive icons
          tabBarStyle: { backgroundColor: '#DCFCE7' }, // green tab bar background
          headerShown: false,
          tabBarButton: HapticTab,
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="house.fill" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: 'Search',
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="magnifyingglass" color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}*/

import { Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { StatusBar, View, Platform } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const tabBarColor = '#DCFCE7'; // green background

  return (
    <>
      {/* Fix for black line above status bar */}
      {Platform.OS === 'android' && (
        <View style={{ height: StatusBar.currentHeight, backgroundColor: tabBarColor }} />
      )}
      <StatusBar
        translucent={Platform.OS === 'android'}
        barStyle="light-content"
        backgroundColor={tabBarColor}
      />

      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#064E3B', // dark green active icon
          tabBarInactiveTintColor: '#A7F3D0', // light green inactive icons
          tabBarStyle: { backgroundColor: tabBarColor }, // green tab bar
          headerShown: false,
          tabBarButton: HapticTab,
        }}
      >
       
        <Tabs.Screen
          name="search"
          options={{
            title: 'Search',
            tabBarIcon: ({ color }) => <IconSymbol size={28} name="magnifyingglass" color={color} />,
          }}
        />
      </Tabs>
    </>
  );
}

