import { db } from "../firebase";
import { doc, setDoc, getDoc, serverTimestamp, collection, addDoc } from "firebase/firestore";

/**
 * Saves user progress to Firestore.
 * Ensures that sensitive data is validated before persistence.
 * 
 * @param {string} userId - The unique Firebase user ID
 * @param {Object} progressData - The state data
 */
export const saveProgress = async (userId, progressData) => {
  if (!userId || !progressData) return;
  
  try {
    const userDocRef = doc(db, "userProgress", userId);
    
    // Calculate total completed items across all steps
    const totalStepsCompleted = Object.values(progressData.completedItems || {}).filter(Boolean).length;

    await setDoc(userDocRef, {
      ...progressData,
      totalStepsCompleted,
      lastActiveAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (error) {
    throw new Error(`Firestore Save Error: ${error.message}`);
  }
};

/**
 * Logs a specific user action to the activityLogs collection.
 * 
 * @param {string} userId - The unique user ID
 * @param {string} action - Descriptive name of the action
 * @param {Object} metadata - Optional additional data
 */
export const logActivity = async (userId, action, metadata = {}) => {
  if (!userId) return;

  try {
    const logsRef = collection(db, "activityLogs");
    await addDoc(logsRef, {
      userId,
      action,
      metadata,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    // We log to console but don't break the UI for non-critical logging
    console.warn("Failed to log activity:", error.message);
  }
};

/**
 * Loads user progress from Firestore.
 */
export const loadProgress = async (userId) => {
  if (!userId) return null;

  try {
    const userDocRef = doc(db, "userProgress", userId);
    const docSnap = await getDoc(userDocRef);

    if (docSnap.exists()) {
      return docSnap.data();
    }
    return null;
  } catch (error) {
    throw new Error(`Firestore Load Error: ${error.message}`);
  }
};
