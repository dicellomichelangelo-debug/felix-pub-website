import { useEffect, useState, useCallback } from "react";
import { Container, Button, Badge, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  logout,
  getAdminMenu,
  updateItem,
  createItem,
  deleteItem,
} from "../../api/adminApi";
import { formatPrice } from "../../utils/formatPrice";
import ItemFormModal from "./ItemFormModal";

function AdminMenu() {
  const navigate = useNavigate();
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null); // { item, categoryId }

  const refresh = useCallback(async () => {
    try {
      setMenu(await getAdminMenu());
      setError(null);
    } catch {
      setError("Impossibile caricare il menu.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  function handleLogout() {
    logout();
    navigate("/admin/login");
  }

  async function toggleAvailable(item, categoryId) {
    try {
      await updateItem(item.id, {
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.image,
        onTap: item.onTap,
        available: !item.available,
        categoryId,
      });
      await refresh();
    } catch {
      setError("Operazione non riuscita.");
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Eliminare "${item.name}"?`)) return;
    try {
      await deleteItem(item.id);
      await refresh();
    } catch {
      setError("Eliminazione non riuscita.");
    }
  }

  async function handleSave(data) {
    if (editing.item) {
      await updateItem(editing.item.id, data);
    } else {
      await createItem(data);
    }
    setEditing(null);
    await refresh();
  }

  return (
    <Container className="py-5 admin-container">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h1 className="page-title mb-0">Gestione menu</h1>
        <Button variant="outline-light" size="sm" onClick={handleLogout}>
          Esci
        </Button>
      </div>

      {loading && (
        <div className="text-center">
          <Spinner animation="border" variant="warning" />
        </div>
      )}
      {error && <Alert variant="danger">{error}</Alert>}

      {menu.map((cat) => (
        <section key={cat.id} className="admin-category">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h2 className="admin-category-title mb-0">{cat.category}</h2>
            <Button
              size="sm"
              className="btn-gold"
              onClick={() => setEditing({ item: null, categoryId: cat.id })}
            >
              + Aggiungi
            </Button>
          </div>

          {cat.items.length === 0 && (
            <p className="text-muted-custom">Nessun prodotto.</p>
          )}

          {cat.items.map((item) => (
            <div
              key={item.id}
              className={`admin-row ${item.available ? "" : "is-hidden"}`}
            >
              <div className="admin-row-main">
                <strong>{item.name}</strong>{" "}
                {item.onTap && <Badge bg="danger">alla spina</Badge>}{" "}
                {!item.available && <Badge bg="secondary">nascosto</Badge>}
                {item.description && (
                  <div className="admin-row-desc">{item.description}</div>
                )}
              </div>
              <div className="admin-row-price">{formatPrice(item.price)}</div>
              <div className="admin-row-actions">
                <Button
                  size="sm"
                  variant="outline-light"
                  onClick={() => toggleAvailable(item, cat.id)}
                >
                  {item.available ? "Nascondi" : "Mostra"}
                </Button>
                <Button
                  size="sm"
                  variant="outline-warning"
                  onClick={() => setEditing({ item, categoryId: cat.id })}
                >
                  Modifica
                </Button>
                <Button
                  size="sm"
                  variant="outline-danger"
                  onClick={() => handleDelete(item)}
                >
                  Elimina
                </Button>
              </div>
            </div>
          ))}
        </section>
      ))}

      {editing && (
        <ItemFormModal
          key={editing.item?.id ?? `new-${editing.categoryId}`}
          item={editing.item}
          categories={menu}
          defaultCategoryId={editing.categoryId}
          onSave={handleSave}
          onClose={() => setEditing(null)}
        />
      )}
    </Container>
  );
}

export default AdminMenu;
