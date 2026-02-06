import { Component } from '@angular/core';

@Component({
  selector: 'app-tecnologia-emergente-oscar-andres-guifarro',
  standalone: true,
  templateUrl: './tecnologia-emergente-oscar-andres-guifarro.html',
  styleUrls: ['./tecnologia-emergente-oscar-andres-guifarro.css'],
})
export class TecnologiaEmergenteOscarAndresGuifarro {
  titulo = 'Tecnología Emergente';
  nombreAlumno = 'Oscar Andrés Guifarro';
  asignatura = 'Desarrollo Web con Angular';
  tecnologia = 'Inteligencia Artificial';
  descripcion = 'Este es un componente básico creado en Angular como ejemplo práctico.';
  contador = 0;

  incrementar(): void {
    this.contador++;
  }

  disminuir(): void {
    if (this.contador > 0) this.contador--;
  }
}