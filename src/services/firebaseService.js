import { db } from "../firebase";
import { doc, setDoc, getDoc, serverTimestamp, collection, addDoc } from "firebase/firestore";

/**
 * Saves user progress to Firestore with strict validation.
 * 
 * @param {string} userId - The unique Firebase user ID
 * @param {Object} progressData - The state data (activeTopic, currentStepIndex, completedItems)
 */
export const saveProgress = async (userId, progressData) => {
  // 1. Strict Client-Side Validation
  if (!userId) throw new Error("Authentication required to save progress");
  if (!progressData || typeof progressData !== 'object') {
    throw new Error("Invalid progress data structure");
  }

  try {
    const userDocRef = doc(db, "userProgress", userId);
    
    // 2. Data Transformation for Analytics & Depth
    const completedItems = progressData.completedItems || {};
    const completedStepsList = Object.keys(completedItems).filter(key => completedItems[key]);
    const totalStepsCompleted = completedStepsList.length;

    const payload = {
      activeTopic: progressData.activeTopic || 'register',
      currentStepIndex: progressData.currentStepIndex || 0,
      completedItems: completedItems,
      completedSteps: completedStepsList, // Array of completed item IDs
      lastVisitedStep: `${progressData.activeTopic}-${progressData.currentStepIndex}`,
      totalStepsCompleted,
      lastActiveAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    // 3. Atomic write to Firestore
    await setDoc(userDocRef, payload, { merge: true });
  } catch (error) {
    console.error("[Firebase Service] Cloud synchronization failed:", error.message);
    throw new Error(`Cloud Sync Failed: ${error.message}`);
  }
};

/**
 * Logs a specific user action to the activityLogs collection.
 * write-only permission should be enforced in security rules.
 */
export const logActivity = async (userId, action, metadata = {}) => {
  if (!userId || !action) return;

  try {
    const logsRef = collection(db, "activityLogs");
    await addDoc(logsRef, {
      userId,
      action,
      metadata,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    // Non-blocking warning for background logging
    console.warn("[Analytics] Activity log suppressed:", error.message);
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
    throw new Error(`Cloud Load Failed: ${error.message}`);
  }
};
