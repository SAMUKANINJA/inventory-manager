import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, padding, borderRadius, shadows } from '../theme';

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
}

/**
 * SearchBar Component - Search by name, price, or category
 */
export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Buscar produtos...',
  value,
  onChangeText,
  onClear,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <View style={[styles.searchInputContainer, isFocused && styles.searchInputContainerFocused]}>
        <Ionicons
          name="search"
          size={18}
          color={isFocused ? colors.primary : colors.textTertiary}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          selectionColor={colors.primary}
        />
        {value.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={onClear}
            activeOpacity={0.7}
          >
            <Ionicons name="close-circle-sharp" size={18} color={colors.primary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: padding.lg,
    paddingVertical: padding.base,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray100,
    borderRadius: borderRadius.md,
    paddingHorizontal: padding.base,
    borderWidth: 1,
    borderColor: colors.gray200,
    ...shadows.sm,
  },
  searchInputContainerFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.white,
    ...shadows.md,
  },
  searchIcon: {
    marginRight: padding.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: padding.base,
    fontSize: typography.fontSize.base,
    color: colors.textPrimary,
  },
  clearButton: {
    padding: padding.sm,
  },
});
