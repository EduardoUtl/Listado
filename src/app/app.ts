import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Encabezado } from "./encabezado/encabezado";
import { Registro } from "./registro/registro";
import { Tabla } from "./tabla/tabla";
import { IEmpleado } from "./interfaces/empleado";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Encabezado, Registro, Tabla],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  empleados: IEmpleado[] = [];
  protected readonly title = signal('Listado');
}
