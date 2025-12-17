// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBCi1Y_Ek57RFIZmhKfe0gsu0Cpj7ZrUOM",
  authDomain: "my-todoapp-bd313.firebaseapp.com",
  databaseURL: "https://my-todoapp-bd313-default-rtdb.firebaseio.com",
  projectId: "my-todoapp-bd313",
  storageBucket: "my-todoapp-bd313.firebasestorage.app",
  messagingSenderId: "563845293016",
  appId: "1:563845293016:web:3f2d75e80ea7912773c8ad",
  measurementId: "G-BQ12XMYW3S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default firebaseConfig;