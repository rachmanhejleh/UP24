import { collection, doc, setDoc, getDoc, updateDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "./config";

// Database Schema Interfaces
export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: "customer" | "admin";
  createdAt: Date;
}

export interface Company {
  id: string;
  name: string;
  description: string;
  servicesOffered: string[];
  serviceAreas: string[]; // e.g., ["NRW", "Berlin"]
  rating: number;
  contactEmail: string;
  createdAt: Date;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  category: "Umzug" | "Lagerung" | "Renovierung" | "Mietwagen" | "Shop";
}

export interface Order {
  id: string;
  customerId: string;
  companyId?: string;
  serviceId: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  date: Date;
  totalPrice: number;
  address: string;
}

// Helpers for Users
export const createUserProfile = async (uid: string, data: Partial<User>) => {
  const userRef = doc(db, "users", uid);
  await setDoc(userRef, { ...data, uid, createdAt: new Date() }, { merge: true });
};

export const getUserProfile = async (uid: string) => {
  const userRef = doc(db, "users", uid);
  const snap = await getDoc(userRef);
  return snap.exists() ? (snap.data() as User) : null;
};

// Helpers for Companies
export const getCompaniesByArea = async (area: string) => {
  const companiesRef = collection(db, "companies");
  const q = query(companiesRef, where("serviceAreas", "array-contains", area));
  const snap = await getDocs(q);
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Company));
};
