import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../types';
import { colors, typography, padding, borderRadius, shadows } from '../theme';

interface CardProps extends TouchableOpacityProps {
  product: Product;
  onPress?: () => void;
  variant?: 'list' | 'grid';
}

/**
 * Reusable Product Card Component
 */
export const Card: React.FC<CardProps> = ({ product, onPress, variant = 'list', ...props }) => {
  const inStock = product.quantidade > 0;
  const isLowStock = product.quantidade > 0 && product.quantidade < 5;

  if (variant === 'grid') {
    return (
      <TouchableOpacity
        style={styles.cardGrid}
        onPress={onPress}
        activeOpacity={0.85}
        {...props}
      >
        <View
          style={[
            styles.gridHeader,
            !inStock && styles.gridHeaderOutOfStock,
          ]}
        >
          <Text style={styles.gridName} numberOfLines={2}>
            {product.name}
          </Text>
        </View>

        <View style={styles.gridContent}>
          <Text style={styles.gridCategory} numberOfLines={1}>
            {product.categoria}
          </Text>
          <Text style={styles.gridPrice}>R$ {product.preco.toFixed(2)}</Text>
          <View style={styles.gridQuantity}>
            <Ionicons
              name={
                isLowStock
                  ? 'alert-circle'
                  : inStock
                  ? 'checkmark-circle'
                  : 'close-circle'
              }
              size={14}
              color={
                isLowStock
                  ? colors.warning
                  : inStock
                  ? colors.success
                  : colors.error
              }
            />
            <Text
              style={[
                styles.gridQuantityText,
                isLowStock && styles.gridQuantityTextLowStock,
                !inStock && styles.gridQuantityTextOutOfStock,
              ]}
            >
              {product.quantidade}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
      {...props}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <View style={styles.categoryWrapper}>
            <Ionicons name="pricetag" size={12} color={colors.textTertiary} />
            <Text style={styles.category}>{product.categoria}</Text>
          </View>
        </View>
        <View
          style={[
            styles.badge,
            inStock && !isLowStock && styles.badgeInStock,
            isLowStock && styles.badgeLowStock,
            !inStock && styles.badgeOutOfStock,
          ]}
        >
          <Ionicons
            name={inStock ? 'checkmark-circle' : 'close-circle'}
            size={14}
            color={isLowStock ? colors.warning : (inStock ? colors.success : colors.error)}
            style={styles.badgeIcon}
          />
          <Text
            style={[
              styles.badgeText,
              inStock && !isLowStock && styles.badgeTextInStock,
              isLowStock && styles.badgeTextLowStock,
              !inStock && styles.badgeTextOutOfStock,
            ]}
            numberOfLines={1}
          >
            {isLowStock ? 'Baixo estoque' : (inStock ? 'Em estoque' : 'Fora de estoque')}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <View style={styles.priceSection}>
          <Text style={styles.priceLabel}>Preço</Text>
          <Text style={styles.price}>R$ {product.preco.toFixed(2)}</Text>
        </View>
        <View style={styles.dividerVertical} />
        <View style={styles.quantitySection}>
          <Text style={styles.quantityLabel}>Quantidade</Text>
          <Text style={styles.quantity}>
            {product.quantidade}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: padding.lg,
    marginHorizontal: padding.lg,
    marginVertical: padding.sm,
    ...shadows.md,
  },
  cardGrid: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
    flex: 1,
    marginBottom: padding.lg,
  },
  gridHeader: {
    backgroundColor: colors.primary,
    paddingVertical: padding.lg,
    paddingHorizontal: padding.base,
    minHeight: 80,
    justifyContent: 'center',
  },
  gridHeaderOutOfStock: {
    backgroundColor: colors.gray300,
  },
  gridName: {
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
    color: colors.white,
  },
  gridContent: {
    padding: padding.base,
    gap: padding.sm,
  },
  gridCategory: {
    fontSize: typography.fontSize.xs,
    color: colors.textTertiary,
    fontWeight: '500',
  },
  gridPrice: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
    color: colors.primary,
    marginVertical: padding.sm,
  },
  gridQuantity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  gridQuantityText: {
    fontSize: typography.fontSize.xs,
    color: colors.success,
    fontWeight: '600',
  },
  gridQuantityTextLowStock: {
    color: colors.warning,
  },
  gridQuantityTextOutOfStock: {
    color: colors.error,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: padding.lg,
  },
  titleContainer: {
    flex: 1,
    marginRight: padding.base,
  },
  name: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: padding.sm,
  },
  categoryWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  category: {
    fontSize: typography.fontSize.xs,
    color: colors.textTertiary,
    fontWeight: '500',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: padding.sm,
    paddingVertical: padding.sm,
    borderRadius: borderRadius.full,
    gap: 4,
    minWidth: 120,
  },
  badgeIcon: {
    marginRight: 2,
  },
  badgeInStock: {
    backgroundColor: colors.successLight,
  },
  badgeLowStock: {
    backgroundColor: colors.warningLight,
  },
  badgeOutOfStock: {
    backgroundColor: colors.errorLight,
  },
  badgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: '600',
    flex: 1,
  },
  badgeTextInStock: {
    color: colors.success,
  },
  badgeTextLowStock: {
    color: colors.warning,
  },
  badgeTextOutOfStock: {
    color: colors.error,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginBottom: padding.base,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceSection: {
    flex: 1,
  },
  quantitySection: {
    flex: 1,
  },
  priceLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.textTertiary,
    fontWeight: '600',
    marginBottom: 4,
  },
  price: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
    color: colors.primary,
  },
  quantityLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.textTertiary,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'right',
  },
  quantity: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'right',
  },
  dividerVertical: {
    width: 1,
    height: 40,
    backgroundColor: colors.divider,
    marginHorizontal: padding.base,
  },
});
