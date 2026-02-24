import React, { memo, useCallback } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Pressable,
} from 'react-native';
import { COLORS } from '../../constants/theme';

function EventModal({
  visible,
  selectedEvent,
  onEdit,
  onDelete,
  onClose,
}) {
  if (!visible || !selectedEvent) return null;

  const handleDelete = useCallback(() => {
    onDelete(selectedEvent.id);
  }, [onDelete, selectedEvent]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={styles.container}
          accessibilityRole="dialog"
        >
          <Text style={styles.title}>
            {selectedEvent.nome}
          </Text>

          <View style={styles.divider} />

          <TouchableOpacity
            style={[styles.button, styles.editButton]}
            onPress={onEdit}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={styles.primaryText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.deleteButton]}
            onPress={handleDelete}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={styles.deleteText}>
              Excluir
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={onClose}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>

        </Pressable>
      </Pressable>
    </Modal>
  );
}

export default memo(EventModal);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: COLORS.background,
    borderRadius: 16,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 15,
  },
  button: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: COLORS.primary,
  },
  deleteButton: {
    backgroundColor: COLORS.lightGray,
  },
  cancelButton: {
    backgroundColor: '#EEEEEE',
  },
  primaryText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  deleteText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.danger,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
});