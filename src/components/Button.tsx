import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import { colors, padding, borderRadius, typography, shadows } from '../theme';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
  containerStyle?: ViewStyle;
}

/**
 * Reusable Button Component
 */
export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  disabled = false,
  containerStyle,
  ...props
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[`button_${variant}`],
        styles[`button_${size}`],
        (disabled || isLoading) && styles.buttonDisabled,
        containerStyle,
      ]}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'secondary' ? colors.primary : colors.white} size="small" />
      ) : (
        <Text style={[styles.text, styles[`text_${variant}`], styles[`text_${size}`]]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: padding.base,
    paddingHorizontal: padding.lg,
  },
  button_primary: {
    backgroundColor: colors.primary,
    ...shadows.md,
  },
  button_secondary: {
    backgroundColor: colors.gray100,
    borderWidth: 1,
    borderColor: colors.gray300,
  },
  button_danger: {
    backgroundColor: colors.error,
    ...shadows.md,
  },
  button_ghost: {
    backgroundColor: 'transparent',
  },
  button_small: {
    paddingVertical: padding.sm,
    paddingHorizontal: padding.base,
  },
  button_medium: {
    paddingVertical: padding.base,
    paddingHorizontal: padding.lg,
  },
  button_large: {
    paddingVertical: padding.lg,
    paddingHorizontal: padding.xl,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: '600',
  },
  text_primary: {
    color: colors.white,
    fontSize: typography.fontSize.base,
  },
  text_secondary: {
    color: colors.textPrimary,
    fontSize: typography.fontSize.base,
  },
  text_danger: {
    color: colors.white,
    fontSize: typography.fontSize.base,
  },
  text_ghost: {
    color: colors.primary,
    fontSize: typography.fontSize.base,
  },
  text_small: {
    fontSize: typography.fontSize.sm,
  },
  text_medium: {
    fontSize: typography.fontSize.base,
  },
  text_large: {
    fontSize: typography.fontSize.lg,
  },
});
