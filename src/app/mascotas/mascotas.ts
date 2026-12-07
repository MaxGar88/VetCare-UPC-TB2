
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface Mascota {
  nombre: string;
  especie: string;
  edad: number;
  propietario: string;
}

@Component({
  selector: 'app-mascotas',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './mascotas.html',
  styleUrl: './mascotas.css'
})
export class Mascotas {
  nombre = '';
  especie = '';
  edad: number | null = null;
  propietario = '';

  mascotas: Mascota[] = [];

  registrarMascota() {
    if (
      !this.nombre.trim() ||
      !this.especie ||
      this.edad === null ||
      this.edad < 0 ||
      !this.propietario.trim()
    ) {
      alert('Completa todos los campos correctamente');
      return;
    }

    this.mascotas.push({
      nombre: this.nombre.trim(),
      especie: this.especie,
      edad: this.edad,
      propietario: this.propietario.trim()
    });

    alert('¡Mascota registrada correctamente!');

    this.nombre = '';
    this.especie = '';
    this.edad = null;
    this.propietario = '';
  }
}

