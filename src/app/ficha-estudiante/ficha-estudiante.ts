import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type ProgramaAcademico = 'PBC' | 'Ing. Sistemas' | 'Ing. Ambiental' | 'Derecho';

@Component({
  selector: 'app-ficha-estudiante',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ficha-estudiante.html',
  styleUrl: './ficha-estudiante.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FichaEstudiante {
  // Opciones del select de programa académico.
  readonly programas: ProgramaAcademico[] = ['PBC', 'Ing. Sistemas', 'Ing. Ambiental', 'Derecho'];

  nombre = '';
  codigo: number | null = null;
  programa: ProgramaAcademico = 'PBC';
  semestre = 1;
  correo = '';
  tieneBeca = false;
  colorFavorito = '#e6f4ff';

  // Signals solicitados en el taller.
  readonly contadorGuardados = signal<number>(0);
  readonly estado = signal<string>('Sin guardar');
  // Signals auxiliares para reactividad real con computed.
  readonly nombreSignal = signal<string>('');
  readonly correoSignal = signal<string>('');

  // Computed para habilitar/deshabilitar el botón Guardar.
  readonly puedeGuardar = computed(
    () => this.nombreSignal().trim().length > 0 && this.correoSignal().trim().length > 0,
  );

  // Validación bonus del dominio institucional.
  readonly correoValido = computed(() => this.correoSignal().trim().endsWith('@unipaz.edu.co'));

  // Mantiene en sync ngModel con signals para computed.
  actualizarNombre(valor: string): void {
    this.nombreSignal.set(valor);
  }

  // Mantiene en sync ngModel con signals para computed.
  actualizarCorreo(valor: string): void {
    this.correoSignal.set(valor);
  }

  guardarFicha(): void {
    if (!this.puedeGuardar()) {
      this.estado.set('Completa nombre y correo para guardar');
      return;
    }

    this.contadorGuardados.update((total) => total + 1);
    this.estado.set('Guardado ✓');

    const resumen = {
      nombre: this.nombre,
      codigo: this.codigo,
      programa: this.programa,
      semestre: this.semestre,
      correo: this.correo,
      tieneBeca: this.tieneBeca,
      colorFavorito: this.colorFavorito,
      guardados: this.contadorGuardados(),
    };

    console.log('Ficha guardada:', resumen);
    alert(`Ficha guardada de ${this.nombre}. Guardados: ${this.contadorGuardados()}`);
  }

  limpiarFicha(): void {
    this.nombre = '';
    this.nombreSignal.set('');
    this.codigo = null;
    this.programa = 'PBC';
    this.semestre = 1;
    this.correo = '';
    this.correoSignal.set('');
    this.tieneBeca = false;
    this.colorFavorito = '#e6f4ff';
    this.estado.set('Sin guardar');
  }
}
