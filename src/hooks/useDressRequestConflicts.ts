
import { useState, useCallback } from 'react';
import { checkDressRequestConflicts, DressRequestConflictInfo } from '@/utils/dressRequestConflicts';

export const useDressRequestConflicts = () => {
  const [isChecking, setIsChecking] = useState(false);
  const [conflictInfo, setConflictInfo] = useState<DressRequestConflictInfo>({
    hasConflict: false,
    conflictType: '',
    conflictDetails: ''
  });

  const checkConflicts = useCallback(async (
    dressId: string, 
    requestDate: string, 
    currentRequestId?: string
  ) => {
    if (!dressId || !requestDate) {
      setConflictInfo({
        hasConflict: false,
        conflictType: '',
        conflictDetails: ''
      });
      return;
    }

    setIsChecking(true);
    try {
      console.log('Checking conflicts for:', { dressId, requestDate, currentRequestId });
      const conflicts = await checkDressRequestConflicts(dressId, requestDate, currentRequestId);
      setConflictInfo(conflicts);
      console.log('Conflict check result:', conflicts);
    } catch (error) {
      console.error('Error checking conflicts:', error);
      setConflictInfo({
        hasConflict: false,
        conflictType: '',
        conflictDetails: ''
      });
    } finally {
      setIsChecking(false);
    }
  }, []);

  const clearConflicts = useCallback(() => {
    setConflictInfo({
      hasConflict: false,
      conflictType: '',
      conflictDetails: ''
    });
  }, []);

  return {
    conflictInfo,
    isChecking,
    checkConflicts,
    clearConflicts
  };
};
