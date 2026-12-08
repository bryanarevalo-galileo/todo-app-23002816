import { Component } from '@angular/core';
import { IonLabel, IonTabBar, IonTabButton, IonTabs } from '@ionic/angular/standalone';

/** Contenedor con la barra de navegación inferior. */
@Component({
  selector: 'app-tabs',
  imports: [IonTabs, IonTabBar, IonTabButton, IonLabel],
  template: `
    <ion-tabs>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="inicio" href="#/inicio"><ion-label>Inicio</ion-label></ion-tab-button>
        <ion-tab-button tab="agregar" href="#/agregar"><ion-label>Agregar</ion-label></ion-tab-button>
        <ion-tab-button tab="tareas" href="#/tareas"><ion-label>Tareas</ion-label></ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `,
})
export class TabsPage {}
