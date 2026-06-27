import { useState, useEffect } from 'react';
import { DUMMY_JOURNAL_TEXT, DUMMY_ANALYSIS } from '../lib/constants.js';

const ENTRIES_KEY = 'mindmate_entries';
const USER_KEY = 'mindmate_user';

// Helper to safely retrieve JSON from LocalStorage with error resilience
function safeGetItem(key, defaultValue) {
  try {
    const value = localStorage.getItem(key);
    if (!value) return defaultValue;
    const parsed = JSON.parse(value);
    return parsed !== null ? parsed : defaultValue;
  } catch (error) {
    console.error(`MindMate LocalStorage corrupted data for key "${key}":`, error);
    // Return default value on corruption
    return defaultValue;
  }
}

// Helper to safely set JSON in LocalStorage
function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`MindMate LocalStorage write failed for key "${key}":`, error);
  }
}

export function useStore() {
  // Load initial entries. If none exist, seed with the dummy entry to show initial demo data.
  const [entries, setEntriesState] = useState(() => {
    const stored = safeGetItem(ENTRIES_KEY, null);
    if (stored === null || !Array.isArray(stored)) {
      const seed = [
        {
          id: 'seed-entry-1',
          text: DUMMY_JOURNAL_TEXT,
          createdAt: new Date().toISOString(),
          analysis: DUMMY_ANALYSIS,
        }
      ];
      safeSetItem(ENTRIES_KEY, seed);
      return seed;
    }
    return stored;
  });

  const [user, setUserState] = useState(() => {
    return safeGetItem(USER_KEY, {
      name: 'Veer',
      examType: 'JEE Advanced',
      daysUntil: 48,
    });
  });

  // Keep state and localStorage in sync
  const addEntry = (text, analysis) => {
    if (!text || !analysis) return;
    
    const newEntry = {
      id: crypto.randomUUID(),
      text,
      analysis,
      createdAt: new Date().toISOString(),
    };

    setEntriesState((prevEntries) => {
      const updated = [newEntry, ...prevEntries];
      safeSetItem(ENTRIES_KEY, updated);
      return updated;
    });
  };

  const setUser = (newUser) => {
    setUserState(newUser);
    safeSetItem(USER_KEY, newUser);
  };

  const clearAll = () => {
    localStorage.removeItem(ENTRIES_KEY);
    localStorage.removeItem(USER_KEY);
    setEntriesState([]);
    setUserState({
      name: 'Veer',
      examType: 'JEE Advanced',
      daysUntil: 48,
    });
  };

  return {
    entries,
    addEntry,
    user,
    setUser,
    clearAll,
  };
}
