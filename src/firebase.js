import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {

    apiKey: "AIzaSyCJeAMgblECs0w_IX3xZ_03DqOU5rgH0nI",
    authDomain: "login-system-717f6.firebaseapp.com",
    projectId: "login-system-717f6",
    storageBucket: "login-system-717f6.firebasestorage.app",
    messagingSenderId: "780343140992",
    appId: "1:780343140992:web:224cdd95d9ef9920f03c65"

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);