
"use client";

import { useState, useEffect } from 'react';
import { getDb } from '@/lib/firebase';
import type { Firestore } from 'firebase/firestore';

export function useFirestore() {
  const [db, setDb] = useState<Firestore | null>(null);

  useEffect(() => {
    // getDb() function ensures Firebase is initialized only on the client
    const firestoreInstance = getDb();
    setDb(firestoreInstance);
  }, []);

  return db;
}
