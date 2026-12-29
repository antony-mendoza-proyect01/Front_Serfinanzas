import { HttpErrorResponse } from '@angular/common/http';
import { TimeoutError } from 'rxjs';

export interface ErrorResumen {
  mensaje: string;
  reintentable: boolean;
}

const POR_CODIGO: Record<string, ErrorResumen> = {
  ID_INVALIDO: { mensaje: 'El id debe ser un número entero mayor que cero.', reintentable: false },
  CLIENTE_NO_ENCONTRADO: { mensaje: 'No existe un cliente con ese id.', reintentable: false },
  SERVICIO_EXTERNO_ERROR: {
    mensaje: 'El servicio de clientes o de compras falló. Intenta de nuevo en unos minutos.',
    reintentable: true,
  },
  SERVICIO_EXTERNO_TIMEOUT: {
    mensaje: 'La consulta tardó demasiado. Intenta de nuevo.',
    reintentable: true,
  },
  ERROR_INTERNO: { mensaje: 'Ocurrió un error inesperado. Intenta de nuevo.', reintentable: true },
};

const SIN_CONEXION: ErrorResumen = {
  mensaje: 'No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.',
  reintentable: true,
};

/** Traduce el error técnico al mensaje de la pantalla, según el campo "codigo" de la API. */
export function traducirError(error: unknown): ErrorResumen {
  if (error instanceof TimeoutError) {
    return POR_CODIGO['SERVICIO_EXTERNO_TIMEOUT'];
  }

  // Sin "codigo" la respuesta no viene de la API: servidor caído, proxy o red.
  const codigo = error instanceof HttpErrorResponse ? error.error?.codigo : undefined;
  return POR_CODIGO[codigo] ?? SIN_CONEXION;
}
