import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBYqQkbhf9X-6p0SIUFS3dW34DvsaZOjiI",
  authDomain: "my-portfolio-gs.firebaseapp.com",
  projectId: "my-portfolio-gs",
  storageBucket: "my-portfolio-gs.firebasestorage.app",
  messagingSenderId: "171300969675",
  appId: "1:171300969675:web:9b9d6b46687a367a208f4e",
  measurementId: "G-9ENRN97TE2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Analytics (Browser Only)
export const analytics = typeof window !== "undefined" ? isSupported().then(yes => yes ? getAnalytics(app) : null) : null;
