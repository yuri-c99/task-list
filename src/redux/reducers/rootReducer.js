import { combineReducers } from "redux";
import tarefasReducer from "./tarefasReducer";
import filtroReducer from "./filtroReducer";

const rootReducer = combineReducers({
  tarefas: tarefasReducer,
  filtro: filtroReducer,
});

export default rootReducer;
