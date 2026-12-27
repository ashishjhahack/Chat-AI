import "dotenv/config";
import { cert, initializeApp } from "firebase-admin";

// firebase is used for authentication and authorization of users in the application. It provides a secure way to manage user identities and access control. The firebase-admin package is used to interact with Firebase services, such as authentication, from a server-side environment.
export const app=initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n")
  })
});
