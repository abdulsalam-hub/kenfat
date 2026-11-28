import { initializeApp } from "firebase/app";
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
} from "firebase/app-check";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCws0ub_OWIu2EhMJlDs3wfBKmYJT5kg8M",
  authDomain: "kenfat-schools.firebaseapp.com",
  projectId: "kenfat-schools",
  storageBucket: "kenfat-schools.firebasestorage.app",
  messagingSenderId: "767768801024",
  appId: "1:767768801024:web:a7b9a6fe92c63362a34de5",
  measurementId: "G-32MJMBSQZ8",
};

const app = initializeApp(firebaseConfig);

// App Check must be initialized before any Firebase service is used.
export const appCheck = initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider(
    "6Ld-OgouAAAAANt-EgfE-Cf_M9_pt6qIslmhj5VD"
  ),
  isTokenAutoRefreshEnabled: true,
});

export const auth = getAuth(app);
export const db = getFirestore(app);