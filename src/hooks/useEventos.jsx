import { useEffect, useState, useCallback, useMemo } from 'react';
import { Alert } from 'react-native';
import { STORAGE_KEYS } from '../constants/storage';
import { buscarItem, salvarItem } from '../utils/storageHelpers';
import { validarEvento } from '../utils/validarEvento';
import { formatarInputData } from '../utils/dateUtils';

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

export function useEventos() {
  const [form, setForm] = useState(formularioInicial());
  const [eventos, setEventos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editando, setEditando] = useState(false);
  const [storagePronto, setStoragePronto] = useState(false);

  // 🔹 Carregar eventos
  useEffect(() => {
    async function carregar() {
      try {
        const dados = await buscarItem(STORAGE_KEYS.EVENTOS);
        if (dados) {
          setEventos(dados);
        }
      } catch {
        Alert.alert('Erro', 'Não foi possível carregar os eventos.');
      } finally {
        setStoragePronto(true);
      }
    }

    carregar();
  }, []);

  // 🔹 Salvar eventos
  useEffect(() => {
    if (!storagePronto) return;

    async function salvar() {
      try {
        await salvarItem(STORAGE_KEYS.EVENTOS, eventos);
      } catch {
        Alert.alert('Erro', 'Não foi possível salvar os eventos.');
      }
    }

    salvar();
  }, [eventos, storagePronto]);

  // 🔹 Atualizar formulário
  const handleChange = useCallback((field, value) => {
    const novoValor =
      field === 'data'
        ? formatarInputData(value)
        : value;

    setForm(prev => ({ ...prev, [field]: novoValor }));
  }, []);

  // 🔹 Limpar formulário
  const limparFormulario = useCallback(() => {
    setForm(formularioInicial());
    setSelectedEvent(null);
    setEditando(false);
  }, []);

  // 🔹 Salvar evento
  const salvarEvento = useCallback(() => {
    const formLimpo = limparEspacos(form);

    const erro = validarEvento(formLimpo);
    if (erro) {
      Alert.alert('Erro', erro);
      return;
    }

    if (editando && selectedEvent) {
      setEventos(prev =>
        prev.map(ev =>
          ev.id === selectedEvent.id
            ? { ...ev, ...formLimpo }
            : ev
        )
      );
    } else {
      const novoEvento = {
        id: Date.now().toString(),
        ...formLimpo,
        concluido: false,
      };

      setEventos(prev => [novoEvento, ...prev]);
    }

    limparFormulario();
  }, [form, editando, selectedEvent, limparFormulario]);

  // 🔹 Alternar conclusão
  const alternarConclusao = useCallback((id) => {
    setEventos(prev =>
      prev
        .map(ev =>
          ev.id === id
            ? { ...ev, concluido: !ev.concluido }
            : ev
        )
        .sort((a, b) => Number(a.concluido) - Number(b.concluido))
    );
  }, []);

  // 🔹 Excluir evento
  const excluirEvento = useCallback((id) => {
    Alert.alert('Excluir', 'Deseja excluir este evento?', [
      { text: 'Cancelar' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () =>
          setEventos(prev => prev.filter(ev => ev.id !== id)),
      },
    ]);
  }, []);

  // 🔹 Abrir modal
  const abrirModal = useCallback((evento) => {
    setSelectedEvent(evento);
    setModalVisible(true);
  }, []);

  // 🔹 Iniciar edição
  const iniciarEdicao = useCallback(() => {
    if (!selectedEvent) return;

    setForm({
      nome: selectedEvent.nome,
      data: selectedEvent.data,
      responsavel: selectedEvent.responsavel,
      descricao: selectedEvent.descricao,
    });

    setEditando(true);
    setModalVisible(false);
  }, [selectedEvent]);

  // 🔹 Ordenação otimizada
  const eventosOrdenados = useMemo(() => {
    const pendentes = eventos.filter(e => !e.concluido);
    const concluidos = eventos.filter(e => e.concluido);
    return [...pendentes, ...concluidos];
  }, [eventos]);

  return {
    form,
    eventos: eventosOrdenados,
    modalVisible,
    selectedEvent,
    editando,
    storagePronto,
    handleChange,
    salvarEvento,
    alternarConclusao,
    excluirEvento,
    abrirModal,
    iniciarEdicao,
    setModalVisible,
  };
}
