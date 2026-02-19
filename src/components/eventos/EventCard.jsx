import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function EventCard({ item, onToggle, onOpenMenu }) {
  return (
    <TouchableOpacity
      style={[styles.card, item.concluido && styles.cardConcluido]}
      onPress={() => onToggle(item.id)}
      onLongPress={() => onOpenMenu(item)}
    >
      <View style={styles.cardHeader}>
        <Text style={[styles.cardTitulo, item.concluido && styles.textoConcluido]}>{item.nome}</Text>
        {item.concluido && <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />}
      </View>

      <Text style={[styles.cardData, item.concluido && styles.textoConcluido]}>{item.data}</Text>

      <Text style={[styles.cardDescricao, item.concluido && styles.textoConcluido]} numberOfLines={2}>
        {item.descricao}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 12,
  },
  cardConcluido: { backgroundColor: '#E0E0E0' },
  textoConcluido: { textDecorationLine: 'line-through', color: '#999' },
  cardTitulo: { fontWeight: 'bold', fontSize: 16 },
  cardData: { color: '#666', marginTop: 4 },
  cardDescricao: { marginTop: 6, color: '#444' },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
