import React, { useState, useEffect } from 'react';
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
import {
  useCreateProduct,
  useUpdateProduct,
  useProductById,
} from '../hooks/useProducts';
import { Input, Button } from '../components';
import { RootStackParamList, ProductFormData, ValidationErrors } from '../types';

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
        Alert.alert('Sucesso', 'Produto atualizado com sucesso', [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
      } else {
        await createMutation.mutateAsync(formData);
        Alert.alert('Sucesso', 'Produto criado com sucesso', [
          {
            text: 'OK',
            onPress: () => navigation.navigate('ProductsList'),
          },
        ]);
      }
    } catch {
      Alert.alert(
        'Erro',
        'Falha ao salvar produto. Tente novamente.'
      );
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
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {isEditMode ? 'Editar Produto' : 'Novo Produto'}
          </Text>
          <Text style={styles.subtitle}>
            {isEditMode
              ? 'Atualize as informações do produto'
              : 'Preencha os dados do novo produto'}
          </Text>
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
            title={isEditMode ? 'Atualizar' : 'Criar Produto'}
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
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    fontWeight: '400',
  },
  formContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 16,
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderRadius: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 20,
    marginBottom: 20,
  },
  submitButton: {
    flex: 1,
  },
  cancelButton: {
    flex: 1,
  },
});
