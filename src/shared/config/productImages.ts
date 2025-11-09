import hoodie1 from '../../assets/images/hoody1.jpg';
import hoodie2 from '../../assets/images/hoody2.jpg';
import hoodie3 from '../../assets/images/hoody3.jpg';
import hoodie4 from '../../assets/images/hoody4.jpg';
import shorts1 from '../../assets/images/shorts1.jpg';
import shorts2 from '../../assets/images/shorts2.jpg';
import shorts3 from '../../assets/images/shorts3.jpg';
import shorts4 from '../../assets/images/shorts4.jpg';

type ProductId = 
  | '999-p-100-r'
  | '1199-p'
  | '1099-p-50-r'
  | '1299-p'
  | '999-p-100-r-shorts'
  | '1199-p-shorts'
  | '899-p-shorts'
  | '1099-p-30-r-shorts';

export const productImages: Record<ProductId, string> = {
  '999-p-100-r': hoodie1,
  '1199-p': hoodie2,
  '1099-p-50-r': hoodie3,
  '1299-p': hoodie4,
  '999-p-100-r-shorts': shorts1,
  '1199-p-shorts': shorts2,
  '899-p-shorts': shorts3,
  '1099-p-30-r-shorts': shorts4,
};

export const getProductImage = (productId: string): string => {
  return productImages[productId as ProductId] || hoodie1;
};