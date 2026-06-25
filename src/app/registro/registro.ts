import { IEmpleado } from './../interfaces/empleado';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [FormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  @Input() empleados: IEmpleado[] = [];

  nuevo: IEmpleado = {
    numEmpleado: 0,
    nombre: '',
    correo: '',
    telefono: '',
    fechaNacimiento: new Date(),
    sexo: ''
  };

  agregar(event: any) {
    if(this.nuevo.numEmpleado <= 0 || this.nuevo.nombre.trim() === '' || this.nuevo.correo.trim() === '' || this.nuevo.telefono.trim() === '' || this.nuevo.fechaNacimiento == null || this.nuevo.sexo.trim() === '') {
      alert('Por favor, complete todos los campos del formulario.');
      return;
    }

    this.empleados.push({ ...this.nuevo });
    this.nuevo = {
      numEmpleado: 0,
      nombre: '',
      correo: '',
      telefono: '',
      fechaNacimiento: new Date(),
      sexo: ''
    };
  }

}
