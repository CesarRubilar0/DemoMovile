import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TopNavComponent } from '../../components/top-nav/top-nav.component';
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
  IonTextarea,
  IonInput,
  IonButton,
} from '@ionic/angular/standalone';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-plan',
  templateUrl: './plan.page.html',
  styleUrls: ['./plan.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonMenuButton,
    IonList,
    IonItem,
    IonLabel,
    IonTextarea,
    IonInput,
    IonButton,
    TopNavComponent,
  ],
})
export class PlanPage {
  form = this.fb.group({
    objetivo: ['', [Validators.required, Validators.minLength(4)]],
    reseña: ['', [Validators.required, Validators.minLength(4)]],
    peleadorFavorito: ['', Validators.required],
    lugarPelea: ['', Validators.required],
  });

  constructor(private fb: FormBuilder, private toastCtrl: ToastController) {}

  async guardar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      await this.presentToast('Completa los campos requeridos');
      return;
    }
    // Aqui se enviaria al backend el plan y reseñas
    await this.presentToast('Plan guardado (stub)');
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
