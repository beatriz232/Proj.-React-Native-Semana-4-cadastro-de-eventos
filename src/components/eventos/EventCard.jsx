import React, { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';

function EventCard({ item, onToggle, onOpenMenu }) {
  const { id, nome, data, descricao, concluido } = item;

  const handleToggle = () => onToggle(id);
  const handleOpenMenu = () => onOpenMenu(item);

  return (
    <TouchableOpacity
      style={[styles.card, concluido && styles.cardCompleted]}
      onPress={handleToggle}
      onLongPress={handleOpenMenu}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`Evento ${nome}`}
      accessibilityHint="Toque para marcar como concluído"
    >
      <View style={styles.header}>
        <Text style={[styles.title, concluido && styles.completedText]}>
          {nome}
        </Text>

        {concluido && (
          <Ionicons
            name="checkmark-circle"
            size={22}
            color={COLORS.success}
          />
        )}
      </View>

      <Text style={[styles.date, concluido && styles.completedText]}>
        {data}
      </Text>

      <Text
        style={[styles.description, concluido && styles.completedText]}
        numberOfLines={2}
      >
        {descricao}
      </Text>
    </TouchableOpacity>
  );
}

export default memo(EventCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.background,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  cardCompleted: {
    backgroundColor: COLORS.completedBackground,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  date: {
    marginTop: 6,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  description: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: COLORS.textMuted,
  },
});