import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";

import ProductoCard from "./ProdutoCard";
import { obtenerProductos } from "../services/ProductoService";
import type { Producto } from "../types/Producto";

function CatalogoProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarProductos() {
      try {
        const productosObtenidos = await obtenerProductos();
        setProductos(productosObtenidos);
      } catch (error) {
        setError("Ocurrió un error al cargar los productos.");
      } finally {
        setCargando(false);
      }
    }

    cargarProductos();
  }, []);

  if (cargando) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
        <p className="mt-3">Cargando productos...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h1 className="mb-4">Catálogo de productos</h1>

      <Row>
        {productos.map((producto) => (
          <Col key={producto.id} xs={12} md={6} lg={4} className="mb-4">
            <ProductoCard producto={producto} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CatalogoProductos;
