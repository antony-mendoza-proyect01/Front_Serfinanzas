import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, timeout } from 'rxjs';

import { Resumen } from '../interfaces/resumen.model';

// Mayor que el peor caso de la API (dos llamadas de 5 s), para que responda ella primero con su código.
export const TIEMPO_MAXIMO_MS = 12_000;

@Injectable({ providedIn: 'root' })
export class ResumenService {
  private readonly http = inject(HttpClient);

  obtener(clienteId: number): Observable<Resumen> {
    return this.http.get<Resumen>(`/api/clientes/${clienteId}/resumen`)
      .pipe(timeout(TIEMPO_MAXIMO_MS));
  }
}
