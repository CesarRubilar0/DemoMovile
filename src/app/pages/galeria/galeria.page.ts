import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonButtons,
  IonMenuButton,
  IonSpinner,
  IonText,
} from '@ionic/angular/standalone';

import { MuayThaiService } from '../../services/muay-thai.service';
import { Alumno } from '../../models/alumno';
import { TopNavComponent } from '../../components/top-nav/top-nav.component';

@Component({
  selector: 'app-galeria',
  templateUrl: './galeria.page.html',
  styleUrls: ['./galeria.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonImg,
    IonButtons,
    TopNavComponent,
    IonMenuButton,
    IonSpinner,
    IonText,
  ],
})
export class GaleriaPage implements OnInit {
  alumnos: Alumno[] = [];
  cargando = false;
  errorMensaje = '';

  constructor(private servicio: MuayThaiService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando = true;
    this.servicio.listarAlumnos().subscribe({
      next: (data) => {
        this.alumnos = data;
        this.cargando = false;
      },
      error: (err) => {
        this.cargando = false;
        this.errorMensaje = err instanceof Error ? err.message : 'No se pudo cargar la galeria';
      },
    });
  }

  aSeguraDataUrl(base64?: string): string {
    if (!base64) return '';
    const prefijo = base64.startsWith('data:') ? '' : 'data:image/jpeg;base64,';
    return `${prefijo}${base64}`;
  }
}
