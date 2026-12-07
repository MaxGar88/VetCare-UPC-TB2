
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-propietarios',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './propietarios.html',
  styleUrl: './propietarios.css'
})
export class Propietarios {

  nombre = '';
  apellido = '';
  correo = '';

  cargando = false;
  mensaje = '';
  error = false;

  private readonly apiUrl =
    'https://3as4q113ab.execute-api.us-east-1.amazonaws.com/dev/propietarios';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  registrarPropietario(): void {

    if (this.cargando) {
      return;
    }

    this.mensaje = '';
    this.error = false;

    if (!this.nombre.trim() || !this.apellido.trim() || !this.correo.trim()) {
      this.mensaje = 'Completa todos los campos.';
      this.error = true;
      return;
    }

    const datos = {
      nombre: this.nombre.trim(),
      apellido: this.apellido.trim(),
      correo: this.correo.trim()
    };

    this.cargando = true;
    this.cdr.detectChanges();

    this.http.post<any>(this.apiUrl, datos)
      .pipe(
        finalize(() => {
          this.cargando = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({

        next: (respuesta) => {
          let resultado = respuesta;

          if (typeof resultado === 'string') {
            try {
              resultado = JSON.parse(resultado);
            } catch {
              resultado = {};
            }
          }

          if (typeof resultado?.body === 'string') {
            try {
              resultado = JSON.parse(resultado.body);
            } catch {
              resultado = {};
            }
          }

          this.mensaje = resultado?.mensaje ||
            'Propietario registrado correctamente.';

          this.error = this.mensaje.toLowerCase()
            .includes('ya se encuentra registrado');

          if (!this.error) {
            this.nombre = '';
            this.apellido = '';
            this.correo = '';
          }

          this.cdr.detectChanges();
        },

        error: (err: HttpErrorResponse) => {
          let respuesta = err.error;

          if (typeof respuesta === 'string') {
            try {
              respuesta = JSON.parse(respuesta);
            } catch {
              respuesta = {};
            }
          }

          if (typeof respuesta?.body === 'string') {
            try {
              respuesta = JSON.parse(respuesta.body);
            } catch {
              respuesta = {};
            }
          }

          this.mensaje = respuesta?.mensaje ||
            `No se pudo completar el registro. Código: ${err.status || 'sin conexión'}.`;

          this.error = true;
          this.cdr.detectChanges();

          console.error('Error al registrar propietario:', err);
        }

      });
  }
}

