
const normalizePaolaName = (name: string): string => {
  if (name === 'P' || name === 'Paola') {
    return 'Paola';
  }
  return name;
};

export const correctOwnerData = async (dress: any) => {
  const updates: any = {};
  let needsUpdate = false;
  const dressNum = parseInt(dress.dress_number);

  console.log(`Processing dress ${dress.dress_number}:`, {
    dress_owner: dress.dress_owner,
    second_size_owner: dress.second_size_owner,
    dress_size: dress.dress_size,
    allKeys: Object.keys(dress)
  });

  // Check ALL possible places where owner names might be hiding
  const possibleOwnerFields = [
    'second_size_owner', 
    'second_size_optional', 
    'dress_size', 
    'size'
  ];

  for (const field of possibleOwnerFields) {
    const fieldValue = dress[field];
    if (fieldValue && typeof fieldValue === 'string') {
      const trimmedValue = fieldValue.trim();
      
      // Check if this field contains what looks like a name (not a size or number)
      // Skip if it's clearly a size (like "2", "XS", "Small", etc.)
      const sizePatterns = /^(XS|S|M|L|XL|XXL|\d+|Small|Medium|Large|Extra Small|Extra Large|\d+\.\d+|Size \d+)$/i;
      const numberPattern = /^\d+(\.\d+)?$/;
      
      // If it's not a size pattern and not just a number, and has at least one letter, treat it as a name
      if (!sizePatterns.test(trimmedValue) && 
          !numberPattern.test(trimmedValue) && 
          /[a-zA-Z]/.test(trimmedValue) &&
          trimmedValue.length > 1) {
        
        // Normalize P/Paola names before updating
        const normalizedName = normalizePaolaName(trimmedValue);
        updates.dress_owner = normalizedName;
        updates[field] = null; // Clear the incorrect field
        needsUpdate = true;
        console.log(`Dress ${dress.dress_number}: Moving owner "${normalizedName}" from ${field} to dress_owner`);
        break; // Stop after finding the first match
      }
    }
  }

  // Also check if existing dress_owner needs normalization
  if (dress.dress_owner && typeof dress.dress_owner === 'string') {
    const normalizedOwner = normalizePaolaName(dress.dress_owner);
    if (normalizedOwner !== dress.dress_owner) {
      updates.dress_owner = normalizedOwner;
      needsUpdate = true;
      console.log(`Dress ${dress.dress_number}: Normalizing owner from "${dress.dress_owner}" to "${normalizedOwner}"`);
    }
  }

  return { updates, needsUpdate };
};
