import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonTitle, IonToolbar,
} from '@ionic/angular/standalone';
import { TaskService } from '../../services/task.service';

/** Pantalla de inicio: resumen de tareas pendientes y completadas. */
@Component({
  selector: 'app-home',
  imports: [RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton],
  template: `
    <ion-header><ion-toolbar><ion-title>Mis tareas</ion-title></ion-toolbar></ion-header>
    <ion-content class="ion-padding">
      <ion-card>
        <ion-card-header><ion-card-title>Pendientes</ion-card-title></ion-card-header>
        <ion-card-content><strong data-testid="pending-count">{{ tasks.pending().length }}</strong></ion-card-content>
      </ion-card>
      <ion-card>
        <ion-card-header><ion-card-title>Completadas</ion-card-title></ion-card-header>
        <ion-card-content><strong data-testid="completed-count">{{ tasks.completed().length }}</strong></ion-card-content>
      </ion-card>
      <ion-button expand="block" routerLink="/agregar">Agregar tarea</ion-button>
      <ion-button expand="block" fill="outline" routerLink="/tareas">Ver tareas</ion-button>
    </ion-content>
  `,
})
export class HomePage {
  protected readonly tasks = inject(TaskService);
}
