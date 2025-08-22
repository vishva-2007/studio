// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "cinesnaps-s5mf2",
  "appId": "1:984349198545:web:45fabe0a72babf196cddf0",
  "storageBucket": "cinesnaps-s5mf2.appspot.com",
  "apiKey": "AIzaSyBD3TiJqMeO3_XzD7VdGNI87oOiXwDvRmk",
  "authDomain": "cinesnaps-s5mf2.firebaseapp.com",
  "measurementId": "G-55118G11V1",
  "messagingSenderId": "984349198545"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { app };
