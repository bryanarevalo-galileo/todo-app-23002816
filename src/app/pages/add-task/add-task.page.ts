import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonButton, IonContent, IonHeader, IonInput, IonSelect, IonSelectOption, IonTextarea, IonTitle, IonToolbar,
} from '@ionic/angular/standalone';
import { TASK_TYPES, TaskType } from '../../models/task';
import { TaskService } from '../../services/task.service';

/** Formulario para crear una tarea con nombre, descripción y tipo. */
@Component({
  selector: 'app-add-task',
  imports: [ReactiveFormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonInput, IonTextarea, IonSelect, IonSelectOption, IonButton],
  template: `
    <ion-header><ion-toolbar><ion-title>Nueva tarea</ion-title></ion-toolbar></ion-header>
    <ion-content class="ion-padding">
      <form [formGroup]="form" (ngSubmit)="save()">
        <ion-input label="Nombre" labelPlacement="floating" fill="outline" formControlName="name" />
        <ion-textarea class="ion-margin-top" label="Descripción" labelPlacement="floating" fill="outline" formControlName="description" />
        <ion-select class="ion-margin-top" label="Tipo" labelPlacement="floating" fill="outline" formControlName="type">
          @for (type of types; track type) {
            <ion-select-option [value]="type">{{ type }}</ion-select-option>
          }
        </ion-select>
        <ion-button class="ion-margin-top" type="submit" expand="block" [disabled]="form.invalid">Guardar</ion-button>
      </form>
    </ion-content>
  `,
})
export class AddTaskPage {
  private readonly tasks = inject(TaskService);
  private readonly router = inject(Router);

  protected readonly types = TASK_TYPES;
  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    description: ['', [Validators.required, Validators.pattern(/\S/)]],
    type: ['trabajo' as TaskType, Validators.required],
  });

  protected save(): void {
    if (this.form.invalid) return;
    this.tasks.add(this.form.getRawValue());
    this.form.reset({ name: '', description: '', type: 'trabajo' });
    this.router.navigateByUrl('/tareas');
  }
}
