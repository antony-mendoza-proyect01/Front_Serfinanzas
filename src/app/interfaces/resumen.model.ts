// Contrato JSON de GET /api/clientes/{id}/resumen
export interface Resumen {
  codigo: 'RESUMEN_OK' | 'CLIENTE_SIN_PRODUCTOS';
  mensaje: string;
  cliente: Cliente;
  productos: Producto[];
  total: number;
}

export interface Cliente {
  id: number;
  nombre: string;
  email: string;
}

export interface Producto {
  titulo: string;
  precio: number;
  cantidad: number;
  valor: number;
}

// La pantalla está siempre en uno, y solo uno, de estos estados.
export type EstadoResumen =
  | { tipo: 'inicial' }
  | { tipo: 'cargando' }
  | { tipo: 'exito'; resumen: Resumen }
  | { tipo: 'vacio'; resumen: Resumen }
  | { tipo: 'error'; clienteId: number; mensaje: string; reintentable: boolean };
