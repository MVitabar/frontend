import { Product } from '@/types/product';

// Datos de ejemplo - en producción, esto vendría de la API
const products: Product[] = [
  {
    id: '1',
    name: 'Laptop Gamer Pro',
    description: 'La mejor laptop para gaming',
    price: 1299.99,
    images: ['/images/placeholder-product.svg'],
    category: 'Electrónica',
    stock: 15,
    rating: 4.8,
    reviews: 124,
    createdAt: '2023-01-15',
    updatedAt: '2023-01-15',
  },
  {
    id: '2',
    name: 'Laptop de escritorio',
    description: 'La mejor laptop para escritorio',
    price: 149.99,
    images: ['/images/placeholder-product.svg'],
    stock: 5,
    category: 'Electrónica',
    rating: 4.8,
    reviews: 124,
    createdAt: '2023-01-15',
    updatedAt: '2023-01-15',
  },
  // Agrega más productos según sea necesario
];

export async function getProducts(): Promise<Product[]> {
  // Simular una llamada a la API
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 300);
  });
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return products.find((product: Product) => product.id === id);
}
