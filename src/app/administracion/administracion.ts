
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CitasService, Cita } from '../services/citas';

@Component({
  selector: 'app-administracion',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './administracion.html',
  styleUrl: './administracion.css'
})
export class Administracion implements OnInit {

  citas: Cita[] = [];

  constructor(private citasService: CitasService) {}

  ngOnInit(): void {
    this.cargarCitas();
  }

  cargarCitas(): void {
    this.citas = this.citasService.obtenerCitas();
  }

  cambiarEstado(id: number, estado: string): void {
    this.citasService.actualizarEstado(id, estado);
    this.cargarCitas();
  }
}
