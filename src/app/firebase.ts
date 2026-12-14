import { initializeApp } from 'firebase/app';
import { getAuth, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { environment } from '../environments/environment';

// Conecta o app ao projeto do Firebase (dados copiados do console)
const app = initializeApp(environment.firebase);

// Authentication: agora exportado, porque a tela de login, a navbar e o guard usam
export const auth = getAuth(app);

// Banco de dados Cloud Firestore
export const db = getFirestore(app);

// Roda UMA vez, quando o app inicia (veja app.config.ts).
// Espera o Firebase ler o login salvo no navegador: assim, quando a primeira
// tela abrir, auth.currentUser já diz se tem alguém logado.
export async function carregarLogin() {
  await auth.authStateReady();
  // Uma sessão anônima da versão anterior do projeto não vale mais (as regras a recusam)
  if (auth.currentUser?.isAnonymous) {
    await signOut(auth);
  }
}
