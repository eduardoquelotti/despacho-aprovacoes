# Despacho – Aprovações

App estático (GitHub Pages) com login e banco no Firebase (Auth + Firestore).

- `config.js`: configuração web do Firebase e e-mails de administrador.
- `firestore.rules`: regras de segurança (colar no console do Firebase).
- Aba PRIORIZAÇÃO: coleção `priorizacao` (campo `prioridade` 1..n), importada do arquivo de Convênios e UBS.
- Dados: importados pelo admin no próprio app (botão **Importar planilha**); não ficam no repositório.
