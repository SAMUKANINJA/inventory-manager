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
        >
          <Ionicons
            name="calendar"
            size={18}
            color={isFiltered ? '#007AFF' : '#666'}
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
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Ionicons name="close" size={28} color="#007AFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <View style={styles.dateInputGroup}>
              <Text style={styles.label}>Data Inicial</Text>
              <View style={styles.dateInputContainer}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color="#007AFF"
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
                  color="#007AFF"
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
              >
                <Text style={styles.applyButtonText}>Aplicar Filtro</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.clearFilterButton}
                onPress={handleClear}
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
      placeholderTextColor="#ccc"
      value={value}
      onChangeText={handleChange}
      keyboardType="number-pad"
      maxLength={10}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filterButtonActive: {
    backgroundColor: '#E3F2FD',
    borderColor: '#007AFF',
  },
  filterIcon: {
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#007AFF',
  },
  modal: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  dateInputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  dateIcon: {
    marginRight: 8,
  },
  dateInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  datePreview: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    fontStyle: 'italic',
  },
  buttonGroup: {
    marginTop: 'auto',
    gap: 12,
  },
  applyButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  clearFilterButton: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  clearFilterButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
