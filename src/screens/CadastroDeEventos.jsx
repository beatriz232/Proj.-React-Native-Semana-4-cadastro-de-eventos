import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  FlatList,
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
} from 'react-native';

import EventCard from '../components/eventos/EventCard';
import EventForm from '../components/eventos/EventForm';
import EventModal from '../components/eventos/EventModal';
import { useEventos } from '../hooks/useEventos';

export default function CadastroDeEventos() {
  const {
    form,
    eventos,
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
  } = useEventos();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />

      <EventForm
        form={form}
        editando={editando}
        onChange={handleChange}
        onSubmit={salvarEvento}
      />

      {!storagePronto ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={eventos}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <EventCard
              item={item}
              onToggle={alternarConclusao}
              onOpenMenu={abrirModal}
            />
          )}
        />
      )}

      <EventModal
        visible={modalVisible}
        selectedEvent={selectedEvent}
        onEdit={iniciarEdicao}
        onDelete={excluirEvento}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
}