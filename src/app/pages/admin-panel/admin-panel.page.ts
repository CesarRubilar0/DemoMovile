import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonMenuButton,
  IonList,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonText,
  IonSpinner,
  IonRefresher,
  IonRefresherContent,
  AlertController,
  ToastController,
} from '@ionic/angular/standalone';
import { catchError, of, take } from 'rxjs';

import { MuayThaiService } from '../../services/muay-thai.service';
import { Alumno, Nivel } from '../../models/alumno';
import { TopNavComponent } from '../../components/top-nav/top-nav.component';

@Component({
  selector: 'app-admin-panel',
  templateUrl: './admin-panel.page.html',
  styleUrls: ['./admin-panel.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonText,
    IonSpinner,
    IonRefresher,
    IonRefresherContent,
    TopNavComponent,
  ],
})
export class AdminPanelPage implements OnInit {
  readonly niveles: Nivel[] = ['Basico', 'Intermedio', 'Avanzado'];

  alumnos: Alumno[] = [];
  cargando = false;
  errorMensaje = '';

  constructor(
    private servicio: MuayThaiService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(event?: CustomEvent): void {
    this.cargando = !event;
    this.errorMensaje = '';

    this.servicio.listarAlumnos().subscribe({
      next: (data) => {
        this.alumnos = data;
        this.cargando = false;
        event?.detail.complete();
      },
      error: async (err) => {
        this.cargando = false;
        event?.detail.complete();
        this.errorMensaje = err instanceof Error ? err.message : 'No se pudo cargar';
        await this.presentToast(this.errorMensaje);
      },
    });
  }

  async guardarCategoria(alumno: Alumno): Promise<void> {
    if (!alumno.id) return;
    const nuevoNivel = alumno.nivel;
    if (!nuevoNivel) {
      await this.presentToast('Sin cambios');
      return;
    }

    const actualizado: Alumno = { ...alumno, nivel: nuevoNivel };
    this.cargando = true;

    this.servicio
      .modificarAlumno(alumno.id, actualizado)
      .pipe(
        take(1),
        catchError((err) => {
          this.errorMensaje = err instanceof Error ? err.message : 'Error al guardar';
          return of(null);
        })
      )
      .subscribe(async (resultado) => {
        this.cargando = false;
        if (!resultado) {
          await this.presentToast(this.errorMensaje);
          return;
        }
        await this.presentToast(`Categoría actualizada: ${nuevoNivel}`);
        this.cargar();
      });
  }

  private async presentToast(message: string): Promise<void> {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'bottom',
    });
    await toast.present();
  }
}
