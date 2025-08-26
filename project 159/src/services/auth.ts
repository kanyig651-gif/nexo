import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { User } from '@/types';

// Helper function to check if Firebase is available
const isFirebaseAvailable = () => {
  return auth && db;
};

export const signIn = async (email: string, password: string) => {
  if (!isFirebaseAvailable()) {
    throw new Error('Firebase not configured. Please set up your environment variables.');
  }
  
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

export const signUp = async (
  email: string, 
  password: string, 
  displayName: string, 
  role: 'customer' | 'station_owner'
) => {
  if (!isFirebaseAvailable()) {
    throw new Error('Firebase not configured. Please set up your environment variables.');
  }
  
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    await updateProfile(user, { displayName });
    
    const userData: User = {
      uid: user.uid,
      email: user.email!,
      displayName,
      role,
    };
    
    await setDoc(doc(db, 'users', user.uid), userData);
    return user;
  } catch (error) {
    throw error;
  }
};

export const logout = async () => {
  if (!isFirebaseAvailable()) {
    throw new Error('Firebase not configured. Please set up your environment variables.');
  }
  
  try {
    await signOut(auth);
  } catch (error) {
    throw error;
  }
};

export const resetPassword = async (email: string) => {
  if (!isFirebaseAvailable()) {
    throw new Error('Firebase not configured. Please set up your environment variables.');
  }
  
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw error;
  }
};

export const getUserData = async (uid: string): Promise<User | null> => {
  if (!isFirebaseAvailable()) {
    console.warn('Firebase not configured. Cannot fetch user data.');
    return null;
  }
  
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    return userDoc.exists() ? userDoc.data() as User : null;
  } catch (error) {
    console.error('Error fetching user data:', error);
    return null;
  }
};