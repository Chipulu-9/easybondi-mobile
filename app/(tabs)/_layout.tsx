import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../components/theme-provider';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { useState } from 'react';
import { Redirect } from 'expo-router';
import { useAuth } from '../../context/AuthContext';

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors } = useTheme();
  return (
    <View style={[
      styles.tabBar,
      {
        backgroundColor: 'transparent', // Make the bar background transparent
        shadowColor: colors.tint,
      },
    ]}>
      <View style={[
        styles.pill,
        {
          backgroundColor: colors.tint, // Primary color for the pill
        },
      ]}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.title || route.name;
          const isFocused = state.index === index;
          const iconName =
            route.name === 'views' ? 'eye-outline' :
            route.name === '(home)' ? 'home-outline' :
            route.name === 'profile' ? 'person-outline' : 'ellipse-outline';
          const onPress = () => {
            if (!isFocused) navigation.navigate(route.name);
          };
          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              style={({ pressed }) => [
                styles.tab,
                {
                  backgroundColor: isFocused ? colors.background : 'transparent', // Active tab is white
                  borderRadius: 999,
                  shadowOpacity: isFocused ? 0.2 : 0,
                  elevation: isFocused ? 6 : 0,
                },
              ]}
            >
              <Ionicons
                name={iconName}
                size={22}
                color={isFocused ? colors.tint : colors.background} // Icon color: primary for active, white for inactive
                style={{ marginBottom: 2 }}
              />
              <Text style={{ color: isFocused ? colors.tint : colors.background, fontWeight: isFocused ? 'bold' : 'normal', fontSize: 13 }}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  const { token } = useAuth(); // <-- get auth token

  if (!token) {
    return <Redirect href="/(auth)/login" />; // send to login if not logged in
  }

  return (
    <Tabs
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="views" options={{ title: 'Views' }} />
      <Tabs.Screen name="(home)" options={{ title: 'Home' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}



const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 0,
    marginBottom: Platform.OS === 'ios' ? 64 : 32,
    marginTop: 8,
    borderRadius: 999,
    padding: 0,
    elevation: 0,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    backgroundColor: 'transparent',
  },
  pill: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderRadius: 999,
    padding: 6,
    elevation: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    backgroundColor: '#0a7ea4', // fallback
    minWidth: '90%',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    minWidth: 80,
    elevation: 0,
  },
});
