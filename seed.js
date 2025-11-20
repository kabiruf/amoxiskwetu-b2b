/* eslint-env node */
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const shuttleRoutes = [
  {
    name: 'Campus Loop',
    stops: [
      { name: 'Main Campus Gate', lat: 34.0522, lng: -118.2437 },
      { name: 'Library', lat: 34.0532, lng: -118.2447 },
      { name: 'Student Union', lat: 34.0542, lng: -118.2457 },
    ],
  },
  {
    name: 'City Center Express',
    stops: [
      { name: 'Downtown Station', lat: 34.0552, lng: -118.2467 },
      { name: 'Financial District', lat: 34.0562, lng: -118.2477 },
      { name: 'Arts District', lat: 34.0572, lng: -118.2487 },
    ],
  },
  {
    name: 'North Campus Connector',
    stops: [
      { name: 'North Campus Dorms', lat: 34.0582, lng: -118.2497 },
      { name: 'Engineering Building', lat: 34.0592, lng: -118.2507 },
      { name: 'Medical Center', lat: 34.0602, lng: -118.2517 },
    ],
  },
];

const seedShuttleRoutes = async () => {
  const shuttleRoutesCollection = collection(db, 'shuttleRoutes');
  for (const route of shuttleRoutes) {
    await addDoc(shuttleRoutesCollection, route);
  }
  console.log('Shuttle routes seeded successfully!');
  process.exit(0);
};

seedShuttleRoutes();
