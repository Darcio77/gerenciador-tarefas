import React, { useState, useReducer, createContext, useContext } from "react";
import "./index.css";

// Contexto global
const TarefasContext = createContext();

// Estado inicial e reducer
const initialState = {
  tarefas: [],
  filtro: "Todas",
};

function tarefasReducer(state, action) {
  switch (action.type) {
    case "ADICIONAR_TAREFA":
      return {
        ...state,
        tarefas: [
          ...state.tarefas,
          { id: Date.now(), nome: action.payload, concluida: false },
        ],
      };
    case "TOGGLE_CONCLUIDA":
      return {
        ...state,
        tarefas: state.tarefas.map((t) =>
          t.id === action.payload ? { ...t, concluida: !t.concluida } : t
        ),
      };
    case "SET_FILTRO":
      return {
        ...state,
        filtro: action.payload,
      };
    default:
      return state;
  }
}

// Componente Tarefa
function Tarefa({ tarefa }) {
  const { dispatch } = useContext(TarefasContext);

  return (
    <li className="tarefa">
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() =>
          dispatch({ type: "TOGGLE_CONCLUIDA", payload: tarefa.id })
        }
      />
      <span className={tarefa.concluida ? "concluida" : ""}>{tarefa.nome}</span>
    </li>
  );
}

// Lista de tarefas com filtro
function ListaDeTarefas() {
  const { state } = useContext(TarefasContext);
  const { tarefas, filtro } = state;

  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === "Concluidas") return t.concluida;
    if (filtro === "Pendentes") return !t.concluida;
    return true;
  });

  return (
    <ul className="lista-tarefas">
      {tarefasFiltradas.map((t) => (
        <Tarefa key={t.id} tarefa={t} />
      ))}
    </ul>
  );
}

// App interno
function AppInterno() {
  const { dispatch } = useContext(TarefasContext);
  const [nomeTarefa, setNomeTarefa] = useState("");

  const adicionarTarefa = () => {
    if (!nomeTarefa.trim()) return;
    dispatch({ type: "ADICIONAR_TAREFA", payload: nomeTarefa });
    setNomeTarefa("");
  };

  return (
    <div className="container">
      <h1>Gerenciador de Tarefas</h1>

      <div className="input-area">
        <input
          type="text"
          value={nomeTarefa}
          onChange={(e) => setNomeTarefa(e.target.value)}
          placeholder="Digite uma tarefa"
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      <div className="filtros">
        <button onClick={() => dispatch({ type: "SET_FILTRO", payload: "Todas" })}>
          Todas
        </button>
        <button onClick={() => dispatch({ type: "SET_FILTRO", payload: "Concluidas" })}>
          Concluídas
        </button>
        <button onClick={() => dispatch({ type: "SET_FILTRO", payload: "Pendentes" })}>
          Pendentes
        </button>
      </div>

      <ListaDeTarefas />
    </div>
  );
}

// App principal com contexto
export default function App() {
  const [state, dispatch] = useReducer(tarefasReducer, initialState);
  return (
    <TarefasContext.Provider value={{ state, dispatch }}>
      <AppInterno />
    </TarefasContext.Provider>
  );
}