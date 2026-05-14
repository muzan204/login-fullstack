import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDAtlZGBlTzG_nqOduGmuALK1LBFe9Ni4Q",
    authDomain: "login03-9a752.firebaseapp.com",
    projectId: "login03-9a752",
    storageBucket: "login03-9a752.firebasestorage.app",
    messagingSenderId: "754976505406",
    appId: "1:754976505406:web:317be158eddae0c7655b6f",
    measurementId: "G-MZBFZPEQVB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);