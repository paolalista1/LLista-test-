
const normalizePaolaName = (name: string): string => {
  if (name === 'P' || name === 'Paola') {
    return 'Paola';
  }
  return name;
};

export const correctNotesData = async (dress: any) => {
  const updates: any = {};
  let needsUpdate = false;
  const dressNum = parseInt(dress.dress_number);

  // Check for owner names in notes as backup
  if (dress.dress_notes && !dress.dress_owner && dressNum >= 125 && dressNum <= 380) {
    let foundOwner = '';
    let originalMatch = '';

    // Look for full names in notes (like "Haley Randolph")
    const namePatterns = [
      // Common first names followed by potential last names
      /\b([A-Z][a-z]+ [A-Z][a-z]+)\b/g, // Full names like "Haley Randolph"
      /owner\s*[:=]?\s*([A-Z][a-z]+ [A-Z][a-z]+)/gi,
      /([A-Z][a-z]+ [A-Z][a-z]+)\s*owner/gi,
    ];

    for (const pattern of namePatterns) {
      const match = dress.dress_notes.match(pattern);
      if (match) {
        foundOwner = match[1] || match[0];
        originalMatch = match[0];
        console.log(`Dress ${dress.dress_number}: Found full name "${foundOwner}" in notes`);
        break;
      }
    }

    // Fallback to original B/P patterns if no full name found
    if (!foundOwner) {
      const fallbackPatterns = [
        { pattern: /\bbean\b/gi, owner: 'Bean' },
        { pattern: /\bpaola\b/gi, owner: 'Paola' },
        { pattern: /\bb\b(?!\d)/gi, owner: 'Bean' },
        { pattern: /\bp\b(?!\d)/gi, owner: 'Paola' },
      ];

      for (const { pattern, owner } of fallbackPatterns) {
        const match = dress.dress_notes.match(pattern);
        if (match) {
          foundOwner = owner;
          originalMatch = match[0];
          console.log(`Dress ${dress.dress_number}: Found "${originalMatch}" matching pattern for ${owner}`);
          break;
        }
      }
    }

    if (foundOwner) {
      // Normalize the found owner name
      const normalizedOwner = normalizePaolaName(foundOwner);
      updates.dress_owner = normalizedOwner;
      
      // Remove owner info from notes
      let updatedNotes = dress.dress_notes;
      updatedNotes = updatedNotes.replace(new RegExp(originalMatch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '');
      updatedNotes = updatedNotes
        .replace(/\s+/g, ' ')
        .replace(/^[,\s\-\.;:\|\/\\]+|[,\s\-\.;:\|\/\\]+$/g, '')
        .trim();
          
      updates.dress_notes = updatedNotes || null;
      needsUpdate = true;
      console.log(`Dress ${dress.dress_number}: Moving owner "${normalizedOwner}" from notes to owner column`);
    }
  }

  return { updates, needsUpdate };
};
