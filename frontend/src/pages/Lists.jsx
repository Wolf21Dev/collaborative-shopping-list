import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import api from "../api/api";

export default function Lists() {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [lists, setLists] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadLists() {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/lists", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLists(response.data);
    } catch {
      setError("Erro ao carregar listas");
    } finally {
      setLoading(false);
    }
  }

  async function createList(e) {
    e.preventDefault();
    if (!name) return;

    try {
      setLoading(true);
      setError("");
      await api.post(
        "/lists",
        { name },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setName("");
      loadLists();
    } catch {
      setError("Erro ao criar lista");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLists();
  }, []);

  return (
  <div className="container">
      {/* LOGOUT */}
    <button className="link" onClick={() => {
    logout();
     navigate("/");
    }}>
    Logout
    </button>


      <h2>Minhas Listas</h2>

      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* CRIAR LISTA */}
      <form onSubmit={createList}>
        <input
          placeholder="Nome da lista"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Criando..." : "Criar"}
        </button>
      </form>

      {/* LISTAS */}
      <ul>
        {lists.map((list) => (
          <li
            key={list.id}
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/lists/${list.id}`)}
          >
            {list.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
