
import { cert, initializeApp, getApps } from "firebase-admin/app";

let app;

if (getApps().length === 0) {
    app = initializeApp({
        credential: cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n")
        })
    });
} else {
    app = getApps()[0];
}

export { app };
export default app;
