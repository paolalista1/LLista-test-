
export const downloadSampleCsv = () => {
  const csvContent = `dress_number,color,color_2_optional,length,type,dress_brand,dress_notes,dress_size,second_size_optional,second_size_owner,dress_owner,rent_price,sale_price,rent_or_sale,try_on_availability,rental_availability,dress_image_url
001,Red,Gold,maxi,dress,Designer Brand,Beautiful evening dress,M,,Jane Smith,150,300,both,true,true,
002,Blue,,midi,set,Fashion Label,,S,,Sarah Johnson,120,,rent,false,true,
003,Black,Silver,mini,dress,Luxury Brand,Cocktail dress,L,,Emma Wilson,200,400,both,true,true,`;
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sample_dresses.csv';
  a.click();
  window.URL.revokeObjectURL(url);
};
