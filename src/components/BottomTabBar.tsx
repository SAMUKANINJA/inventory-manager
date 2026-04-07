import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, padding, borderRadius, shadows } from '../theme';

interface BottomTabBarProps {
  activeTab: 'items' | 'inventory' | 'orders' | 'transfer' | 'settings';
  onTabPress?: (tab: string) => void;
}

const TABS = [
  { id: 'items' as const, label: 'Itens', icon: 'grid' as const },
  { id: 'inventory' as const, label: 'Inventário', icon: 'cube' as const },
  { id: 'orders' as const, label: 'Pedidos', icon: 'receipt' as const },
  { id: 'transfer' as const, label: 'Transferir', icon: 'swap-horizontal' as const },
  { id: 'settings' as const, label: 'Configurações', icon: 'settings' as const },
];

/**
 * Bottom Tab Bar - Navigation bar with 5 tabs
 */
export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onTabPress,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, padding.sm) },
      ]}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={[
              styles.tab,
              isActive && styles.tabActive,
            ]}
            onPress={() => onTabPress?.(tab.id)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={tab.icon}
              size={24}
              color={isActive ? colors.primary : colors.textTertiary}
            />
            <Text
              style={[
                styles.label,
                isActive && styles.labelActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: padding.sm,
    paddingHorizontal: padding.sm,
    gap: padding.sm,
    ...shadows.lg,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: padding.base,
    borderRadius: borderRadius.md,
  },
  tabActive: {
    backgroundColor: 'rgba(0, 102, 255, 0.08)',
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textTertiary,
    marginTop: 4,
  },
  labelActive: {
    color: colors.primary,
  },
});
