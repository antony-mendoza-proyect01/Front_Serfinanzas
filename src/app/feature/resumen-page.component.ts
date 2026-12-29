import { AsyncPipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable, Subject, catchError, map, of, startWith, switchMap } from 'rxjs';

import { traducirError } from '../resumen/resumen-error';
import { EstadoResumen, Resumen } from '../interfaces/resumen.model';
import { ResumenService } from '../services/resumen.service';

@Component({
  selector: 'app-resumen-page',
  standalone: true,
  imports: [AsyncPipe, DecimalPipe, ReactiveFormsModule],
  templateUrl: './resumen-page.component.html',
  styleUrl: './resumen-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResumenPageComponent {
  private readonly service = inject(ResumenService);
  private readonly busquedas = new Subject<number>();

  readonly clienteId = new FormControl<number | null>(null, [
    Validators.required,
    Validators.pattern(/^[1-9]\d{0,8}$/),
  ]);

  readonly formulario = new FormGroup({ clienteId: this.clienteId });

  readonly estado$: Observable<EstadoResumen> = this.busquedas.pipe(
    // switchMap cancela la petición anterior si llega una búsqueda nueva.
    switchMap((id) => this.consultar(id)),
    startWith<EstadoResumen>({ tipo: 'inicial' }),
  );

  buscar(): void {
    if (this.clienteId.invalid) {
      this.clienteId.markAsTouched();
      return;
    }
    this.busquedas.next(Number(this.clienteId.value));
  }

  reintentar(id: number): void {
    this.busquedas.next(id);
  }

  private consultar(id: number): Observable<EstadoResumen> {
    return this.service.obtener(id).pipe(
      map((resumen) => aEstado(resumen)),
      // Va dentro del switchMap: si estuviera fuera, el primer error terminaría estado$
      // y la pantalla no volvería a buscar.
      catchError((error: unknown) =>
        of<EstadoResumen>({ tipo: 'error', clienteId: id, ...traducirError(error) }),
      ),
      startWith<EstadoResumen>({ tipo: 'cargando' }),
    );
  }
}

function aEstado(resumen: Resumen): EstadoResumen {
  return { tipo: resumen.codigo === 'CLIENTE_SIN_PRODUCTOS' ? 'vacio' : 'exito', resumen };
}
