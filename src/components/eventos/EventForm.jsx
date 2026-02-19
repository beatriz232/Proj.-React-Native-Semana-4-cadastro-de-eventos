import React, { useRef } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const camposFormulario = [
  { key: 'nome', placeholder: 'Nome do evento' },
  { key: 'data', placeholder: 'Data (dd/mm/aaaa)' },
  { key: 'responsavel', placeholder: 'Responsavel' },
  { key: 'descricao', placeholder: 'Descricao' },
];

export default function EventForm({ form, editando, maxDescricao, onChange, onSubmit }) {
  const inputRefs = useRef([]);

  function focarProximo(indexAtual) {
    const proximoInput = inputRefs.current[indexAtual + 1];
    if (proximoInput) proximoInput.focus();
  }

  return (
    <View style={styles.form}>
      <Text style={styles.title}>{editando ? 'Editar Evento' : 'Cadastro de Eventos'}</Text>

      {camposFormulario.map((campo, index) => (
        <TextInput
          key={campo.key}
          ref={ref => {
            inputRefs.current[index] = ref;
          }}
          placeholder={campo.placeholder}
          value={form[campo.key]}
          onChangeText={v => {
            onChange(campo.key, v);
            if (campo.key === 'data' && v.length === 10) {
              focarProximo(index);
            }
          }}
          style={[styles.input, campo.key === 'descricao' && styles.inputDescricao]}
          multiline={campo.key === 'descricao'}
          keyboardType={campo.key === 'data' ? 'number-pad' : 'default'}
          returnKeyType={campo.key === 'descricao' ? 'done' : 'next'}
          blurOnSubmit
          onSubmitEditing={() => {
            if (campo.key === 'descricao') {
              onSubmit();
              return;
            }
            focarProximo(index);
          }}
          maxLength={campo.key === 'data' ? 10 : campo.key === 'descricao' ? maxDescricao : undefined}
        />
      ))}

      <TouchableOpacity style={styles.botao} onPress={onSubmit}>
        <Text style={styles.botaoTexto}>{editando ? 'Atualizar Evento' : 'Salvar Evento'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  inputDescricao: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  botao: {
    backgroundColor: '#4A90E2',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  botaoTexto: { color: '#fff', fontWeight: 'bold' },
});
