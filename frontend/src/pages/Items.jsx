import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import api from "../api/api";

export default function Items() {
  const { listId } = useParams();
  const { token } = useContext(AuthContext);

  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [shareEmail, setShareEmail] = useState("");
  const [shareMessage, setShareMessage] = useState("");

  const navigate = useNavigate();

  const [listName, setListName] = useState("");

    async function loadListName() {
  try {
    const res = await api.get("/lists", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const currentList = res.data.find(
      (list) => list.id === Number(listId)
    );

    if (currentList) {
      setListName(currentList.name);
    }
  } catch {
    // silencioso, não quebra a tela
  }
}

  async function loadItems() {
    try {
      setLoading(true);
      setMessage("");
      const res = await api.get(`/items/${listId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setItems(res.data);
    } catch {
      setMessage("Erro ao carregar itens");
    } finally {
      setLoading(false);
    }
  }

  async function createItem(e) {
    e.preventDefault();
    if (!name) return;

    try {
      setLoading(true);
      await api.post(
        `/items/${listId}`,
        { name, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setName("");
      setQuantity(1);
      loadItems();
    } catch {
      setMessage("Erro ao adicionar item");
    } finally {
      setLoading(false);
    }
  }

  async function togglePurchased(itemId) {
    try {
      setLoading(true);
      await api.patch(
        `/items/${itemId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      loadItems();
    } catch {
      setMessage("Erro ao atualizar item");
    } finally {
      setLoading(false);
    }
  }

  async function removeItem(itemId) {
    try {
      setLoading(true);
      await api.delete(`/items/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadItems();
    } catch {
      setMessage("Erro ao remover item");
    } finally {
      setLoading(false);
    }
  }

  async function shareList(e) {
    e.preventDefault();
    setShareMessage("");

    if (!shareEmail) return;

    try {
      const res = await api.post(
        `/lists/${listId}/share`,
        { email: shareEmail },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setShareMessage(res.data.message || "Lista compartilhada!");
      setShareEmail("");
    } catch (err) {
      setShareMessage(
        err.response?.data?.error || "Erro ao compartilhar lista"
      );
    }
  }

  useEffect(() => {
  loadItems();
  loadListName();
}, []);


  return (
  <div className="container">

    <button className="link" onClick={() => navigate("/lists")}>  ← Voltar para listas</button>


      <h2>{listName || `Lista #${listId}`}</h2>

      {/* COMPARTILHAR LISTA */}
      <form onSubmit={shareList}>
        <input
          placeholder="Email para compartilhar"
          value={shareEmail}
          onChange={(e) => setShareEmail(e.target.value)}
        />
        <button type="submit">Compartilhar</button>
      </form>

      {shareMessage && <p>{shareMessage}</p>}

      <hr />

      {loading && <p>Carregando itens...</p>}
      {message && <p>{message}</p>}

      {/* CRIAR ITEM */}
      <form onSubmit={createItem}>
        <input
          placeholder="Nome do item"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adicionando..." : "Adicionar"}
        </button>
      </form>

      {/* LISTA DE ITENS */}
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            style={{ opacity: item.purchased ? 0.6 : 1 }}
          >
            <span className={item.purchased ? "purchased" : ""}
              onClick={() => togglePurchased(item.id)}
              style={{
                cursor: "pointer",
                textDecoration: item.purchased ? "line-through" : "none",
              }}
            >
              {item.name} (x{item.quantity})
            </span>

            <button onClick={() => removeItem(item.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
