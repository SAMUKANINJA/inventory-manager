import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, padding, borderRadius, shadows } from '../theme';

interface DateRange {
  startDate: Date | null;
  endDate: Date | null;
}

interface DateFilterProps {
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
  onClear: () => void;
}

/**
 * DateFilter Component - Filter products by creation/update date
 */
export const DateFilter: React.FC<DateFilterProps> = ({
  dateRange,
  onDateRangeChange,
  onClear,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [tempStartDate, setTempStartDate] = useState<string>(
    dateRange.startDate ? dateRange.startDate.toISOString().split('T')[0] : ''
  );
  const [tempEndDate, setTempEndDate] = useState<string>(
    dateRange.endDate ? dateRange.endDate.toISOString().split('T')[0] : ''
  );

  /**
   * Converter DD/MM/YYYY para Date
   */
  const parseDate = (dateString: string): Date | null => {
    if (!dateString || dateString.length !== 10) return null;

    const [day, month, year] = dateString.split('/');
    const dayNum = parseInt(day, 10);
    const monthNum = parseInt(month, 10);
    const yearNum = parseInt(year, 10);

    // Validar mês e dia
    if (monthNum < 1 || monthNum > 12 || dayNum < 1 || dayNum > 31) {
      return null;
    }

    return new Date(yearNum, monthNum - 1, dayNum);
  };

  const handleApplyFilter = () => {
    // Validar formato das datas (DD/MM/YYYY)
    const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;

    if (tempStartDate && !dateRegex.test(tempStartDate)) {
      alert('Data inicial inválida. Use o formato DD/MM/YYYY');
      return;
    }

    if (tempEndDate && !dateRegex.test(tempEndDate)) {
      alert('Data final inválida. Use o formato DD/MM/YYYY');
      return;
    }

    const startDate = tempStartDate ? parseDate(tempStartDate) : null;
    const endDate = tempEndDate ? parseDate(tempEndDate) : null;

    if (!startDate && tempStartDate) {
      alert('Data inicial inválida');
      return;
    }

    if (!endDate && tempEndDate) {
      alert('Data final inválida');
      return;
    }

    if (startDate && endDate && startDate > endDate) {
      alert('Data inicial não pode ser maior que a data final');
      return;
    }

    onDateRangeChange({ startDate, endDate });
    setModalVisible(false);
  };

  const handleClear = () => {
    setTempStartDate('');
    setTempEndDate('');
    onClear();
    setModalVisible(false);
  };

  const isFiltered = dateRange.startDate || dateRange.endDate;

  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity
          style={[styles.filterButton, isFiltered && styles.filterButtonActive]}
          onPress={() => setModalVisible(true)}
          activeOpacity={0.7}
        >
          <Ionicons
            name="calendar"
            size={18}
            color={isFiltered ? colors.primary : colors.textSecondary}
            style={styles.filterIcon}
          />
          <Text style={[styles.filterText, isFiltered && styles.filterTextActive]}>
            {isFiltered ? 'Filtrado' : 'Filtrar por data'}
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filtrar por Data</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)} activeOpacity={0.7}>
              <Ionicons name="close" size={28} color={colors.primary} />
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <View style={styles.dateInputGroup}>
              <Text style={styles.label}>Data Inicial</Text>
              <View style={styles.dateInputContainer}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color={colors.primary}
                  style={styles.dateIcon}
                />
                <TextInputDate
                  value={tempStartDate}
                  onChange={setTempStartDate}
                  placeholder="DD/MM/YYYY"
                />
              </View>
              {tempStartDate && (
                <Text style={styles.datePreview}>
                  {new Date(tempStartDate).toLocaleDateString('pt-BR')}
                </Text>
              )}
            </View>

            <View style={styles.dateInputGroup}>
              <Text style={styles.label}>Data Final</Text>
              <View style={styles.dateInputContainer}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color={colors.primary}
                  style={styles.dateIcon}
                />
                <TextInputDate
                  value={tempEndDate}
                  onChange={setTempEndDate}
                  placeholder="DD/MM/YYYY"
                />
              </View>
              {tempEndDate && (
                <Text style={styles.datePreview}>
                  {new Date(tempEndDate).toLocaleDateString('pt-BR')}
                </Text>
              )}
            </View>

            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={styles.applyButton}
                onPress={handleApplyFilter}
                activeOpacity={0.8}
              >
                <Text style={styles.applyButtonText}>Aplicar Filtro</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.clearFilterButton}
                onPress={handleClear}
                activeOpacity={0.8}
              >
                <Text style={styles.clearFilterButtonText}>Limpar Filtro</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    </>
  );
};

/**
 * Simple date input field - Formato Brasileiro (DD/MM/YYYY)
 */
const TextInputDate: React.FC<{
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
}> = ({ value, onChange, placeholder }) => {
  const handleChange = (text: string) => {
    // Remove caracteres inválidos, permite apenas números
    let filtered = text.replace(/[^0-9]/g, '');

    // Formata automaticamente enquanto digita (DD/MM/YYYY)
    if (filtered.length <= 2) {
      onChange(filtered);
    } else if (filtered.length <= 4) {
      onChange(`${filtered.slice(0, 2)}/${filtered.slice(2)}`);
    } else if (filtered.length <= 8) {
      onChange(`${filtered.slice(0, 2)}/${filtered.slice(2, 4)}/${filtered.slice(4)}`);
    } else {
      onChange(`${filtered.slice(0, 2)}/${filtered.slice(2, 4)}/${filtered.slice(4, 8)}`);
    }
  };

  return (
    <TextInput
      style={styles.dateInput}
      placeholder={placeholder}
      placeholderTextColor={colors.textTertiary}
      value={value}
      onChangeText={handleChange}
      keyboardType="number-pad"
      maxLength={10}
      selectionColor={colors.primary}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: padding.lg,
    paddingVertical: padding.sm,
    backgroundColor: colors.surface,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: padding.base,
    paddingVertical: padding.base,
    backgroundColor: colors.gray100,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.gray300,
  },
  filterButtonActive: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  filterIcon: {
    marginRight: padding.sm,
  },
  filterText: {
    fontSize: typography.fontSize.sm,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: colors.primary,
  },
  modal: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: padding.lg,
    paddingVertical: padding.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  modalTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  modalContent: {
    flex: 1,
    padding: padding.lg,
  },
  dateInputGroup: {
    marginBottom: padding.xl,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: padding.sm,
  },
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray100,
    borderRadius: borderRadius.md,
    paddingHorizontal: padding.base,
    borderWidth: 1,
    borderColor: colors.gray300,
    ...shadows.sm,
  },
  dateIcon: {
    marginRight: padding.sm,
  },
  dateInput: {
    flex: 1,
    paddingVertical: padding.base,
    fontSize: typography.fontSize.base,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  datePreview: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginTop: padding.sm,
    fontStyle: 'italic',
  },
  buttonGroup: {
    marginTop: 'auto',
    gap: padding.base,
  },
  applyButton: {
    backgroundColor: colors.primary,
    paddingVertical: padding.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    ...shadows.md,
  },
  applyButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.base,
    fontWeight: '600',
  },
  clearFilterButton: {
    backgroundColor: colors.white,
    paddingVertical: padding.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray300,
  },
  clearFilterButtonText: {
    color: colors.primary,
    fontSize: typography.fontSize.base,
    fontWeight: '600',
  },
});
