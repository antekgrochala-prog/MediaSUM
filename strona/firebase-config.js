// Wklej tutaj config z Firebase Console → Ustawienia projektu → Twoje aplikacje → Web app.
// Te wartości nie są tajne (Firebase ma je publiczne z założenia). Dostęp chronią reguły w firestore.rules.
export const firebaseConfig = {
  apiKey: "WKLEJ_TUTAJ",
  authDomain: "WKLEJ_TUTAJ.firebaseapp.com",
  projectId: "WKLEJ_TUTAJ",
  storageBucket: "WKLEJ_TUTAJ.firebasestorage.app",
  messagingSenderId: "WKLEJ_TUTAJ",
  appId: "WKLEJ_TUTAJ"
};

// Osoba z ekipy (id z kolekcji people), z którą łączy się konto pierwszego admina przy pierwszym logowaniu.
export const BOOTSTRAP_PERSON_ID = "antua";
