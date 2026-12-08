import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  IonBackButton, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar,
} from '@ionic/angular/standalone';
import { TaskService } from '../../services/task.service';

/** Muestra nombre, descripción, tipo y estado de una tarea. */
@Component({
  selector: 'app-task-detail',
  imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonList, IonItem, IonLabel],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button defaultHref="/tareas" text="Atrás" /></ion-buttons>
        <ion-title>Detalle</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      @if (task(); as t) {
        <ion-list>
          <ion-item><ion-label><p>Nombre</p><h2>{{ t.name }}</h2></ion-label></ion-item>
          <ion-item><ion-label class="ion-text-wrap"><p>Descripción</p><h2>{{ t.description }}</h2></ion-label></ion-item>
          <ion-item><ion-label><p>Tipo</p><h2>{{ t.type }}</h2></ion-label></ion-item>
          <ion-item><ion-label><p>Estado</p><h2>{{ t.completed ? 'Completada' : 'Pendiente' }}</h2></ion-label></ion-item>
        </ion-list>
      } @else {
        <p class="ion-padding">La tarea no existe.</p>
      }
    </ion-content>
  `,
})
export class TaskDetailPage {
  private readonly tasks = inject(TaskService);
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id') ?? '';

  protected readonly task = computed(() => this.tasks.tasks().find((t) => t.id === this.id));
}
