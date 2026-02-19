import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent
    // Temporarily removed AuthGuard - add back when login is implemented
    // canActivate: [AuthGuard]
  },
  // TODO: Create these modules when implementing login, tasks, and folders pages
  // {
  //   path: 'login',
  //   loadChildren: () => import('./pages/auth/auth.module').then(m => m.AuthModule)
  // },
  // {
  //   path: 'tasks',
  //   loadChildren: () => import('./pages/tasks/tasks.module').then(m => m.TasksModule),
  //   canActivate: [AuthGuard]
  // },
  // {
  //   path: 'folders',
  //   loadChildren: () => import('./pages/folders/folders.module').then(m => m.FoldersModule),
  //   canActivate: [AuthGuard]
  // },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
