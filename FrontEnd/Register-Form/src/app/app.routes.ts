import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register';
import { UserListComponent } from './user-list/user-list';
import { UserView } from './user-view/user-view';

export const routes: Routes = [
  { path: '', redirectTo: '/register', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent },
  { path: 'users', component: UserListComponent },
  { path: 'register/:id', component: RegisterComponent },
  { path: 'user/view/:id', component: UserView }
];
