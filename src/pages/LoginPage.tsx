import { useState } from "react";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const loginOk = login({
      email,
      password,
    });

    if (loginOk) {
      setError("");
      navigate("/mi-perfil");
    } else {
      setError("Email o contraseña incorrectos");
    }
  }

  if (isAuthenticated) {
    return <Navigate to="/mi-perfil" replace />;
  }

  return (
    <Container>
      <Card className="mx-auto" style={{ maxWidth: "420px" }}>
        <Card.Body>
          <Card.Title className="mb-3 text-center">Iniciar sesión</Card.Title>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>

              <Form.Control
                type="email"
                placeholder="Ingresá tu email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Contraseña</Form.Label>

              <Form.Control
                type="password"
                placeholder="Ingresá tu contraseña"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </Form.Group>

            <Button type="submit" className="w-100">
              Ingresar
            </Button>

            <Button
              type="button"
              variant="link"
              className="w-100 mt-2"
              onClick={() => navigate("/")}
            >
              Volver al inicio
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
