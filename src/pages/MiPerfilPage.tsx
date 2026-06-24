import { Card, Container, ListGroup } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";

export function MiPerfilPage() {
  const { user } = useAuth();

  return (
    <Container>
      <Card className="mx-auto" style={{ maxWidth: "700px" }}>
        <Card.Body>
          <Card.Title>Mi perfil</Card.Title>

          <Card.Text>
            Esta página es privada. Solo se puede ver si el usuario inició
            sesión.
          </Card.Text>

          <ListGroup>
            <ListGroup.Item>
              <strong>Nombre:</strong> {user?.name}
            </ListGroup.Item>

            <ListGroup.Item>
              <strong>Email:</strong> {user?.email}
            </ListGroup.Item>
          </ListGroup>
        </Card.Body>
      </Card>
    </Container>
  );
}
