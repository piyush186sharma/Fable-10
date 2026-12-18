import dotenv from "dotenv";
dotenv.config();

import { cert, initializeApp, getApps } from "firebase-admin/app";

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!projectId || !clientEmail || !privateKey) {
    throw new Error("Missing Firebase environment variables");
}

const app = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert({
            projectId,
            clientEmail,
            privateKey
        })
    });

export { app };
export default app;