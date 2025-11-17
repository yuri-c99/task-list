import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { adicionarTarefa } from "../redux/actions/todoActions";

const TodoForm = () => {
  const [texto, setTexto] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (texto.trim() === "") return;
    dispatch(adicionarTarefa(texto));
    setTexto("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite uma tarefa..."
      />
      <button type="submit">Adicionar</button>
    </form>
  );
};

export default TodoForm;
