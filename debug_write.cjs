const { initializeApp } = require('firebase/app');
const { getFirestore, doc, setDoc } = require('firebase/firestore');
const fs = require('fs');

const envText = fs.readFileSync('../maize-app/.env', 'utf8');
const env = {};
envText.split('\n').filter(Boolean).forEach(line => {
  const [key, ...vals] = line.split('=');
  if(key && !key.startsWith('#')) env[key.trim()] = vals.join('=').trim().replace(/'|"/g, '');
});

const firebaseConfig = {
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function testWrite() {
    console.log("Attempting test write to Firestore...");
    try {
        await setDoc(doc(db, 'users', 'test_debug_id'), {
            email: 'test@example.com',
            username: 'TestDebug',
            role: 'farmer',
            createdAt: new Date().toISOString()
        });
        console.log("Write succeeded! Firestore is NOT hanging on writes.");
    } catch (err) {
        console.error("Write failed! Error details:", err);
    }
    process.exit(0);
}

// Timeout to detect hang
setTimeout(() => {
    console.error("Write HUNG indefinitely (Timeout reached after 10s)!");
    process.exit(1);
}, 10000);

testWrite();
