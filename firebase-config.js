// Cole aqui as credenciais do seu projeto Firebase (Firestore Web App).
// Enquanto ficar com "SEU_API_KEY", o site roda normalmente em modo Local (localStorage).
const FIREBASE_CONFIG = {
  apiKey: "SEU_API_KEY",
  authDomain: "SEU_PROJETO.firebaseapp.com",
  projectId: "SEU_PROJETO",
  storageBucket: "SEU_PROJETO.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:xxxxxxxx"
};

window.CLOUD_DB = {
  enabled: false,
  async init(onRemoteUpdate) {
    if (!FIREBASE_CONFIG.apiKey || FIREBASE_CONFIG.apiKey === "SEU_API_KEY") {
      return false;
    }
    try {
      const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js");
      const { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot } =
        await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js");

      const app = initializeApp(FIREBASE_CONFIG);
      const db = getFirestore(app);
      const colRef = collection(db, "exorcistas");

      this.saveChar = (char) => setDoc(doc(db, "exorcistas", char.id), char, { merge: true });
      this.removeChar = (id) => deleteDoc(doc(db, "exorcistas", id));
      this.enabled = true;

      onSnapshot(colRef, (snapshot) => {
        const list = [];
        snapshot.forEach((d) => list.push(d.data()));
        if (onRemoteUpdate) onRemoteUpdate(list);
      });
      return true;
    } catch (err) {
      console.warn("Firebase indisponível, usando modo local:", err);
      return false;
    }
  },
  saveChar: async () => {},
  removeChar: async () => {}
};