import { dataValida } from './dateUtils';

export const MAX_DESCRICAO = 300;

export function validarEvento(form) {
  if (
    !form.nome ||
    !form.data ||
    !form.responsavel ||
    !form.descricao
  ) {
    return 'Preencha todos os campos.';
  }

  if (!dataValida(form.data)) {
    return 'Informe uma data válida (dd/mm/aaaa).';
  }

  if (form.descricao.length > MAX_DESCRICAO) {
    return `A descrição deve ter até ${MAX_DESCRICAO} caracteres.`;
  }

  return null;
}