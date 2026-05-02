import { db } from "../firebase";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

/**
 * Saves user progress to Firestore.
 * Ensures that sensitive data is validated before persistence.
 * 
 * @param {string} userId - The unique Firebase user ID
 * @param {Object} progressData - The state data (activeTopic, currentStepIndex, completedItems)
 */
export const saveProgress = async (userId, progressData) => {
  if (!userId || !progressData) {
    throw new Error("Invalid parameters provided to saveProgress");
  }
  
  try {
    const userDocRef = doc(db, "userProgress", userId);
    
    // We use merge: true to avoid overwriting other potential user metadata
    await setDoc(userDocRef, {
      ...progressData,
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (error) {
    // Re-throwing allows the UI to handle the error state
    throw new Error(`Firestore Save Error: ${error.message}`);
  }
};

/**
 * Loads user progress from Firestore.
 * 
 * @param {string} userId - The unique Firebase user ID
 * @returns {Promise<Object|null>} Returns progress data object or null if no record exists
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
