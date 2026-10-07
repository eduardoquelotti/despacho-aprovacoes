// Configuração do Firebase (pública por natureza — a segurança está no login + regras do Firestore)
export const firebaseConfig = {
  apiKey: "PREENCHER",
  authDomain: "PREENCHER",
  projectId: "PREENCHER",
  storageBucket: "PREENCHER",
  messagingSenderId: "PREENCHER",
  appId: "PREENCHER"
};
// Quem vê o botão "Importar planilha" (precisa bater com a regra admin() do Firestore)
export const ADMIN_EMAILS = ["eduardoquelotti@gmail.com"];
