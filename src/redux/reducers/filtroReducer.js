import { DEFINIR_FILTRO } from "../actions/todoActions";

const initialState = "TODAS";

const filtroReducer = (state = initialState, action) => {
  switch (action.type) {
    case DEFINIR_FILTRO:
      return action.payload;
    default:
      return state;
  }
};

export default filtroReducer;
