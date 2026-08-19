import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  getDocFromServer,
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../firebase-applet-config.json';
import { SavedMeetingDraw } from './types';

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firestore with custom database ID specified in config
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// Error Handling Definition
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
}

// Connection test on boot
export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firebase client is offline, using cached/local state.');
    }
    return false;
  }
}

const DRAWS_COLLECTION = 'saved_draws';

/**
 * Subscribe to saved draws in real-time ordered by createdAt desc
 */
export function subscribeToSavedDraws(
  onUpdate: (draws: SavedMeetingDraw[]) => void,
  onError?: (error: Error) => void
): () => void {
  const q = query(collection(db, DRAWS_COLLECTION), orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      const draws: SavedMeetingDraw[] = [];
      snapshot.forEach((docSnap) => {
        draws.push(docSnap.data() as SavedMeetingDraw);
      });
      onUpdate(draws);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, DRAWS_COLLECTION);
      if (onError && error instanceof Error) {
        onError(error);
      }
    }
  );
}

/**
 * Save a new or updated meeting draw to Firestore
 */
export async function saveMeetingDrawToFirebase(draw: SavedMeetingDraw): Promise<void> {
  const docRef = doc(db, DRAWS_COLLECTION, draw.id);
  try {
    await setDoc(docRef, draw);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${DRAWS_COLLECTION}/${draw.id}`);
    throw error;
  }
}

/**
 * Delete a meeting draw from Firestore
 */
export async function deleteMeetingDrawFromFirebase(id: string): Promise<void> {
  const docRef = doc(db, DRAWS_COLLECTION, id);
  try {
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${DRAWS_COLLECTION}/${id}`);
    throw error;
  }
}
