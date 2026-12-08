import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonBadge, IonButton, IonCheckbox, IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar,
} from '@ionic/angular/standalone';
import { TaskService } from '../../services/task.service';

/** Lista todas las tareas; permite completarlas, eliminarlas y abrir su detalle. */
@Component({
  selector: 'app-task-list',
  imports: [RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonCheckbox, IonButton, IonBadge],
  template: `
    <ion-header><ion-toolbar><ion-title>Tareas</ion-title></ion-toolbar></ion-header>
    <ion-content>
      @if (tasks.tasks().length === 0) {
        <p class="ion-padding ion-text-center">No hay tareas. Agrega la primera desde la pestaña Agregar.</p>
      }
      <ion-list>
        @for (task of tasks.tasks(); track task.id) {
          <ion-item>
            <ion-checkbox slot="start" [checked]="task.completed" (ionChange)="tasks.toggle(task.id)" aria-label="Completada" />
            <ion-label [routerLink]="['/tareas', task.id]" [style.text-decoration]="task.completed ? 'line-through' : 'none'">
              <h2>{{ task.name }}</h2>
              <p>{{ task.description }}</p>
            </ion-label>
            <ion-badge slot="end" color="medium">{{ task.type }}</ion-badge>
            <ion-button slot="end" fill="clear" color="danger" (click)="tasks.remove(task.id)">Eliminar</ion-button>
          </ion-item>
        }
      </ion-list>
    </ion-content>
  `,
})
export class TaskListPage {
  protected readonly tasks = inject(TaskService);
}
