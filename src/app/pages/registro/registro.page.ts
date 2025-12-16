import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText,
  IonSpinner,
  IonButtons,
  IonMenuButton,
  ToastController,
} from '@ionic/angular/standalone';
import { catchError, of, take } from 'rxjs';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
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
    IonButton,
    IonText,
    IonSpinner,
    IonButtons,
    IonMenuButton,
  ],
})
export class RegistroPage {
  cargando = false;
  errorMensaje = '';

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  async registrar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMensaje = 'Completa nombre, email y password validos';
      await this.presentToast(this.errorMensaje);
      return;
    }

    this.cargando = true;
    this.errorMensaje = '';

    const { nombre, email, password } = this.form.getRawValue();
    this.auth
      .register({ nombre: nombre!, email: email!, password: password! })
      .pipe(
        take(1),
        catchError((error) => {
          this.errorMensaje = error instanceof Error ? error.message : 'Error al registrar';
          return of(null);
        })
      )
      .subscribe(async (resultado) => {
        this.cargando = false;
        if (resultado === null) {
          await this.presentToast(this.errorMensaje || 'No se pudo registrar');
          return;
        }
        await this.presentToast('Registro exitoso');
        await this.router.navigateByUrl('/inicio');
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
