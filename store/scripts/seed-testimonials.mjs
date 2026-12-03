import { readFileSync } from "node:fs";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, writeBatch } from "firebase/firestore";
import { testimonials } from "./testimonials.mjs";

function loadFirebaseConfig() {
  const text = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
  const env = {};
  for (const line of text.split(/\r?\n/)) {
    const match = line.match(/^\s*(VITE_FIREBASE\w+)\s*=\s*"([^"]+)"/);
    if (match) env[match[1]] = match[2];
  }
  const config = {
    apiKey: env.VITE_FIREBASEapiKey,
    authDomain: env.VITE_FIREBASEauthDomain,
    projectId: env.VITE_FIREBASEprojectId,
    storageBucket: env.VITE_FIREBASEstorageBucket,
    messagingSenderId: env.VITE_FIREBASEmessagingSenderId,
    appId: env.VITE_FIREBASEappId,
  };
  if (!config.projectId || !config.apiKey) {
    throw new Error("Firebase config is missing from .env.local");
  }
  return config;
}

const firebaseConfig = loadFirebaseConfig();
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const batch = writeBatch(db);

for (const { id, ...data } of testimonials) {
  batch.set(doc(db, "testimonials", id), data);
}

await batch.commit();
console.log(`Wrote ${testimonials.length} testimonials.`);
process.exit(0);
