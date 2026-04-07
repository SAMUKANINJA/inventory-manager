import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import { colors, typography, padding, borderRadius, shadows } from '../theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: any;
  helperText?: string;
}

/**
 * Reusable Input Component
 */
export const Input: React.FC<InputProps> = ({
  label,
  error,
  containerStyle,
  helperText,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputWrapper,
          isFocused && styles.inputWrapperFocused,
          error && styles.inputWrapperError,
        ]}
      >
        <TextInput
          style={styles.input}
          placeholderTextColor={colors.textTertiary}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          selectionColor={colors.primary}
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: padding.lg,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: padding.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray300,
    borderRadius: borderRadius.md,
    paddingHorizontal: padding.base,
    backgroundColor: colors.white,
    ...shadows.sm,
  },
  inputWrapperFocused: {
    borderColor: colors.primary,
    borderWidth: 2,
    ...shadows.md,
  },
  inputWrapperError: {
    borderColor: colors.error,
    backgroundColor: colors.errorLight,
  },
  input: {
    flex: 1,
    paddingVertical: padding.base,
    fontSize: typography.fontSize.base,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  errorText: {
    color: colors.error,
    fontSize: typography.fontSize.xs,
    marginTop: padding.sm,
    fontWeight: '600',
  },
  helperText: {
    color: colors.textTertiary,
    fontSize: typography.fontSize.xs,
    marginTop: padding.sm,
    fontWeight: '400',
  },
});
