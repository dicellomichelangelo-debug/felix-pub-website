import { useState } from "react";
import { Modal, Form, Button, Alert, Row, Col } from "react-bootstrap";
import { uploadImage } from "../../api/adminApi";
import { imageUrl } from "../../utils/imageUrl";

const PLACEHOLDER = "/images/placeholder.svg";

function ItemFormModal({
  item,
  categories,
  defaultCategoryId,
  onSave,
  onClose,
}) {
  const [form, setForm] = useState({
    name: item?.name ?? "",
    description: item?.description ?? "",
    price: item ? String(item.price) : "",
    image: item?.image ?? "",
    onTap: item?.onTap ?? false,
    available: item?.available ?? true,
  });
  const [categoryId, setCategoryId] = useState(defaultCategoryId);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  function change(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = ""; // permette di riselezionare lo stesso file
    if (!file) return;

    setError(null);
    setUploading(true);
    try {
      const url = await uploadImage(file);
      change("image", url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const price = parseFloat(String(form.price).replace(",", "."));

    if (!form.name.trim()) return setError("Il nome è obbligatorio.");
    if (Number.isNaN(price) || price < 0)
      return setError("Inserisci un prezzo valido.");

    setSaving(true);
    try {
      await onSave({
        ...form,
        name: form.name.trim(),
        price,
        categoryId: Number(categoryId),
      });
    } catch {
      setError("Salvataggio non riuscito.");
      setSaving(false);
    }
  }

  return (
    <Modal show onHide={onClose} centered className="admin-modal">
      <Form onSubmit={handleSubmit} className="admin-form">
        <Modal.Header closeButton>
          <Modal.Title>
            {item ? "Modifica prodotto" : "Nuovo prodotto"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form.Group className="mb-3">
            <Form.Label>Nome</Form.Label>
            <Form.Control
              value={form.name}
              onChange={(e) => change("name", e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Descrizione / ingredienti</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={form.description}
              onChange={(e) => change("description", e.target.value)}
            />
          </Form.Group>

          <Row>
            <Col xs={6}>
              <Form.Group className="mb-3">
                <Form.Label>Prezzo (€)</Form.Label>
                <Form.Control
                  inputMode="decimal"
                  value={form.price}
                  onChange={(e) => change("price", e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col xs={6}>
              <Form.Group className="mb-3">
                <Form.Label>Categoria</Form.Label>
                <Form.Select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.category}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Foto</Form.Label>
            <div className="admin-photo">
              <img
                src={imageUrl(form.image) || PLACEHOLDER}
                alt="Anteprima"
                className="admin-photo-preview"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = PLACEHOLDER;
                }}
              />
              <div className="admin-photo-actions">
                <Form.Control
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFile}
                  disabled={uploading}
                />
                {uploading && (
                  <small className="text-muted-custom">Caricamento...</small>
                )}
                {form.image && !uploading && (
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => change("image", "")}
                  >
                    Rimuovi foto
                  </Button>
                )}
              </div>
            </div>
            <Form.Text className="text-muted-custom">
              JPG, PNG o WEBP, massimo 10 MB. Senza foto il sito mostra
              l'immagine segnaposto.
            </Form.Text>
          </Form.Group>

          <Form.Check
            type="switch"
            id="onTap"
            label="Alla spina"
            checked={form.onTap}
            onChange={(e) => change("onTap", e.target.checked)}
            className="mb-2"
          />
          <Form.Check
            type="switch"
            id="available"
            label="Visibile sul sito"
            checked={form.available}
            onChange={(e) => change("available", e.target.checked)}
          />
        </Modal.Body>

        <Modal.Footer>
          <Button variant="outline-light" onClick={onClose}>
            Annulla
          </Button>
          <Button
            type="submit"
            className="btn-gold"
            disabled={saving || uploading}
          >
            {saving ? "Salvo..." : "Salva"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default ItemFormModal;
