import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
  signOut
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  addDoc,
  updateDoc,
  deleteDoc,
  orderBy
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Google OAuth Provider (Core scopes only for Phase 1)
const provider = new GoogleAuthProvider();

let isSigningIn = false;
let cachedAccessToken: string | null = null;

// Initialize Auth listener and restore session
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  // Let's try to restore the token if possible, or wait for the user to login.
  // We'll also store the google access token in sessionStorage temporarily just for persistence across page refreshes
  const storedToken = sessionStorage.getItem('google_access_token');
  if (storedToken) {
    cachedAccessToken = storedToken;
  }

  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else {
        // If we have a user but no access token, we might need a re-auth or we fallback.
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      sessionStorage.removeItem('google_access_token');
      if (onAuthFailure) onAuthFailure();
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to get Google Access Token from Firebase Auth');
    }
    cachedAccessToken = credential.accessToken;
    sessionStorage.setItem('google_access_token', cachedAccessToken);
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.log('Sign in error:', error?.message || error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const logout = async () => {
  await signOut(auth);
  cachedAccessToken = null;
  sessionStorage.removeItem('google_access_token');
};

export const getAccessToken = (): string | null => {
  return cachedAccessToken;
};

// Firestore helper functions
export { db, auth };

// Tasks Collection API
export const getTasks = async (userId: string) => {
  const q = query(
    collection(db, 'tasks'),
    where('userId', '==', userId)
  );
  const snapshot = await getDocs(q);
  const tasks = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
  return tasks.sort((a: any, b: any) => {
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });
};

export const saveTask = async (taskData: any) => {
  if (taskData.id) {
    const docRef = doc(db, 'tasks', taskData.id);
    await setDoc(docRef, taskData, { merge: true });
    return taskData.id;
  } else {
    const colRef = collection(db, 'tasks');
    const docRef = await addDoc(colRef, taskData);
    return docRef.id;
  }
};

export const deleteTask = async (taskId: string) => {
  await deleteDoc(doc(db, 'tasks', taskId));
};

// Agent State Persistence
export const getLatestCycle = async (userId: string) => {
  const docRef = doc(db, 'agentState', userId);
  const snap = await getDoc(docRef);
  if (snap.exists()) {
    return snap.data().latestCycle;
  }
  return null;
};

export const saveLatestCycle = async (userId: string, cycleData: any) => {
  const docRef = doc(db, 'agentState', userId);
  await setDoc(docRef, { latestCycle: cycleData }, { merge: true });
};
