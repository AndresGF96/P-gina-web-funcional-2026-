import { Component, OnInit } from '@angular/core';
import { EmpleadoService } from '../../services/empleado.service';
import { NgForm } from '@angular/forms';
import { Empleado } from '../../models/empleado';

declare var M: any;

@Component({
  selector: 'app-empleados',
  templateUrl: './empleados.component.html',
  styleUrls: ['./empleados.component.css']
})
export class EmpleadosComponent implements OnInit {

  constructor(public empleadoService: EmpleadoService) { }

  ngOnInit(): void {
    this.getEmpleados();
  }

  getEmpleados() {
    this.empleadoService.getEmpleados().subscribe(
      (res: any) => {
        this.empleadoService.empleados = res;
      },
      (err: any) => console.error(err)
    );
  }

addEmpleado(form: NgForm) {
  if (form.value._id) {
    // EDITAR
    this.empleadoService.putEmpleado(form.value).subscribe(res => {
      this.resetForm(form);
      this.getEmpleados();
      M.toast({html: 'Empleado Actualizado'});
    });
  } else {
    // GUARDAR (Eliminamos el _id vacío para evitar el Error 500)
    const nuevoEmpleado = form.value;
    delete nuevoEmpleado._id;

    this.empleadoService.postEmpleado(nuevoEmpleado).subscribe(res => {
      this.resetForm(form);
      this.getEmpleados();
      M.toast({html: 'Empleado Guardado'});
    }, err => {
      console.error(err);
      M.toast({html: 'Error al guardar'});
    });
  }
}

editEmpleado(empleado: Empleado) {
  // Ahora que el modelo es igual, esto funcionará perfecto
  this.empleadoService.selectedEmpleado = empleado;
}

  deleteEmpleado(_id: string) {
    if (confirm('¿Seguro que deseas eliminar este empleado?')) {
      this.empleadoService.deleteEmpleado(_id).subscribe(
        (res: any) => {
          this.getEmpleados();
          M.toast({html: 'Empleado Eliminado'});
        },
        (err: any) => console.error(err)
      );
    }
  }

  resetForm(form?: NgForm) {
    if (form) {
      form.reset();
      this.empleadoService.selectedEmpleado = new Empleado();
    }
  }
}
