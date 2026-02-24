import React, { useRef, memo, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { COLORS } from '../../constants/theme';

const CAMPOS = [
  { key: 'nome', placeholder: 'Nome do evento' },
  { key: 'data', placeholder: 'Data (dd/mm/aaaa)', keyboard: 'number-pad' },
  { key: 'responsavel', placeholder: 'Responsável' },
  { key: 'descricao', placeholder: 'Descrição', multiline: true },
];

function EventForm({
  form,
  editando,
  maxDescricao = 200,
  onChange,
  onSubmit,
}) {
  const inputRefs = useRef([]);

  const focarProximo = useCallback((index) => {
    const next = inputRefs.current[index + 1];
    if (next) next.focus();
  }, []);

  const handleChangeText = useCallback(
    (campoKey, index, value) => {
      onChange(campoKey, value);

      if (campoKey === 'data' && value.length === 10) {
        focarProximo(index);
      }
    },
    [onChange, focarProximo]
  );

  const titulo = editando ? 'Editar Evento' : 'Cadastro de Eventos';
  const textoBotao = editando ? 'Atualizar Evento' : 'Salvar Evento';

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>{titulo}</Text>

      {CAMPOS.map((campo, index) => {
        const isDescricao = campo.key === 'descricao';

        return (
          <View key={campo.key}>
            <TextInput
              ref={(ref) => (inputRefs.current[index] = ref)}
              placeholder={campo.placeholder}
              placeholderTextColor={COLORS.placeholder}
              value={form[campo.key] || ''}
              onChangeText={(value) =>
                handleChangeText(campo.key, index, value)
              }
              style={[
                styles.input,
                isDescricao && styles.textArea,
              ]}
              multiline={isDescricao}
              keyboardType={campo.keyboard || 'default'}
              returnKeyType={isDescricao ? 'done' : 'next'}
              onSubmitEditing={() => {
                if (isDescricao) {
                  onSubmit();
                } else {
                  focarProximo(index);
                }
              }}
              maxLength={
                campo.key === 'data'
                  ? 10
                  : isDescricao
                  ? maxDescricao
                  : undefined
              }
              accessibilityLabel={campo.placeholder}
            />

            {isDescricao && (
              <Text style={styles.counter}>
                {(form.descricao || '').length}/{maxDescricao}
              </Text>
            )}
          </View>
        );
      })}

      <TouchableOpacity
        style={styles.button}
        onPress={onSubmit}
        activeOpacity={0.85}
      >
        <Text style={styles.buttonText}>{textoBotao}</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

export default memo(EventForm);

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
    color: COLORS.text,
  },

  input: {
    backgroundColor: COLORS.background,
    padding: 14,
    borderRadius: 12,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    fontSize: 14,
  },

  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },

  counter: {
    fontSize: 12,
    color: COLORS.placeholder,
    textAlign: 'right',
    marginBottom: 12,
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
});