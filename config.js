// Configuração do Firebase (pública por natureza — a segurança está no login + regras do Firestore)
export const firebaseConfig = {
  apiKey: "AIzaSyBTPlUckCv1Gua6V5SxGpeKr4ea9mOln3k",
  authDomain: "despacho-aprovacoes.firebaseapp.com",
  projectId: "despacho-aprovacoes",
  storageBucket: "despacho-aprovacoes.firebasestorage.app",
  messagingSenderId: "80855724099",
  appId: "1:80855724099:web:f5897b7eef1cb4471ee4f6"
};
// Quem vê o botão "Importar planilha" (precisa bater com a regra admin() do Firestore)
export const ADMIN_EMAILS = ["eduardoquelotti@gmail.com"];
