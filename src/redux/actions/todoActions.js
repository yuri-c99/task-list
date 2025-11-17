export const ADICIONAR_TAREFA = "ADICIONAR_TAREFA";
export const REMOVER_TAREFA = "REMOVER_TAREFA";
export const TOGGLE_TAREFA = "TOGGLE_TAREFA";
export const DEFINIR_FILTRO = "DEFINIR_FILTRO";

export const adicionarTarefa = (texto) => ({
  type: ADICIONAR_TAREFA,
  payload: texto,
});

export const removerTarefa = (id) => ({
  type: REMOVER_TAREFA,
  payload: id,
});

export const toggleTarefa = (id) => ({
  type: TOGGLE_TAREFA,
  payload: id,
});

export const definirFiltro = (filtro) => ({
  type: DEFINIR_FILTRO,
  payload: filtro,
});
