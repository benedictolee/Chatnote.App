import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      // 나머지 값들도 .env에 넣으셨다면 아래처럼 추가하세요.
        // authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        };

        const app = initializeApp(firebaseConfig);
        export const db = getFirestore(app);
        export const storage = getStorage(app);
        