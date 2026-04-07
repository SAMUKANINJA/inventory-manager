import React, { useState, useEffect } from 'react';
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
import {
  useCreateProduct,
  useUpdateProduct,
  useProductById,
} from '../hooks/useProducts';
import { Input, Button, SuccessModal } from '../components';
import { RootStackParamList, ProductFormData, ValidationErrors } from '../types';
import { colors, typography, padding, borderRadius, shadows } from '../theme';

type ProductFormScreenProps = {
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    'CreateProduct' | 'EditProduct'
  >;
  route: RouteProp<RootStackParamList, 'CreateProduct' | 'EditProduct'>;
};

/**
 * Product Form Screen - Unified form for creating and editing products
 */
export const ProductFormScreen: React.FC<ProductFormScreenProps> = ({
  navigation,
  route,
}) => {
  const insets = useSafeAreaInsets();
  const isEditMode = route.name === 'EditProduct';
  const productId = isEditMode ? (route.params as any)?.productId : undefined;

  const { data: existingProduct, isLoading: isLoadingProduct } =
    useProductById(productId);

  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    categoria: '',
    preco: '',
    quantidade: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();

  // Validar e filtrar apenas números para preço (aceita ponto decimal)
  const handlePrecoChange = (text: string) => {
    const filtered = text.replace(/[^0-9.]/g, '');
    // Evitar múltiplos pontos decimais
    const parts = filtered.split('.');
    const validText = parts.length > 2 ? `${parts[0]}.${parts[1]}` : filtered;
    setFormData({ ...formData, preco: validText });
  };

  // Validar e filtrar apenas números para quantidade (apenas inteiros)
  const handleQuantidadeChange = (text: string) => {
    const filtered = text.replace(/[^0-9]/g, '');
    setFormData({ ...formData, quantidade: filtered });
  };

  // Populate form with existing product data in edit mode
  useEffect(() => {
    if (isEditMode && existingProduct) {
      setFormData({
        name: existingProduct.name,
        categoria: existingProduct.categoria,
        preco: existingProduct.preco.toString(),
        quantidade: existingProduct.quantidade.toString(),
      });
    }
  }, [existingProduct, isEditMode]);

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!formData.categoria.trim()) {
      newErrors.categoria = 'Categoria é obrigatória';
    }

    if (!formData.preco.trim()) {
      newErrors.preco = 'Preço é obrigatório';
    } else if (isNaN(parseFloat(formData.preco)) || parseFloat(formData.preco) < 0) {
      newErrors.preco = 'Preço deve ser um número válido';
    }

    if (!formData.quantidade.trim()) {
      newErrors.quantidade = 'Quantidade é obrigatória';
    } else if (!Number.isInteger(parseFloat(formData.quantidade)) || parseInt(formData.quantidade, 10) < 0) {
      newErrors.quantidade = 'Quantidade deve ser um número inteiro válido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      if (isEditMode && productId) {
        await updateMutation.mutateAsync({
          id: productId,
          data: formData,
        });
        setSuccessMessage('Produto atualizado com sucesso');
        setShowSuccessModal(true);
      } else {
        await createMutation.mutateAsync(formData);
        setSuccessMessage('Produto criado com sucesso');
        setShowSuccessModal(true);
      }
    } catch {
      setSuccessMessage('Falha ao salvar produto. Tente novamente.');
      setShowSuccessModal(true);
    }
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    if (isEditMode) {
      navigation.goBack();
    } else {
      navigation.navigate('ProductsList');
    }
  };

  const isSubmitting = createMutation.isLoading || updateMutation.isLoading;

  if (isEditMode && isLoadingProduct) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={[styles.header, { paddingTop: insets.top + padding.lg, paddingLeft: insets.left + padding.lg, paddingRight: insets.right + padding.lg }]}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={24} color={colors.white} />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text style={styles.title}>
              {isEditMode ? 'Editar Produto' : 'Novo Produto'}
            </Text>
            <Text style={styles.subtitle}>
              {isEditMode
                ? 'Atualize as informações do produto'
                : 'Preencha os dados do novo produto'}
            </Text>
          </View>
        </View>

        <View style={styles.formContainer}>
          <Input
            label="Nome do Produto"
            placeholder="Ex: Notebook Dell"
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            error={errors.name}
            editable={!isSubmitting}
          />

          <Input
            label="Categoria"
            placeholder="Ex: Eletrônicos"
            value={formData.categoria}
            onChangeText={(text) => setFormData({ ...formData, categoria: text })}
            error={errors.categoria}
            editable={!isSubmitting}
          />

          <Input
            label="Preço (R$)"
            placeholder="Ex: 1500.50"
            value={formData.preco}
            onChangeText={handlePrecoChange}
            error={errors.preco}
            keyboardType="decimal-pad"
            editable={!isSubmitting}
          />

          <Input
            label="Quantidade"
            placeholder="Ex: 10"
            value={formData.quantidade}
            onChangeText={handleQuantidadeChange}
            error={errors.quantidade}
            keyboardType="number-pad"
            editable={!isSubmitting}
          />
        </View>

        <View style={styles.actionsContainer}>
          <Button
            title={isEditMode ? 'Atualizar Produto' : 'Criar Produto'}
            onPress={handleSubmit}
            isLoading={isSubmitting}
            disabled={isSubmitting}
            containerStyle={styles.submitButton}
          />
          <Button
            title="Cancelar"
            variant="secondary"
            onPress={() => navigation.goBack()}
            disabled={isSubmitting}
            containerStyle={styles.cancelButton}
          />
        </View>
      </ScrollView>

      <SuccessModal
        visible={showSuccessModal}
        title="Sucesso"
        message={successMessage}
        onPress={handleSuccessModalClose}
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
    paddingBottom: padding.xl,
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
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
    color: colors.white,
    marginBottom: padding.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '400',
  },
  formContainer: {
    backgroundColor: colors.white,
    marginHorizontal: padding.lg,
    marginVertical: padding.xl,
    paddingHorizontal: padding.lg,
    paddingVertical: padding.xl,
    borderRadius: borderRadius.lg,
    ...shadows.md,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: padding.base,
    paddingHorizontal: padding.lg,
    paddingVertical: padding.xl,
    marginBottom: padding.xl,
  },
  submitButton: {
    flex: 1,
  },
  cancelButton: {
    flex: 1,
  },
});
