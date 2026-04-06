import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useProducts } from '../hooks/useProducts';
import { Card, Button, SearchBar, DateFilter } from '../components';
import { RootStackParamList, Product } from '../types';

type ProductsListScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ProductsList'>;
};

/**
 * Products List Screen - Display all products with pull to refresh
 */
export const ProductsListScreen: React.FC<ProductsListScreenProps> = ({
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const query = useProducts();
  const { data: products = [], isLoading, error, refetch } = query;
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState({
    startDate: null as Date | null,
    endDate: null as Date | null,
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  };

  const handleProductPress = (productId: string) => {
    navigation.navigate('ProductDetails', { productId });
  };

  /**
   * Filtra produtos por busca (nome, categoria, preço) e data
   */
  const filteredProducts = (products || []).filter((product) => {
    // Filtro de busca
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();

      // Validar e converter campos para string com fallback
      const name = (product.name || '').toString().toLowerCase();
      const categoria = (product.categoria || '').toString().toLowerCase();
      const preco = (product.preco || 0).toString();

      const matchesSearch =
        name.includes(query) ||
        categoria.includes(query) ||
        preco.includes(query);

      if (!matchesSearch) return false;
    }

    // Filtro de data
    if (dateRange.startDate || dateRange.endDate) {
      if (!product.createdAt) return false; // Ignorar se não tiver data

      const productDate = new Date(product.createdAt);

      if (dateRange.startDate && productDate < dateRange.startDate) {
        return false;
      }

      if (dateRange.endDate) {
        const endDate = new Date(dateRange.endDate);
        endDate.setHours(23, 59, 59, 999); // Incluir todo o dia final
        if (productDate > endDate) {
          return false;
        }
      }
    }

    return true;
  });

  const renderProduct = ({ item }: { item: Product }) => (
    <Card
      product={item}
      onPress={() => handleProductPress(item.id)}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>Nenhum produto encontrado</Text>
      <Text style={styles.emptyDescription}>
        Comece criando um novo produto para sua loja
      </Text>
      <Button
        title="Criar Primeiro Produto"
        onPress={() => navigation.navigate('CreateProduct')}
        containerStyle={styles.emptyButton}
      />
    </View>
  );

  if (isLoading && products.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Carregando produtos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Erro ao carregar produtos</Text>
        <Text style={styles.errorDescription}>
          {error instanceof Error ? error.message : 'Algo deu errado'}
        </Text>
        <Button
          title="Tentar Novamente"
          onPress={() => refetch()}
          containerStyle={styles.retryButton}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 12,
            paddingRight: insets.right + 16,
            paddingLeft: insets.left + 16,
          },
        ]}
      >
        <Text style={styles.title}>Inventário</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('CreateProduct')}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onClear={() => setSearchQuery('')}
      />

      <DateFilter
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        onClear={() => setDateRange({ startDate: null, endDate: null })}
      />

      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#007AFF']}
          />
        }
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={
          !filteredProducts?.length ? { flex: 1, justifyContent: 'center' } : undefined
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '600',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  emptyButton: {
    width: '100%',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ff4444',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  retryButton: {
    width: '100%',
  },
});
