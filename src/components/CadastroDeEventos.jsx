import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EventCard from './eventos/EventCard';
import EventForm from './eventos/EventForm';
import EventModal from './eventos/EventModal';

const STORAGE_KEY = '@eventos';
const MAX_DESCRICAO = 300;

function formularioInicial() {
  return {
    nome: '',
    data: '',
    responsavel: '',
    descricao: '',
  };
}

function limparEspacos(form) {
  return {
    nome: form.nome.trim(),
    data: form.data.trim(),
    responsavel: form.responsavel.trim(),
    descricao: form.descricao.trim(),
  };
}

function dataValida(valor) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
  if (!match) return false;

  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const ano = Number(match[3]);
  const data = new Date(ano, mes - 1, dia);

  return (
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia
  );
}

export default function CadastroDeEventos() {
  const [form, setForm] = useState(formularioInicial);
  const [eventos, setEventos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editando, setEditando] = useState(false);
  const [storagePronto, setStoragePronto] = useState(false);

  useEffect(() => {
    async function carregarEventos() {
      try {
        const dados = await AsyncStorage.getItem(STORAGE_KEY);
        if (dados) {
          setEventos(JSON.parse(dados));
        }
      } catch (erro) {
        Alert.alert('Erro', 'Nao foi possivel carregar os eventos salvos.');
      } finally {
        setStoragePronto(true);
      }
    }

    carregarEventos();
  }, []);

  useEffect(() => {
    async function salvarEventos() {
      if (!storagePronto) return;

      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(eventos));
      } catch (erro) {
        Alert.alert('Erro', 'Nao foi possivel salvar os eventos.');
      }
    }

    salvarEventos();
  }, [eventos, storagePronto]);

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  function validar(formLimpo) {
    if (
      !formLimpo.nome ||
      !formLimpo.data ||
      !formLimpo.responsavel ||
      !formLimpo.descricao
    ) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return false;
    }

    if (!dataValida(formLimpo.data)) {
      Alert.alert('Erro', 'Informe uma data valida no formato dd/mm/aaaa.');
      return false;
    }

    if (formLimpo.descricao.length > MAX_DESCRICAO) {
      Alert.alert('Erro', `A descricao deve ter ate ${MAX_DESCRICAO} caracteres.`);
      return false;
    }

    return true;
  }

  function limparFormulario() {
    setForm(formularioInicial());
    setSelectedEvent(null);
  }

  function salvarEvento() {
    const formLimpo = limparEspacos(form);
    if (!validar(formLimpo)) return;

    if (editando && selectedEvent) {
      setEventos(prev =>
        prev.map(ev => (ev.id === selectedEvent.id ? { ...ev, ...formLimpo } : ev))
      );
      setEditando(false);
    } else {
      const novoEvento = {
        id: Date.now().toString(),
        ...formLimpo,
        concluido: false,
      };
      setEventos(prev => [novoEvento, ...prev]);
    }

    limparFormulario();
  }

  function alternarConclusao(id) {
    setEventos(prev =>
      prev
        .map(ev => (ev.id === id ? { ...ev, concluido: !ev.concluido } : ev))
        .sort((a, b) => Number(a.concluido) - Number(b.concluido))
    );
  }

  function excluirEvento(id) {
    Alert.alert('Excluir', 'Deseja excluir este evento?', [
      { text: 'Cancelar' },
      {
        text: 'Excluir',
        onPress: () => setEventos(prev => prev.filter(ev => ev.id !== id)),
      },
    ]);
  }

  function abrirModal(evento) {
    setSelectedEvent(evento);
    setModalVisible(true);
  }

  function iniciarEdicao() {
    if (!selectedEvent) return;

    setForm({
      nome: selectedEvent.nome,
      data: selectedEvent.data,
      responsavel: selectedEvent.responsavel,
      descricao: selectedEvent.descricao,
    });
    setEditando(true);
    setModalVisible(false);
  }

  const pendentes = eventos.filter(e => !e.concluido);
  const concluidos = eventos.filter(e => e.concluido);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <EventForm
          form={form}
          editando={editando}
          maxDescricao={MAX_DESCRICAO}
          onChange={handleChange}
          onSubmit={salvarEvento}
        />

        {!storagePronto ? (
          <View style={styles.feedbackContainer}>
            <ActivityIndicator size="large" color="#4A90E2" />
            <Text style={styles.feedbackText}>Carregando eventos...</Text>
          </View>
        ) : (
          <FlatList
            data={[...pendentes, ...concluidos]}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <EventCard item={item} onToggle={alternarConclusao} onOpenMenu={abrirModal} />
            )}
            ListEmptyComponent={
              <View style={styles.feedbackContainer}>
                <Text style={styles.feedbackText}>Nenhum evento cadastrado ainda.</Text>
              </View>
            }
          />
        )}

        <EventModal
          visible={modalVisible}
          selectedEvent={selectedEvent}
          onEdit={iniciarEdicao}
          onDelete={excluirEvento}
          onClose={() => setModalVisible(false)}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  feedbackContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
  },
  feedbackText: {
    marginTop: 10,
    color: '#666',
  },
});
