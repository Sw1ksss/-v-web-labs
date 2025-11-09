import hoodie1 from '../../assets/images/hoody1.jpg';
import hoodie2 from '../../assets/images/hoody2.jpg';
import hoodie3 from '../../assets/images/hoody3.jpg';
import hoodie4 from '../../assets/images/hoody4.jpg';
import shorts1 from '../../assets/images/shorts1.jpg';
import shorts2 from '../../assets/images/shorts2.jpg';
import shorts3 from '../../assets/images/shorts3.jpg';
import shorts4 from '../../assets/images/shorts4.jpg';

export const productImages = {
  '999-p-100-r': hoodie1,
  '1199-p': hoodie2,
  '1099-p-50-r': hoodie3,
  '1299-p': hoodie4,
  '999-p-100-r-shorts': shorts1,
  '1199-p-shorts': shorts2,
  '899-p-shorts': shorts3,
  '1099-p-30-r-shorts': shorts4,
};

export const getProductImage = (productId) => {
  return productImages[productId] || hoodie1;
};
