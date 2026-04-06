import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { Product } from '../types';

interface CardProps extends TouchableOpacityProps {
  product: Product;
  onPress?: () => void;
}

/**
 * Reusable Product Card Component
 */
export const Card: React.FC<CardProps> = ({ product, onPress, ...props }) => {
  const inStock = product.quantidade > 0;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
      {...props}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.name} numberOfLines={1}>
            {product.name}
          </Text>
          <Text style={styles.category}>{product.categoria}</Text>
        </View>
        <View
          style={[
            styles.badge,
            inStock ? styles.badgeInStock : styles.badgeOutOfStock,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              inStock ? styles.badgeTextInStock : styles.badgeTextOutOfStock,
            ]}
          >
            {inStock ? 'Em estoque' : 'Fora de estoque'}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.price}>R$ {product.preco.toFixed(2)}</Text>
        <Text style={styles.quantity}>
          {product.quantidade} {product.quantidade === 1 ? 'unidade' : 'unidades'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeInStock: {
    backgroundColor: '#E8F5E9',
  },
  badgeOutOfStock: {
    backgroundColor: '#FFEBEE',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  badgeTextInStock: {
    color: '#2E7D32',
  },
  badgeTextOutOfStock: {
    color: '#C62828',
  },
  description: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#007AFF',
  },
  quantity: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
});
