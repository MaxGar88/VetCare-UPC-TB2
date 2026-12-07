
import { Injectable } from '@angular/core';

export interface Cita {
  id: number;
  mascota: string;
  propietario: string;
  servicio: string;
  fecha: string;
  hora: string;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class CitasService {

  private clave = 'vetcare_citas';

  obtenerCitas(): Cita[] {
    const datos = localStorage.getItem(this.clave);
    return datos ? JSON.parse(datos) : [];
  }

  agregarCita(cita: Omit<Cita, 'id'>): void {
    const citas = this.obtenerCitas();

    const nuevaCita: Cita = {
      ...cita,
      id: Date.now()
    };

    citas.push(nuevaCita);
    localStorage.setItem(this.clave, JSON.stringify(citas));
  }

  actualizarEstado(id: number, estado: string): void {
    const citas = this.obtenerCitas();

    const cita = citas.find(c => c.id === id);

    if (cita) {
      cita.estado = estado;
      localStorage.setItem(this.clave, JSON.stringify(citas));
    }
  }
}
