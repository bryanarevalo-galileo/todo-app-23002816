import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

/** Raíz de la app: delega todo en el enrutador de Ionic. */
@Component({
  selector: 'app-root',
  template: '<ion-app><ion-router-outlet /></ion-app>',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {}
