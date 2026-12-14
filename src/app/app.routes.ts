import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { auth } from './firebase';
import { AlunoForm } from './pages/aluno-form/aluno-form';
import { AlunoLista } from './pages/aluno-lista/aluno-lista';
import { Login } from './pages/login/login';

// Guard: roda antes de abrir a rota e decide se ela pode abrir.
// Quem está logado passa (true); quem não está vai para /login.
function exigeLogin() {
  if (auth.currentUser) {
    return true;
  }
  return inject(Router).createUrlTree(['/login']);
}

export const routes: Routes = [
  { path: '', redirectTo: 'alunos', pathMatch: 'full' },
  { path: 'login', title: 'Entrar', component: Login },
  { path: 'alunos', title: 'Alunos', component: AlunoLista, canActivate: [exigeLogin] },
  { path: 'alunos/novo', title: 'Novo aluno', component: AlunoForm, canActivate: [exigeLogin] },
  { path: 'alunos/:id/editar', title: 'Editar aluno', component: AlunoForm, canActivate: [exigeLogin] },
  { path: '**', redirectTo: 'alunos' },
];
