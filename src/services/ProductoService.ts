import type { Producto } from "../types/Producto";

const API_URL = "http://localhost:3001/productos";

export async function obtenerProductos(): Promise<Producto[]> {
  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener los productos");
  }

  const productos: Producto[] = await respuesta.json();

  return productos;
}
