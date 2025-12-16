import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonMenuButton,
  IonList,
  IonItem,
  IonLabel,
  IonAvatar,
  IonText,
  IonRefresher,
  IonRefresherContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonFab,
  IonFabButton,
  IonSpinner,
  AlertController,
  ToastController,
} from '@ionic/angular/standalone';

import { Alumno } from '../models/alumno';
import { MuayThaiService } from '../services/muay-thai.service';
import { AuthService } from '../services/auth.service';
import { TopNavComponent } from '../components/top-nav/top-nav.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonAvatar,
    IonText,
    IonRefresher,
    IonRefresherContent,
    IonButtons,
    IonButton,
    IonIcon,
    IonFab,
    IonFabButton,
    IonSpinner,
    TopNavComponent,
  ],
})
export class HomePage implements OnInit {
  alumnos: Alumno[] = [];
  cargando = false;
  errorMensaje = '';

  constructor(
    private servicio: MuayThaiService,
    private auth: AuthService,
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  async cargar(event?: CustomEvent): Promise<void> {
    this.cargando = !event;
    this.errorMensaje = '';

    this.servicio
      .listarAlumnos()
      .subscribe({
        next: (data) => {
          this.alumnos = data;
          this.cargando = false;
          event?.detail.complete();
        },
        error: async (err) => {
          this.cargando = false;
          event?.detail.complete();
          this.errorMensaje = err instanceof Error ? err.message : 'No se pudo cargar la lista';
          await this.presentToast(this.errorMensaje);
        },
      });
  }

  nuevo(): void {
    this.router.navigateByUrl('/alumnos');
  }

  editar(alumno: Alumno): void {
    if (!alumno.id) return;
    this.router.navigate(['/alumnos', alumno.id]);
  }

  abrirMaps(alumno: Alumno): void {
    const url = `https://www.google.com/maps?q=${alumno.latitud},${alumno.longitud}`;
    window.open(url, '_blank');
  }

  async confirmarEliminar(alumno: Alumno): Promise<void> {
    if (!alumno.id) return;
    const alerta = await this.alertCtrl.create({
      header: 'Eliminar alumno',
      message: `¿Eliminar a ${alumno.nombre}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => this.eliminar(alumno.id as number),
        },
      ],
    });

    await alerta.present();
  }

  private eliminar(id: number): void {
    this.cargando = true;
    this.servicio.eliminarAlumno(id).subscribe({
      next: async () => {
        await this.presentToast('Alumno eliminado');
        this.cargar();
      },
      error: async (err) => {
        this.cargando = false;
        this.errorMensaje = err instanceof Error ? err.message : 'Error al eliminar';
        await this.presentToast(this.errorMensaje);
      },
    });
  }

  async logout(): Promise<void> {
    this.auth.logout().subscribe(async () => {
      await this.router.navigateByUrl('/login');
    });
  }

  aSeguraDataUrl(base64?: string): string {
    if (!base64) return '';
    const prefijo = base64.startsWith('data:') ? '' : 'data:image/jpeg;base64,';
    return `${prefijo}${base64}`;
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
