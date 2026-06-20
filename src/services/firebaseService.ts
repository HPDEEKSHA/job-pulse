import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  GoogleAuthProvider, 
  signInWithPopup, 
  User as FirebaseUser,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  deleteDoc,
  orderBy
} from 'firebase/firestore';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: string;
  skills: string[];
  experience: string;
  preferredLocation: string;
  isAdmin?: boolean;
}

export interface SavedReport {
  id: string;
  userId: string;
  title: string;
  category: string;
  timestamp: string;
  format: 'PDF' | 'CSV' | 'Excel';
  summary?: string;
  data: any;
}

// Check for Firebase applet configuration
let firebaseConfig: any = null;

// Dual code: Real Firebase vs Simulated Local Layer
let isRealFirebase = false;
let authInstance: any = null;
let dbInstance: any = null;

try {
  // Try to load from environment variables or window configs
  const metaEnv = (import.meta as any)['env'] || {};
  const procEnv = (typeof process !== 'undefined' ? process.env : {}) || {};
  
  const apiKey = metaEnv.VITE_FIREBASE_API_KEY || (procEnv as any).VITE_FIREBASE_API_KEY;
  const authDomain = metaEnv.VITE_FIREBASE_AUTH_DOMAIN || (procEnv as any).VITE_FIREBASE_AUTH_DOMAIN;
  const projectId = metaEnv.VITE_FIREBASE_PROJECT_ID || (procEnv as any).VITE_FIREBASE_PROJECT_ID;
  const storageBucket = metaEnv.VITE_FIREBASE_STORAGE_BUCKET || (procEnv as any).VITE_FIREBASE_STORAGE_BUCKET;
  const messagingSenderId = metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || (procEnv as any).VITE_FIREBASE_MESSAGING_SENDER_ID;
  const appId = metaEnv.VITE_FIREBASE_APP_ID || (procEnv as any).VITE_FIREBASE_APP_ID;

  if (apiKey && projectId) {
    firebaseConfig = {
      apiKey,
      authDomain,
      projectId,
      storageBucket,
      messagingSenderId,
      appId
    };
  }
} catch (e) {
  // Environmental reference handled
}

if (firebaseConfig) {
  try {
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    authInstance = getAuth(app);
    dbInstance = getFirestore(app);
    isRealFirebase = true;
    console.log("Firebase initialized successfully in REAL mode.");
  } catch (error) {
    console.error("Failed to initialize REAL Firebase, falling back to Simulated mode:", error);
  }
} else {
  console.log("No Firebase config found. Utilizing high-performance persistent Client Sim mode.");
}

// SIMULATION ENGINE FOR LOCAL STORAGE
const LOCAL_USERS_KEY = 'jobpulse_users_db';
const LOCAL_CURRENT_USER_KEY = 'jobpulse_current_user';
const LOCAL_REPORTS_KEY = 'jobpulse_saved_reports';

const getLocalUsers = (): Record<string, any> => {
  const data = localStorage.getItem(LOCAL_USERS_KEY);
  return data ? JSON.parse(data) : {};
};

const saveLocalUsers = (users: Record<string, any>) => {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
};

const getLocalReports = (): SavedReport[] => {
  const data = localStorage.getItem(LOCAL_REPORTS_KEY);
  return data ? JSON.parse(data) : [];
};

const saveLocalReports = (reports: SavedReport[]) => {
  localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(reports));
};

// Seed initial system admin user and multiple standard simulation users
const seedInitialSimData = () => {
  const users = getLocalUsers();
  if (Object.keys(users).length === 0) {
    // Admin user mock
    users['admin@jobpulse.io'] = {
      uid: 'admin-111',
      email: 'admin@jobpulse.io',
      password: 'password123',
      displayName: 'Diana Admin Officer',
      role: 'AI Engineer',
      skills: ['Python', 'SQL', 'AI', 'Machine Learning', 'AWS'],
      experience: 'Lead Level',
      preferredLocation: 'Bengaluru',
      isAdmin: true
    };
    // Standard user mock
    users['user@jobpulse.io'] = {
      uid: 'user-222',
      email: 'user@jobpulse.io',
      password: 'password123',
      displayName: 'Rohan Sharma',
      role: 'Software Engineer',
      skills: ['React', 'Node.js', 'SQL'],
      experience: 'Mid Level',
      preferredLocation: 'Mumbai',
      isAdmin: false
    };
    saveLocalUsers(users);

    // Seed mock initial reports
    const reports = getLocalReports();
    if (reports.length === 0) {
      reports.push({
        id: 'rep-mock-01',
        userId: 'user-222',
        title: 'Q2 Software Engineer Market Outlook',
        category: 'Software Engineer',
        timestamp: new Date(Date.now() - 3600000 * 24 * 3).toISOString(), // 3 days ago
        format: 'PDF',
        summary: 'Detailed look into full-stack compensation packages, Bengaluru hiring indexes, and React bundle optimization methodologies.',
        data: { openings: 14230, avgSalary: 950000 }
      });
      reports.push({
        id: 'rep-mock-02',
        userId: 'admin-111',
        title: 'AI Engineering Roadmap & Skill Matrix',
        category: 'AI Engineer',
        timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
        format: 'Excel',
        summary: 'Analysis of neural networking skill gap, model routing budgets, and regional talent hotspots.',
        data: { openings: 12847, avgSalary: 1654030 }
      });
      saveLocalReports(reports);
    }
  }
};
seedInitialSimData();

// PUBLIC CORE DUAL SERVICES INTERFACE
export const authService = {
  isRealMode: (): boolean => isRealFirebase,

  onAuthStateChanged: (callback: (user: UserProfile | null) => void) => {
    if (isRealFirebase) {
      return onAuthStateChanged(authInstance, async (fbUser) => {
        if (fbUser) {
          // Fetch profile details from firestore
          try {
            const userDoc = await getDoc(doc(dbInstance, 'Users', fbUser.uid));
            if (userDoc.exists()) {
              callback(userDoc.data() as UserProfile);
            } else {
              // Create minimal profile
              const minimal: UserProfile = {
                uid: fbUser.uid,
                email: fbUser.email,
                displayName: fbUser.displayName || 'Guest User',
                role: 'Software Engineer',
                skills: ['React'],
                experience: 'Entry Level',
                preferredLocation: 'Bengaluru',
                isAdmin: false
              };
              await setDoc(doc(dbInstance, 'Users', fbUser.uid), minimal);
              callback(minimal);
            }
          } catch (e) {
            // Fallback profile
            callback({
              uid: fbUser.uid,
              email: fbUser.email,
              displayName: fbUser.displayName || 'Guest User',
              role: 'Software Engineer',
              skills: ['React'],
              experience: 'Entry Level',
              preferredLocation: 'Bengaluru'
            });
          }
        } else {
          callback(null);
        }
      });
    } else {
      // Monitor LocalStorage
      const current = localStorage.getItem(LOCAL_CURRENT_USER_KEY);
      callback(current ? JSON.parse(current) : null);
      // Return a simulated unsubscribe function
      return () => {};
    }
  },

  signUp: async (email: string, password: string, displayName: string, role: string, skills: string[], experience: string, preferredLocation: string): Promise<UserProfile> => {
    if (isRealFirebase) {
      const credential = await createUserWithEmailAndPassword(authInstance, email, password);
      await updateProfile(credential.user, { displayName });
      const profile: UserProfile = {
        uid: credential.user.uid,
        email,
        displayName,
        role,
        skills,
        experience,
        preferredLocation,
        isAdmin: email.toLowerCase().includes('admin')
      };
      await setDoc(doc(dbInstance, 'Users', credential.user.uid), profile);
      return profile;
    } else {
      const users = getLocalUsers();
      if (users[email.toLowerCase()]) {
        throw new Error("User already exists with this email address.");
      }
      const uid = 'sim-' + Math.random().toString(36).substr(2, 9);
      const profile: UserProfile = {
        uid,
        email,
        displayName,
        role,
        skills,
        experience,
        preferredLocation,
        isAdmin: email.toLowerCase().includes('admin')
      };
      // Save password for simulated auth
      users[email.toLowerCase()] = { ...profile, password };
      saveLocalUsers(users);
      localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(profile));
      return profile;
    }
  },

  signIn: async (email: string, password: string): Promise<UserProfile> => {
    if (isRealFirebase) {
      const credential = await signInWithEmailAndPassword(authInstance, email, password);
      const docRef = doc(dbInstance, 'Users', credential.user.uid);
      const userDoc = await getDoc(docRef);
      if (userDoc.exists()) {
        return userDoc.data() as UserProfile;
      } else {
        const dummy: UserProfile = {
          uid: credential.user.uid,
          email: credential.user.email,
          displayName: credential.user.displayName || 'Authenticated User',
          role: 'Software Engineer',
          skills: ['React'],
          experience: 'Mid Level',
          preferredLocation: 'Bengaluru',
          isAdmin: email.toLowerCase().includes('admin')
        };
        await setDoc(docRef, dummy);
        return dummy;
      }
    } else {
      const users = getLocalUsers();
      const userRecord = users[email.toLowerCase()];
      if (!userRecord || userRecord.password !== password) {
        throw new Error("Invalid credentials or user password.");
      }
      // Create profile object (strip out password)
      const { password: _, ...profile } = userRecord;
      localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(profile));
      return profile as UserProfile;
    }
  },

  signInGoogle: async (): Promise<UserProfile> => {
    if (isRealFirebase) {
      const provider = new GoogleAuthProvider();
      const credential = await signInWithPopup(authInstance, provider);
      const docRef = doc(dbInstance, 'Users', credential.user.uid);
      const userDoc = await getDoc(docRef);
      if (userDoc.exists()) {
        return userDoc.data() as UserProfile;
      } else {
        const profile: UserProfile = {
          uid: credential.user.uid,
          email: credential.user.email,
          displayName: credential.user.displayName,
          role: 'Software Engineer',
          skills: ['React'],
          experience: 'Entry Level',
          preferredLocation: 'Bengaluru',
          isAdmin: credential.user.email?.toLowerCase().includes('admin') || false
        };
        await setDoc(docRef, profile);
        return profile;
      }
    } else {
      // Simulate Google Login
      const googleEmail = 'google-user@jobpulse.io';
      const users = getLocalUsers();
      let profile = users[googleEmail];
      if (!profile) {
        profile = {
          uid: 'sim-google-999',
          email: googleEmail,
          displayName: 'Google Partner',
          role: 'Software Engineer',
          skills: ['React', 'Python', 'AWS'],
          experience: 'Mid Level',
          preferredLocation: 'Bengaluru',
          isAdmin: false
        };
        users[googleEmail] = { ...profile, password: 'google-oauth' };
        saveLocalUsers(users);
      }
      localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(profile));
      return profile as UserProfile;
    }
  },

  signOut: async () => {
    if (isRealFirebase) {
      await signOut(authInstance);
    } else {
      localStorage.removeItem(LOCAL_CURRENT_USER_KEY);
    }
  },

  updateProfile: async (uid: string, data: Partial<UserProfile>): Promise<UserProfile> => {
    if (isRealFirebase) {
      const docRef = doc(dbInstance, 'Users', uid);
      await setDoc(docRef, data, { merge: true });
      const updated = await getDoc(docRef);
      return updated.data() as UserProfile;
    } else {
      // Update locally
      const currentRaw = localStorage.getItem(LOCAL_CURRENT_USER_KEY);
      if (currentRaw) {
        const currentProfile = JSON.parse(currentRaw) as UserProfile;
        if (currentProfile.uid === uid) {
          const updatedProfile = { ...currentProfile, ...data };
          localStorage.setItem(LOCAL_CURRENT_USER_KEY, JSON.stringify(updatedProfile));
          
          // Update in users database
          if (updatedProfile.email) {
            const users = getLocalUsers();
            const originalUser = users[updatedProfile.email.toLowerCase()];
            if (originalUser) {
              users[updatedProfile.email.toLowerCase()] = { ...originalUser, ...data };
              saveLocalUsers(users);
            }
          }
          return updatedProfile;
        }
      }
      throw new Error("Unable to update profile. Active session details mismatch.");
    }
  }
};

export const databaseService = {
  isRealMode: (): boolean => isRealFirebase,

  // SAVE REPORT
  saveReport: async (report: Omit<SavedReport, 'id'>): Promise<SavedReport> => {
    const reportId = 'rep-' + Math.random().toString(36).substr(2, 9);
    const completeReport: SavedReport = { ...report, id: reportId };

    if (isRealFirebase) {
      await setDoc(doc(dbInstance, 'AnalysisReports', reportId), completeReport);
      return completeReport;
    } else {
      const reports = getLocalReports();
      reports.unshift(completeReport);
      saveLocalReports(reports);
      return completeReport;
    }
  },

  // GET REPORTS FOR USER
  getReportsForUser: async (userId: string): Promise<SavedReport[]> => {
    if (isRealFirebase) {
      const q = query(
        collection(dbInstance, 'AnalysisReports'), 
        where('userId', '==', userId)
      );
      const snapshot = await getDocs(q);
      const results: SavedReport[] = [];
      snapshot.forEach(doc => {
        results.push(doc.data() as SavedReport);
      });
      // Sort manually or rely on firestore composite index
      return results.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    } else {
      const reports = getLocalReports();
      return reports.filter(r => r.userId === userId);
    }
  },

  // DELETE REPORT
  deleteReport: async (reportId: string): Promise<boolean> => {
    if (isRealFirebase) {
      await deleteDoc(doc(dbInstance, 'AnalysisReports', reportId));
      return true;
    } else {
      const reports = getLocalReports();
      const updated = reports.filter(r => r.id !== reportId);
      saveLocalReports(updated);
      return true;
    }
  },

  // ADMIN ANALYTICS
  getAllUsersCount: async (): Promise<number> => {
    if (isRealFirebase) {
      const snap = await getDocs(collection(dbInstance, 'Users'));
      return snap.size;
    } else {
      return Object.keys(getLocalUsers()).length;
    }
  },

  getAllReportsCount: async (): Promise<number> => {
    if (isRealFirebase) {
      const snap = await getDocs(collection(dbInstance, 'AnalysisReports'));
      return snap.size;
    } else {
      return getLocalReports().length;
    }
  },

  getAllUsers: async (): Promise<UserProfile[]> => {
    if (isRealFirebase) {
      const snap = await getDocs(collection(dbInstance, 'Users'));
      const list: UserProfile[] = [];
      snap.forEach(doc => {
        list.push(doc.data() as UserProfile);
      });
      return list;
    } else {
      const users = getLocalUsers();
      return Object.values(users).map(({ password: _, ...prof }) => prof);
    }
  }
};
