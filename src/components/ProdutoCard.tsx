import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";

import type { Producto } from "../types/Producto";

type ProductoCardProps = {
  producto: Producto;
};

function ProductoCard({ producto }: ProductoCardProps) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Body className="d-flex flex-column">
        <div className="text-center display-3 mb-3">{producto.imagen}</div>

        <Card.Title>{producto.nombre}</Card.Title>

        <div className="mb-2">
          <Badge bg="secondary">{producto.categoria}</Badge>
        </div>

        <Card.Text>{producto.descripcion}</Card.Text>

        <h5 className="mt-auto">${producto.precio.toLocaleString("es-AR")}</h5>

        <Button variant="primary" className="mt-2">
          Ver detalle
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductoCard;
