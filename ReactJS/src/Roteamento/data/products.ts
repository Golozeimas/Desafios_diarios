export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Notebook",
    price: 3500,
    description: "Notebook com 16GB de RAM",
  },
  {
    id: 2,
    name: "Mouse",
    price: 120,
    description: "Mouse sem fio",
  },
  {
    id: 3,
    name: "Teclado",
    price: 250,
    description: "Teclado mecânico RGB",
  },
  {
    id: 4,
    name: "Monitor",
    price: 900,
    description: "Monitor Full HD de 24 polegadas",
  },
];