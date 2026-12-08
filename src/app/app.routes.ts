import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tabs/tabs.page').then((m) => m.TabsPage),
    children: [
      { path: 'inicio', loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
      { path: 'agregar', loadComponent: () => import('./pages/add-task/add-task.page').then((m) => m.AddTaskPage) },
      { path: 'tareas', loadComponent: () => import('./pages/task-list/task-list.page').then((m) => m.TaskListPage) },
      { path: 'tareas/:id', loadComponent: () => import('./pages/task-detail/task-detail.page').then((m) => m.TaskDetailPage) },
      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    ],
  },
];
