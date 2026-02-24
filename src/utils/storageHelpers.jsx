import AsyncStorage from '@react-native-async-storage/async-storage';

async function executarOperacao(callback, mensagemErro) {
  try {
    return await callback();
  } catch (erro) {
    console.error(mensagemErro, erro);
    throw erro;
  }
}

export function salvarItem(chave, valor) {
  return executarOperacao(
    () => AsyncStorage.setItem(chave, JSON.stringify(valor)),
    'Erro ao salvar no storage:'
  );
}

export function buscarItem(chave) {
  return executarOperacao(async () => {
    const valor = await AsyncStorage.getItem(chave);
    return valor ? JSON.parse(valor) : null;
  }, 'Erro ao buscar no storage:');
}

export function removerItem(chave) {
  return executarOperacao(
    () => AsyncStorage.removeItem(chave),
    'Erro ao remover do storage:'
  );
}