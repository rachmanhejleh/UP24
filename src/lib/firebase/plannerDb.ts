import { db } from "./config";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

export interface GuestChecklistState {
  code: string;
  email: string;
  userName: string;
  movingDate: string;
  selectedOptions: string[];
  completedTaskIds: string[];
}

export async function saveGuestChecklist(state: GuestChecklistState) {
  const docRef = doc(db, "guest_checklists", state.code);
  await setDoc(docRef, {
    ...state,
    createdAt: serverTimestamp()
  });
  return state.code;
}

export async function getGuestChecklist(code: string): Promise<GuestChecklistState | null> {
  const docRef = doc(db, "guest_checklists", code);
  const snap = await getDoc(docRef);
  if (snap.exists()) {
    return snap.data() as GuestChecklistState;
  }
  return null;
}
