import React from "react";
import { useDispatch } from "react-redux";
import { removerTarefa, toggleTarefa } from "../redux/actions/todoActions";

const TodoItem = ({ tarefa }) => {
  const dispatch = useDispatch();

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => dispatch(toggleTarefa(tarefa.id))}
      />

      <span
        style={{
          textDecoration: tarefa.concluida ? "line-through" : "none",
          color: tarefa.concluida ? "gray" : "black",
          marginLeft: "8px",
          flex: 1,
        }}
      >
        {tarefa.texto}
      </span>

      <button onClick={() => dispatch(removerTarefa(tarefa.id))}>❌</button>
    </li>
  );
};

export default TodoItem;
