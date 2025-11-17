import React from "react";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const tarefas = useSelector((state) => state.tarefas);
  const filtro = useSelector((state) => state.filtro);

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === "CONCLUIDAS") return tarefa.concluida;
    if (filtro === "PENDENTES") return !tarefa.concluida;
    return true;
  });

  return (
    <ul className="todo-list">
      {tarefasFiltradas.map((tarefa) => (
        <TodoItem key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
};

export default TodoList;
