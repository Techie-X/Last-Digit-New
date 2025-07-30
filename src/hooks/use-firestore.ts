
"use client";

import { useState, useEffect } from 'react';
import { getDb } from '@/lib/firebase';
import type { Firestore } from 'firebase/firestore';

export function useFirestore() {
  const [db, setDb] = useState<Firestore | null>(null);

  useEffect(() => {
    // This check ensures that getDb() is only called on the client side.
    if (typeof window !== 'undefined') {
        const firestoreInstance = getDb();
        setDb(firestoreInstance);
    }
  }, []);

  return db;
}
