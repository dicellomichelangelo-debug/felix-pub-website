import { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { Navigate, useNavigate } from "react-router-dom";
import { login, isLoggedIn } from "../../api/adminApi";

function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (isLoggedIn()) return <Navigate to="/admin" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(username, password);
      navigate("/admin");
    } catch (err) {
      setError(
        err instanceof TypeError ? "Server non raggiungibile" : err.message,
      );
      setLoading(false);
    }
  }

  return (
    <Container className="py-5 admin-login">
      <h1 className="page-title text-center mb-4">Area riservata</h1>
      <Form onSubmit={handleSubmit} className="admin-form">
        {error && <Alert variant="danger">{error}</Alert>}
        <Form.Group className="mb-3">
          <Form.Label>Utente</Form.Label>
          <Form.Control
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
        </Form.Group>
        <Form.Group className="mb-4">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </Form.Group>
        <Button type="submit" className="btn-gold w-100" disabled={loading}>
          {loading ? "Accesso..." : "Accedi"}
        </Button>
      </Form>
    </Container>
  );
}

export default AdminLogin;
