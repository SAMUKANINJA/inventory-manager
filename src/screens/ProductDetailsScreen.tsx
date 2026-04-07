import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useProductById, useDeleteProduct } from '../hooks/useProducts';
import { Button, ConfirmModal } from '../components';
import { RootStackParamList } from '../types';
import { colors, typography, padding, borderRadius, shadows } from '../theme';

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
  const insets = useSafeAreaInsets();
  const { productId } = route.params;
  const { data: product, isLoading, error } = useProductById(productId);
  const deleteProductMutation = useDeleteProduct();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const inStock = product?.quantidade ?? 0 > 0;
  const isLowStock = (product?.quantidade ?? 0) > 0 && (product?.quantidade ?? 0) < 5;

  const handleEdit = () => {
    navigation.navigate('EditProduct', { productId });
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteProductMutation.mutateAsync(productId);
      setShowDeleteModal(false);
      navigation.navigate('ProductsList');
    } catch {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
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


  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      {/* Header com Badge */}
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
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={colors.white} />
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <Text style={styles.name} numberOfLines={2}>
              {product.name}
            </Text>
            <View
              style={[
                styles.badge,
                isLowStock ? styles.badgeLowStock : inStock ? styles.badgeInStock : styles.badgeOutOfStock,
              ]}
            >
              <Ionicons
                name={
                  isLowStock
                    ? 'alert-circle'
                    : inStock
                    ? 'checkmark-circle'
                    : 'close-circle'
                }
                size={12}
                color={
                  isLowStock
                    ? colors.warning
                    : inStock
                    ? colors.success
                    : colors.error
                }
                style={{ marginRight: 4 }}
              />
              <Text
                style={[
                  styles.badgeText,
                  isLowStock ? styles.badgeTextLowStock : inStock ? styles.badgeTextInStock : styles.badgeTextOutOfStock,
                ]}
              >
                {isLowStock ? 'Baixo estoque' : inStock ? 'Em estoque' : 'Fora de estoque'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Informações Básicas */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="information-circle" size={20} color={colors.primary} />
            <Text style={styles.sectionTitle}>Informações Básicas</Text>
          </View>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Categoria</Text>
              <Text style={styles.infoValue}>{product.categoria}</Text>
            </View>
          </View>
        </View>

        {/* Preço e Estoque */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="pricetag" size={20} color={colors.primary} />
            <Text style={styles.sectionTitle}>Preço e Estoque</Text>
          </View>
          <View style={styles.priceContainer}>
            <View style={styles.priceCard}>
              <View style={styles.priceCardIcon}>
                <Ionicons name="cash" size={18} color={colors.primary} />
              </View>
              <Text style={styles.priceLabel}>Preço</Text>
              <Text style={styles.priceValue}>R$ {product.preco.toFixed(2)}</Text>
            </View>
            <View style={styles.priceCard}>
              <View style={[styles.priceCardIcon, { backgroundColor: inStock ? colors.successLight : colors.errorLight }]}>
                <Ionicons
                  name={inStock ? 'checkmark' : 'close'}
                  size={18}
                  color={inStock ? colors.success : colors.error}
                />
              </View>
              <Text style={styles.quantityLabel}>Quantidade</Text>
              <Text style={[styles.quantityValue, inStock ? styles.inStockColor : styles.outOfStockColor]}>
                {product.quantidade}
              </Text>
            </View>
          </View>
        </View>

        {/* Datas */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="calendar" size={20} color={colors.primary} />
            <Text style={styles.sectionTitle}>Informações de Data</Text>
          </View>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View>
                <Text style={styles.infoLabel}>Criado em</Text>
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
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <View>
                <Text style={styles.infoLabel}>Atualizado em</Text>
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
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <Button
            title="Editar Produto"
            onPress={handleEdit}
            containerStyle={styles.editButton}
          />
          <Button
            title="Excluir Produto"
            variant="danger"
            onPress={handleDelete}
            isLoading={isDeleting}
            disabled={isDeleting}
            containerStyle={styles.deleteButton}
          />
        </View>
      </ScrollView>

      <ConfirmModal
        visible={showDeleteModal}
        title="Confirmar Exclusão"
        message={`Tem certeza que deseja excluir "${product?.name}"?`}
        confirmLabel="Excluir"
        confirmVariant="danger"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteModal(false)}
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
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: colors.primary,
    paddingBottom: padding['2xl'],
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: padding.base,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: padding.sm,
  },
  headerContent: {
    flex: 1,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: padding.base,
  },
  name: {
    fontSize: typography.fontSize.xl,
    fontWeight: '700',
    color: colors.white,
    flex: 1,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: padding.xs,
    paddingVertical: padding.xs,
    borderRadius: borderRadius.full,
    gap: 4,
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
  section: {
    marginHorizontal: padding.lg,
    marginVertical: padding.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: padding.base,
  },
  sectionTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: '700',
    color: colors.textPrimary,
    marginLeft: padding.sm,
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: padding.lg,
    ...shadows.md,
  },
  infoRow: {
    paddingVertical: padding.base,
  },
  infoLabel: {
    fontSize: typography.fontSize.xs,
    fontWeight: '600',
    color: colors.textTertiary,
    marginBottom: padding.sm,
  },
  infoValue: {
    fontSize: typography.fontSize.base,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: padding.base,
  },
  timeValue: {
    fontSize: typography.fontSize.xs,
    color: colors.textTertiary,
    fontWeight: '400',
    marginTop: padding.sm,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: padding.base,
  },
  priceCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: padding.lg,
    alignItems: 'center',
    ...shadows.md,
  },
  priceCardIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: padding.base,
  },
  priceLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.textTertiary,
    fontWeight: '600',
    marginBottom: padding.sm,
  },
  quantityLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.textTertiary,
    fontWeight: '600',
    marginBottom: padding.sm,
  },
  priceValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: '700',
    color: colors.primary,
  },
  quantityValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: '700',
  },
  inStockColor: {
    color: colors.success,
  },
  outOfStockColor: {
    color: colors.error,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: padding.base,
    paddingHorizontal: padding.lg,
    paddingVertical: padding.xl,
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
});
