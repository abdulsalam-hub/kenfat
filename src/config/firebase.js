// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
    getAuth
} from "firebase/auth";
import {
    initializeAppCheck,
    ReCaptchaEnterpriseProvider,
} from "firebase/app-check";
//import { getAnalytics } from "firebase/analytics";

import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
const firebaseConfig = {
    apiKey: "AIzaSyCws0ub_OWIu2EhMJlDs3wfBKmYJT5kg8M",
    authDomain: "kenfat-schools.firebaseapp.com",
    projectId: "kenfat-schools",
    storageBucket: "kenfat-schools.firebasestorage.app",
    messagingSenderId: "767768801024",
    appId: "1:767768801024:web:a7b9a6fe92c63362a34de5",
    measurementId: "G-32MJMBSQZ8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//export const analytics = getAnalytics(app);
export const auth = getAuth(app);

export const db = getFirestore(app);
export const functions = getFunctions(app, "us-central1");
export const appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider("6Ld-OgouAAAAANt-EgfE-Cf_M9_pt6qIslmhj5VD"),
    isTokenAutoRefreshEnabled: true // Set to true to allow auto-refresh.
});