import React from 'react';
import {
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Text,
} from 'react-native';
import { colors, typography, padding, borderRadius, shadows } from '../theme';

interface CategoryChipsProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

/**
 * Category Chips - Horizontal scrollable filter by category
 */
export const CategoryChips: React.FC<CategoryChipsProps> = ({
  categories,
  selected,
  onSelect,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      scrollEventThrottle={16}
    >
      {/* "Todos" chip */}
      <TouchableOpacity
        style={[
          styles.chip,
          selected === 'Todos' && styles.chipSelected,
        ]}
        onPress={() => onSelect('Todos')}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.chipText,
            selected === 'Todos' && styles.chipTextSelected,
          ]}
        >
          Todos
        </Text>
      </TouchableOpacity>

      {/* Category chips */}
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          style={[
            styles.chip,
            selected === category && styles.chipSelected,
          ]}
          onPress={() => onSelect(category)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.chipText,
              selected === category && styles.chipTextSelected,
            ]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: padding.lg,
    paddingVertical: padding.sm,
    gap: padding.sm,
    backgroundColor: colors.surface,
  },
  chip: {
    paddingHorizontal: padding.lg,
    paddingVertical: padding.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.gray300,
    backgroundColor: colors.white,
    ...shadows.sm,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  chipTextSelected: {
    color: colors.white,
  },
});
