
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CitasService, Cita } from '../services/citas';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './citas.html',
  styleUrl: './citas.css'
})
export class Citas implements OnInit {

  mascota = '';
  propietario = '';
  servicio = '';
  fecha = '';
  hora = '';

  citas: Cita[] = [];

  constructor(private citasService: CitasService) {}

  ngOnInit(): void {
    this.cargarCitas();
  }

  cargarCitas(): void {
    this.citas = this.citasService.obtenerCitas();
  }

  registrarCita(): void {

    if (
      !this.mascota.trim() ||
      !this.propietario.trim() ||
      !this.servicio ||
      !this.fecha ||
      !this.hora
    ) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    this.citasService.agregarCita({
      mascota: this.mascota.trim(),
      propietario: this.propietario.trim(),
      servicio: this.servicio,
      fecha: this.fecha,
      hora: this.hora,
      estado: 'Pendiente'
    });

    alert('¡Cita registrada correctamente!');

    this.mascota = '';
    this.propietario = '';
    this.servicio = '';
    this.fecha = '';
    this.hora = '';

    this.cargarCitas();
  }
}
