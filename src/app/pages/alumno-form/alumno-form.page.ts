import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonNote,
  IonText,
  IonSpinner,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonButtons,
  IonMenuButton,
  ToastController,
  AlertController,
} from '@ionic/angular/standalone';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';
import { catchError, of, take } from 'rxjs';

import { MuayThaiService } from '../../services/muay-thai.service';
import { Alumno, Nivel } from '../../models/alumno';
import { TopNavComponent } from '../../components/top-nav/top-nav.component';

@Component({
  selector: 'app-alumno-form',
  templateUrl: './alumno-form.page.html',
  styleUrls: ['./alumno-form.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonNote,
    IonText,
    IonSpinner,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonImg,
    IonButtons,
    IonMenuButton,
    TopNavComponent,
  ],
})
export class AlumnoFormPage implements OnInit {
  readonly niveles: Nivel[] = ['Basico', 'Intermedio', 'Avanzado'];

  fotoPreview?: string;
  cargando = false;
  modoEdicion = false;
  alumnoId?: number;
  errorMensaje = '';

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    nivel: ['Basico' as Nivel, Validators.required],
    fotoPerfil: ['', Validators.required],
    latitud: [null as number | null, Validators.required],
    longitud: [null as number | null, Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private servicio: MuayThaiService,
    private route: ActivatedRoute,
    private router: Router,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.modoEdicion = true;
      this.alumnoId = Number(idParam);
      this.cargarAlumno(this.alumnoId);
    }
  }

  private cargarAlumno(id: number): void {
    this.cargando = true;
    this.servicio
      .obtenerAlumno(id)
      .pipe(
        take(1),
        catchError((error) => {
          this.mensajeDeError(error);
          return of(null);
        })
      )
      .subscribe((alumno) => {
        this.cargando = false;
        if (!alumno) return;
        this.form.patchValue({
          nombre: alumno.nombre,
          nivel: alumno.nivel,
          fotoPerfil: alumno.fotoPerfil,
          latitud: alumno.latitud,
          longitud: alumno.longitud,
        });
        this.fotoPreview = this.aSeguraDataUrl(alumno.fotoPerfil);
      });
  }

  async tomarFoto(): Promise<void> {
    try {
      const photo = await Camera.getPhoto({
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
        quality: 70,
        allowEditing: false,
      });

      const base64 = photo.base64String;
      if (!base64) throw new Error('No se obtuvo la imagen desde la camara');

      this.form.patchValue({ fotoPerfil: base64 });
      this.fotoPreview = this.aSeguraDataUrl(base64, photo.format ?? 'jpeg');
      await this.presentToast('Foto capturada');
    } catch (error) {
      this.mensajeDeError(error);
      await this.presentToast(this.errorMensaje);
    }
  }

  async obtenerUbicacion(): Promise<void> {
    try {
      const { coords } = await Geolocation.getCurrentPosition({ enableHighAccuracy: true });
      this.form.patchValue({
        latitud: coords.latitude,
        longitud: coords.longitude,
      });
      await this.presentToast('Ubicacion obtenida');
    } catch (error) {
      this.mensajeDeError(error);
      await this.presentToast(this.errorMensaje);
    }
  }

  async guardar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMensaje = 'Completa los campos obligatorios';
      await this.presentToast(this.errorMensaje);
      return;
    }

    const alumno = this.form.getRawValue() as Alumno;
    this.cargando = true;

    const accion$ = this.modoEdicion && this.alumnoId
      ? this.servicio.modificarAlumno(this.alumnoId, alumno)
      : this.servicio.crearAlumno(alumno);

    accion$
      .pipe(
        take(1),
        catchError((error) => {
          this.mensajeDeError(error);
          return of(null);
        })
      )
      .subscribe(async (resultado) => {
        this.cargando = false;
        if (!resultado) {
          await this.presentToast(this.errorMensaje);
          return;
        }
        await this.presentToast(this.modoEdicion ? 'Alumno actualizado' : 'Alumno creado');
        await this.router.navigateByUrl('/home');
      });
  }

  abrirMapsDesdeForm(): void {
    const { latitud, longitud } = this.form.getRawValue();
    if (latitud != null && longitud != null) {
      const url = `https://www.google.com/maps?q=${latitud},${longitud}`;
      window.open(url, '_blank');
    }
  }

  async confirmarEliminar(): Promise<void> {
    if (!this.modoEdicion || !this.alumnoId) return;

    const alerta = await this.alertCtrl.create({
      header: 'Eliminar alumno',
      message: 'Esta accion no se puede deshacer. ¿Deseas continuar?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => this.eliminar(),
        },
      ],
    });

    await alerta.present();
  }

  private eliminar(): void {
    if (!this.alumnoId) return;
    this.cargando = true;
    this.servicio
      .eliminarAlumno(this.alumnoId)
      .pipe(
        take(1),
        catchError((error) => {
          this.mensajeDeError(error);
          return of(null);
        })
      )
      .subscribe(async (resultado) => {
        this.cargando = false;
        if (resultado === null) {
          await this.presentToast(this.errorMensaje);
          return;
        }
        await this.presentToast('Alumno eliminado');
        await this.router.navigateByUrl('/home');
      });
  }

  private mensajeDeError(error: unknown): void {
    if (error instanceof Error) {
      this.errorMensaje = error.message;
      return;
    }
    this.errorMensaje = 'Se produjo un error inesperado';
  }

  private aSeguraDataUrl(base64: string, formato: string = 'jpeg'): string {
    const prefijo = base64.startsWith('data:') ? '' : `data:image/${formato};base64,`;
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
