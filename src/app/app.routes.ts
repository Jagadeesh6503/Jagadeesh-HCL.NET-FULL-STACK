import { Routes } from '@angular/router';
import path from 'path/win32';
import { Login } from './login/login';
import { RegisterComponent } from './register/register';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'register', component: RegisterComponent }
];
