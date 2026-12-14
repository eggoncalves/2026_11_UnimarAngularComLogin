import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);

  // Quem está logado (null = ninguém)
  protected readonly usuario = signal<User | null>(null);

  constructor() {
    // O Firebase chama esta função na abertura, a cada login e a cada logout
    onAuthStateChanged(auth, (usuario) => this.usuario.set(usuario));
  }

  protected async sair() {
    // 1º sai da tela de alunos (o ngOnDestroy fecha o ouvinte do Firestore)
    // 2º encerra a sessão
    await this.router.navigate(['/login']);
    await signOut(auth);
  }
}
