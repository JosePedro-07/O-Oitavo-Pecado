# O Oitavo Pecado — Ficha do Exorcista

Ficha online interativa no estilo Art Déco 1929 / Ordem Paranormal para a campanha **O Oitavo Pecado (Vigília de São Cipriano)**.

## Como publicar no GitHub Pages
1. Suba todos os arquivos deste repositório para o GitHub.
2. Vá em **Settings → Pages**.
3. Em **Branch**, selecione `main` e `/ (root)`, depois clique em **Save**.

## Como ativar o banco de dados em tempo real (Firebase)
1. Crie um projeto grátis em [Firebase Console](https://console.firebase.google.com/).
2. Ative o **Cloud Firestore** e cole o conteúdo de `firestore.rules` na aba **Rules**.
3. Em **Configurações do Projeto → Seus apps → Web**, copie o objeto `firebaseConfig`.
4. Cole as chaves dentro de `firebase-config.js` e faça commit no GitHub.