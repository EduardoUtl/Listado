import { Component, Input} from '@angular/core';
import { IEmpleado } from './../interfaces/empleado';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgFor } from '@angular/common';

@Component({
  selector: 'app-tabla',
  imports: [FormsModule, DatePipe, NgFor],
  templateUrl: './tabla.html',
  styleUrl: './tabla.css',
})
export class Tabla {
  @Input() empleados: IEmpleado[] = [];


  eliminar(empleado: IEmpleado) {
    this.empleados = this.empleados.filter(e => e !== empleado);
  }
}
