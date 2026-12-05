
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZTuyCaRUUVa2IJdtT_KfXMn8zP-Qceas",
  authDomain: "campuslift-ca2.firebaseapp.com",
  projectId: "campuslift-ca2",
  storageBucket: "campuslift-ca2.firebasestorage.app",
  messagingSenderId: "643235817919",
  appId: "1:643235817919:web:c551f38d82d5858b41d90a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = Platform.OS === 'web'
  ? getAuth(app)
  : initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage)
    });

// Initialize Firestore
export const db = getFirestore(app);
