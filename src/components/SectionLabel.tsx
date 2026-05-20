/**
 * Componente que representa una etiqueta de sección estilizada en mayúsculas.
 */
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useColors } from '../context/ThemeContext';

interface SectionLabelProps {
  children: string;
  color?: string;
}

/**
 * Renderiza un texto en mayúsculas con espaciado estilizado para títulos secundarios.
 */
export default function SectionLabel({ children, color }: SectionLabelProps) {
  const colors = useColors();
  return (
    <Text style={[styles.label, { color: color ?? colors.tertiaryText }]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});
