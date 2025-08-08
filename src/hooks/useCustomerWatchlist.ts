
import { useState, useEffect, useCallback } from 'react';

export interface WatchlistEntry {
  id: string;
  name: string;
  reason: string;
  dateAdded: string;
}

const WATCHLIST_STORAGE_KEY = 'customer-watchlist';

// Helper function to safely save to localStorage with retry mechanism
const saveToLocalStorage = (key: string, data: any) => {
  try {
    const serializedData = JSON.stringify(data);
    localStorage.setItem(key, serializedData);
    console.log('Successfully saved watchlist to localStorage:', data);
    
    // Verify the save worked by reading it back
    const verified = localStorage.getItem(key);
    if (verified !== serializedData) {
      console.error('localStorage save verification failed, retrying...');
      localStorage.setItem(key, serializedData);
    }
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    // Try again after a brief delay
    setTimeout(() => {
      try {
        localStorage.setItem(key, JSON.stringify(data));
        console.log('Retry save successful');
      } catch (retryError) {
        console.error('Retry save also failed:', retryError);
      }
    }, 100);
  }
};

// Helper function to safely load from localStorage
const loadFromLocalStorage = (key: string): WatchlistEntry[] => {
  try {
    const saved = localStorage.getItem(key);
    console.log('Loading watchlist from localStorage:', saved);
    
    if (saved && saved !== 'undefined' && saved !== 'null') {
      const parsedEntries = JSON.parse(saved);
      console.log('Parsed watchlist entries:', parsedEntries);
      
      // Validate the data structure
      if (Array.isArray(parsedEntries)) {
        return parsedEntries.filter(entry => 
          entry && 
          typeof entry === 'object' && 
          entry.id && 
          entry.name && 
          entry.reason
        );
      }
    }
    
    console.log('No valid saved watchlist found in localStorage');
    return [];
  } catch (error) {
    console.error('Error loading customer watchlist from localStorage:', error);
    return [];
  }
};

export const useCustomerWatchlist = () => {
  const [entries, setEntries] = useState<WatchlistEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const loadedEntries = loadFromLocalStorage(WATCHLIST_STORAGE_KEY);
    setEntries(loadedEntries);
    setIsLoaded(true);
    console.log('Watchlist loaded on mount:', loadedEntries);
  }, []);

  // Save to localStorage whenever entries change (but only after initial load)
  useEffect(() => {
    if (isLoaded) {
      saveToLocalStorage(WATCHLIST_STORAGE_KEY, entries);
    }
  }, [entries, isLoaded]);

  // Also save on page unload as a backup
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (entries.length > 0) {
        saveToLocalStorage(WATCHLIST_STORAGE_KEY, entries);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [entries]);

  const addEntry = useCallback((name: string, reason: string) => {
    const newEntry: WatchlistEntry = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      reason: reason.trim(),
      dateAdded: new Date().toLocaleDateString()
    };
    
    console.log('Adding new watchlist entry:', newEntry);
    setEntries(prev => {
      const updated = [...prev, newEntry];
      console.log('Updated entries array after add:', updated);
      
      // Immediately save to localStorage as well
      saveToLocalStorage(WATCHLIST_STORAGE_KEY, updated);
      
      return updated;
    });
  }, []);

  const removeEntry = useCallback((id: string) => {
    console.log('Removing watchlist entry with id:', id);
    setEntries(prev => {
      const updated = prev.filter(entry => entry.id !== id);
      console.log('Updated entries after removal:', updated);
      
      // Immediately save to localStorage as well
      saveToLocalStorage(WATCHLIST_STORAGE_KEY, updated);
      
      return updated;
    });
  }, []);

  const editEntry = useCallback((id: string, name: string, reason: string) => {
    console.log('Editing watchlist entry with id:', id, 'new data:', { name, reason });
    setEntries(prev => {
      const updated = prev.map(entry => 
        entry.id === id 
          ? { ...entry, name: name.trim(), reason: reason.trim() }
          : entry
      );
      console.log('Updated entries after edit:', updated);
      
      // Immediately save to localStorage as well
      saveToLocalStorage(WATCHLIST_STORAGE_KEY, updated);
      
      return updated;
    });
  }, []);

  return {
    entries,
    addEntry,
    removeEntry,
    editEntry
  };
};
