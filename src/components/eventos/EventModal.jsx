import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function EventModal({
  visible,
  selectedEvent,
  onEdit,
  onDelete,
  onClose,
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalBg}>
        <View style={styles.modalContent}>
          {selectedEvent && (
            <>
              <Text style={styles.modalTitle}>{selectedEvent.nome}</Text>

              <TouchableOpacity style={styles.modalBotao} onPress={onEdit}>
                <Text>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.modalBotao} onPress={() => onDelete(selectedEvent.id)}>
                <Text>Excluir</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.modalBotao} onPress={onClose}>
                <Text>Fechar</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold' },
  modalBotao: {
    padding: 12,
    marginTop: 10,
    backgroundColor: '#eee',
    borderRadius: 8,
  },
});
