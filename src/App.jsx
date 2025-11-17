import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useDispatch } from "react-redux";
import { definirFiltro } from "./redux/actions/todoActions";

const App = () => {
  const dispatch = useDispatch();

  return (
    <div className="app-container">
      <h1>📝 Lista de Tarefas</h1>
      <TodoForm />
      <div className="filtros">
        <button onClick={() => dispatch(definirFiltro("TODAS"))}>Todas</button>
        <button onClick={() => dispatch(definirFiltro("CONCLUIDAS"))}>
          Concluídas
        </button>
        <button onClick={() => dispatch(definirFiltro("PENDENTES"))}>
          Pendentes
        </button>
      </div>
      <TodoList />
    </div>
  );
};

export default App;
