import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  GoogleAuthProvider,
  UserCredential,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import { auth } from '../../firebase';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  // O Firebase exige senha com pelo menos 6 caracteres
  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
  });

  protected readonly ocupado = signal(false);
  protected readonly erro = signal('');

  // true quando o campo foi tocado e está inválido (deixa a borda vermelha)
  protected invalido(campo: string) {
    const controle = this.form.get(campo);
    return !!controle && controle.touched && controle.invalid;
  }

  // Abre a janela do Google para escolher a conta
  protected entrarComGoogle() {
    this.aguardarLogin(signInWithPopup(auth, new GoogleAuthProvider()));
  }

  // Entra com uma conta de e-mail/senha que já existe
  protected entrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const dados = this.form.getRawValue();
    this.aguardarLogin(signInWithEmailAndPassword(auth, dados.email, dados.senha));
  }

  // Cria uma conta de e-mail/senha (e já entra com ela)
  protected criarConta() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const dados = this.form.getRawValue();
    this.aguardarLogin(createUserWithEmailAndPassword(auth, dados.email, dados.senha));
  }

  // Espera o login terminar: se deu certo, abre a lista; se não, mostra o erro
  private async aguardarLogin(login: Promise<UserCredential>) {
    this.erro.set('');
    this.ocupado.set(true);
    try {
      await login;
      await this.router.navigate(['/alunos']);
    } catch (erro) {
      this.erro.set('Não foi possível entrar: ' + erro);
    } finally {
      this.ocupado.set(false);
    }
  }
}
