import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useProductById, useDeleteProduct } from '../hooks/useProducts';
import { Button } from '../components';
import { RootStackParamList } from '../types';

type ProductDetailsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ProductDetails'>;
  route: RouteProp<RootStackParamList, 'ProductDetails'>;
};

/**
 * Product Details Screen - Show complete product information
 */
export const ProductDetailsScreen: React.FC<ProductDetailsScreenProps> = ({
  navigation,
  route,
}) => {
  const { productId } = route.params;
  const { data: product, isLoading, error } = useProductById(productId);
  const deleteProductMutation = useDeleteProduct();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEdit = () => {
    navigation.navigate('EditProduct', { productId });
  };

  const handleDelete = () => {
    Alert.alert(
      'Confirmar Exclusão',
      `Tem certeza que deseja excluir "${product?.name}"?`,
      [
        {
          text: 'Cancelar',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Excluir',
          onPress: async () => {
            setIsDeleting(true);
            try {
              await deleteProductMutation.mutateAsync(productId);
              Alert.alert('Sucesso', 'Produto excluído com sucesso', [
                {
                  text: 'OK',
                  onPress: () => navigation.navigate('ProductsList'),
                },
              ]);
            } catch {
              Alert.alert(
                'Erro',
                'Falha ao excluir produto. Tente novamente.'
              );
            } finally {
              setIsDeleting(false);
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Erro ao carregar produto</Text>
        <Text style={styles.errorDescription}>
          {error instanceof Error ? error.message : 'Produto não encontrado'}
        </Text>
        <Button
          title="Voltar"
          onPress={() => navigation.goBack()}
          containerStyle={styles.backButton}
        />
      </View>
    );
  }

  const inStock = product.quantidade > 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.name}>{product.name}</Text>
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

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações Básicas</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Categoria:</Text>
            <Text style={styles.infoValue}>{product.categoria}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preço e Estoque</Text>
          <View style={styles.priceContainer}>
            <View style={styles.priceItem}>
              <Text style={styles.priceLabel}>Preço</Text>
              <Text style={styles.priceValue}>
                R$ {product.preco.toFixed(2)}
              </Text>
            </View>
            <View style={styles.priceItem}>
              <Text style={styles.priceLabel}>Quantidade</Text>
              <Text style={[styles.priceValue, inStock ? styles.inStockColor : styles.outOfStockColor]}>
                {product.quantidade} {product.quantidade === 1 ? 'unidade' : 'unidades'}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Datas</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Criado em:</Text>
            <View style={styles.dateTimeContainer}>
              <Text style={styles.infoValue}>
                {new Date(product.createdAt).toLocaleDateString('pt-BR')}
              </Text>
              <Text style={styles.timeValue}>
                {new Date(product.createdAt).toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  timeZone: 'America/Sao_Paulo',
                })}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Atualizado em:</Text>
            <View style={styles.dateTimeContainer}>
              <Text style={styles.infoValue}>
                {new Date(product.updatedAt).toLocaleDateString('pt-BR')}
              </Text>
              <Text style={styles.timeValue}>
                {new Date(product.updatedAt).toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  timeZone: 'America/Sao_Paulo',
                })}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.actionsContainer}>
          <Button
            title="Editar"
            onPress={handleEdit}
            containerStyle={styles.editButton}
          />
          <Button
            title="Excluir"
            variant="danger"
            onPress={handleDelete}
            isLoading={isDeleting}
            disabled={isDeleting}
            containerStyle={styles.deleteButton}
          />
        </View>
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    flex: 1,
    marginRight: 12,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeInStock: {
    backgroundColor: '#E8F5E9',
  },
  badgeOutOfStock: {
    backgroundColor: '#FFEBEE',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  badgeTextInStock: {
    color: '#2E7D32',
  },
  badgeTextOutOfStock: {
    color: '#C62828',
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
    marginLeft: 16,
  },
  dateTimeContainer: {
    alignItems: 'flex-end',
    gap: 4,
  },
  timeValue: {
    fontSize: 12,
    color: '#999',
    fontWeight: '400',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priceItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    marginHorizontal: 8,
  },
  priceLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#007AFF',
  },
  inStockColor: {
    color: '#2E7D32',
  },
  outOfStockColor: {
    color: '#C62828',
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  editButton: {
    flex: 1,
  },
  deleteButton: {
    flex: 1,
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
  backButton: {
    width: '100%',
  },
});
