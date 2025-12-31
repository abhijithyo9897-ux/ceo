import { Routes } from '@angular/router';
import { EmployeeRegistrationComponent } from './features/employee-registration/employee-registration.component';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'employees/register',
    pathMatch: 'full'
  },
  {
    path: 'employees/register',
    component: EmployeeRegistrationComponent
  },
  {
    path: '**',
    redirectTo: 'employees/register'
  }
];
