export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  intensity: string
  weight: string
  image: string
}

export const products: Product[] = [
  {
    id: 'classico',
    name: 'Aroma Clássico',
    description: 'Notas de chocolate, caramelo e castanhas.',
    priceInCents: 3490,
    intensity: 'Suave',
    weight: '250 g',
    image: '/images/classico.png',
  },
  {
    id: 'intenso',
    name: 'Aroma Intenso',
    description: 'Sabor encorpado com notas de cacau amargo.',
    priceInCents: 4290,
    intensity: 'Intenso',
    weight: '250 g',
    image: '/images/intenso.png',
  },
  {
    id: 'especial',
    name: 'Aroma Especial',
    description: 'Notas frutadas, aroma delicado e acidez equilibrada.',
    priceInCents: 5490,
    intensity: 'Moderado',
    weight: '250 g',
    image: '/images/especial.png',
  }
]