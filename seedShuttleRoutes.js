/* eslint-env node */
import { collection, addDoc } from 'firebase/firestore';
import { db } from './src/firebase.js';

const seedShuttleRoutes = async () => {
  const routes = [
    {
      name: 'Campus Loop',
      color: 'blue',
      path: [
        { lat: 51.505, lng: -0.09 },
        { lat: 51.51, lng: -0.1 },
        { lat: 51.51, lng: -0.12 },
      ],
    },
    {
      name: 'Town Express',
      color: 'red',
      path: [
        { lat: 51.505, lng: -0.09 },
        { lat: 51.5, lng: -0.08 },
        { lat: 51.495, lng: -0.09 },
      ],
    },
  ];

  try {
    const shuttleRoutesCollection = collection(db, 'shuttleRoutes');
    for (const route of routes) {
      await addDoc(shuttleRoutesCollection, route);
    }
    console.log('Shuttle routes seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding shuttle routes:', error);
    process.exit(1);
  }
};

seedShuttleRoutes();