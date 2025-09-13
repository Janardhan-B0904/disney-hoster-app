import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import "firebase/compat/auth"
import "firebase/compat/storage"

const firebaseConfig = {
  apiKey: "AIzaSyAM14hl_LcvaPf1LMhJgu6bodNq4yoM-gU",
  authDomain: "disneyplushotstar-9406d.firebaseapp.com",
  projectId: "disneyplushotstar-9406d",
  storageBucket: "disneyplushotstar-9406d.appspot.com",
  messagingSenderId: "40114725588",
  appId: "1:40114725588:web:c7ca3d1fdf603c32315141",
  measurementId: "G-WK49GLNECJ",
};
const firebaseApp = firebase.initializeApp(firebaseConfig);
const db = firebaseApp.firestore();
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();
const storage = firebase.storage();

 export  { auth, provider, storage };
export default db;