import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FichaEstudiante } from './ficha-estudiante/ficha-estudiante';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FichaEstudiante],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
