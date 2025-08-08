
interface ParsedDress {
  dress_number: string;
  color?: string;
  color_2_optional?: string | null;
  length?: string | null;
  type?: string | null;
  dress_brand?: string | null;
  dress_notes?: string | null;
  dress_size?: string | null;
  second_size_optional?: string | null;
  second_size_owner?: string | null;
  dress_owner: string;
  rent_price: number | null;
  sale_price?: number | null;
  rent_or_sale: string;
  try_on_availability: boolean;
  rental_availability: boolean;
  dress_image_url?: string | null;
  profit_percentage_owner: number;
  profit_percentage_company: number;
}

export const parseCsvData = (csvText: string): ParsedDress[] => {
  const lines = csvText.trim().split('\n');
  const dresses: ParsedDress[] = [];
  
  // Skip header row if it exists
  const dataLines = lines[0].toLowerCase().includes('dress_number') || 
                    lines[0].toLowerCase().includes('color') || 
                    lines[0].toLowerCase().includes('owner') 
    ? lines.slice(1) 
    : lines;
  
  for (let i = 0; i < dataLines.length; i++) {
    const line = dataLines[i].trim();
    if (!line) continue;
    
    // Parse CSV line (handle quoted fields)
    const fields = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    
    if (fields.length >= 3) {
      // Correct column mapping based on the actual CSV structure
      const dress_number = fields[0]?.replace(/"/g, '').trim();
      const color = fields[1]?.replace(/"/g, '').trim();
      const color_2_optional = fields[2]?.replace(/"/g, '').trim() || null;
      const length = fields[3]?.replace(/"/g, '').trim() || null;
      const type = fields[4]?.replace(/"/g, '').trim() || null;
      const dress_brand = fields[5]?.replace(/"/g, '').trim() || null;
      const dress_notes = fields[6]?.replace(/"/g, '').trim() || null;
      const dress_size = fields[7]?.replace(/"/g, '').trim() || null;
      const second_size_optional = fields[8]?.replace(/"/g, '').trim() || null;
      const second_size_owner = fields[9]?.replace(/"/g, '').trim() || null;
      const dress_owner = fields[10]?.replace(/"/g, '').trim(); // This should be the owner name
      const rentPriceStr = fields[11]?.replace(/"/g, '').trim(); // This should be the rent price
      const salePriceStr = fields[12]?.replace(/"/g, '').trim();
      const rent_or_sale = fields[13]?.replace(/"/g, '').trim() || 'rent';
      const try_on_availability = fields[14]?.replace(/"/g, '').trim().toLowerCase() === 'true';
      const rental_availability = fields[15]?.replace(/"/g, '').trim().toLowerCase() !== 'false';
      const dress_image_url = fields[16]?.replace(/"/g, '').trim() || null;
      
      const rent_price = parseFloat(rentPriceStr);
      const sale_price = salePriceStr ? parseFloat(salePriceStr) : null;
      
      if (!dress_number || !dress_owner) {
        console.warn(`Skipping row ${i + 1}: missing dress_number or dress_owner`);
        continue;
      }
      
      console.log(`Row ${i + 1}: dress_number=${dress_number}, owner=${dress_owner}, rent_price=${rent_price}`);
      
      dresses.push({
        dress_number,
        color,
        color_2_optional,
        length,
        type,
        dress_brand,
        dress_notes,
        dress_size,
        second_size_optional,
        second_size_owner,
        dress_owner, // This should properly map to the owner column
        rent_price: isNaN(rent_price) ? null : rent_price, // This should properly map to the price column
        sale_price: isNaN(sale_price) ? null : sale_price,
        rent_or_sale,
        try_on_availability,
        rental_availability,
        dress_image_url,
        profit_percentage_owner: 70,
        profit_percentage_company: 30
      });
    }
  }
  
  return dresses;
};

export const parseTabData = (data: string): ParsedDress[] => {
  const lines = data.trim().split('\n');
  const dresses: ParsedDress[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const parts = line.split('\t');
    if (parts.length >= 3) {
      const color = parts[0].trim();
      const dress_owner = parts[1].trim();
      const priceStr = parts[2].trim();
      
      const price = parseFloat(priceStr);
      if (isNaN(price) || price <= 0) {
        continue; // Skip invalid entries
      }
      
      dresses.push({
        dress_number: `TAB-${Date.now()}-${i}`, // Generate unique number for tab imports
        color,
        dress_owner,
        rent_price: price,
        rent_or_sale: 'rent',
        rental_availability: true,
        try_on_availability: false,
        profit_percentage_owner: 70,
        profit_percentage_company: 30
      });
    }
  }
  
  return dresses;
};
