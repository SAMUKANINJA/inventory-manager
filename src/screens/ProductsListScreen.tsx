import React, { useState, useMemo } from 'react';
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
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../hooks/useProducts';
import { Card, Button, SearchBar, DateFilter } from '../components';
import { RootStackParamList, Product } from '../types';
import { colors, typography, padding, borderRadius } from '../theme';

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
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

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
   * Filtra produtos por busca e data
   */
  const filteredProducts = useMemo(() => {
    return (products || []).filter((product) => {
      // Filtro de busca
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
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
        if (!product.createdAt) return false;

        const productDate = new Date(product.createdAt);

        if (dateRange.startDate && productDate < dateRange.startDate) {
          return false;
        }

        if (dateRange.endDate) {
          const endDate = new Date(dateRange.endDate);
          endDate.setHours(23, 59, 59, 999);
          if (productDate > endDate) {
            return false;
          }
        }
      }

      return true;
    });
  }, [products, searchQuery, dateRange]);

  const renderProduct = ({ item }: { item: Product }) => (
    <Card
      product={item}
      variant={viewMode}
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
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + padding.base,
            paddingRight: insets.right + padding.lg,
            paddingLeft: insets.left + padding.lg,
          },
        ]}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.title}>Inventário</Text>
            <Text style={styles.subtitle}>
              {filteredProducts.length} {filteredProducts.length === 1 ? 'produto' : 'produtos'}
            </Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.viewToggle}
              onPress={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
              activeOpacity={0.7}
            >
              <Ionicons
                name={viewMode === 'list' ? 'grid' : 'list'}
                size={20}
                color={colors.white}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => navigation.navigate('CreateProduct')}
              activeOpacity={0.8}
            >
              <Ionicons name="add" size={24} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>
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
        key={viewMode}
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={viewMode === 'grid' ? 2 : 1}
        columnWrapperStyle={viewMode === 'grid' ? styles.gridWrapper : undefined}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary]}
            progressBackgroundColor={colors.white}
          />
        }
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={
          !filteredProducts?.length ? { flex: 1, justifyContent: 'center' } : styles.listContent
        }
        scrollIndicatorInsets={{ right: 1 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  header: {
    paddingBottom: padding.lg,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: padding.base,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: '700',
    color: colors.white,
    marginBottom: padding.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.sm,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '500',
  },
  viewToggle: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: padding.base,
    fontSize: typography.fontSize.base,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: padding.xl,
  },
  emptyTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: padding.sm,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: padding.xl,
    lineHeight: 20,
  },
  emptyButton: {
    width: '100%',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: padding.xl,
  },
  errorTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
    color: colors.error,
    marginBottom: padding.sm,
    textAlign: 'center',
  },
  errorDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: padding.xl,
    lineHeight: 20,
  },
  retryButton: {
    width: '100%',
  },
  listContent: {
    paddingVertical: padding.lg,
    paddingHorizontal: padding.lg,
  },
  gridWrapper: {
    gap: padding.lg,
    paddingHorizontal: padding.lg,
    justifyContent: 'space-between',
  },
});
