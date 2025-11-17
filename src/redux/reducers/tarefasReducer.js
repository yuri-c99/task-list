import {
  ADICIONAR_TAREFA,
  REMOVER_TAREFA,
  TOGGLE_TAREFA,
} from "../actions/todoActions";

const initialState = [];

const tarefasReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADICIONAR_TAREFA:
      return [
        ...state,
        {
          id: Date.now(),
          texto: action.payload,
          concluida: false,
        },
      ];

    case REMOVER_TAREFA:
      return state.filter((tarefa) => tarefa.id !== action.payload);

    case TOGGLE_TAREFA:
      return state.map((tarefa) =>
        tarefa.id === action.payload
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa
      );

    default:
      return state;
  }
};

export default tarefasReducer;
