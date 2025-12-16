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
  IonCheckbox,
  ToastController,
} from '@ionic/angular/standalone';
import { catchError, of, take } from 'rxjs';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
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
    IonCheckbox,
  ],
})
export class LoginPage {
  cargando = false;
  errorMensaje = '';

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
    recordar: [false],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  async ingresar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMensaje = 'Completa email y password validos';
      await this.presentToast(this.errorMensaje);
      return;
    }

    this.cargando = true;
    this.errorMensaje = '';

    const { email, password } = this.form.getRawValue();
    this.auth
      .login({ email: email!, password: password! })
      .pipe(
        take(1),
        catchError((error) => {
          this.errorMensaje = error instanceof Error ? error.message : 'Error al iniciar sesion';
          return of(null);
        })
      )
      .subscribe(async (resultado) => {
        this.cargando = false;
        if (resultado === null) {
          await this.presentToast(this.errorMensaje || 'Credenciales invalidas');
          return;
        }
        await this.presentToast('Sesion iniciada');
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
