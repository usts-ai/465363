export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  stock: number;
  discount?: number;
  isNew?: boolean;
  isFeatured?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "T-shirt Événement Tech 2025",
    price: 25.99,
    image: "https://images.pexels.com/photos/1566412/pexels-photo-1566412.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Vêtements",
    description: "T-shirt officiel de l'événement Tech Innovations 2025. 100% coton bio et design exclusif.",
    rating: 4.8,
    stock: 150,
    isFeatured: true
  },
  {
    id: 2,
    name: "Sac Tote Festival Gastronomie",
    price: 19.99,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Accessoires",
    description: "Sac en toile réutilisable du Festival de la Gastronomie Française. Parfait pour vos courses écoresponsables.",
    rating: 4.5,
    stock: 200,
    discount: 10
  },
  {
    id: 3,
    name: "Guide du Marketing Digital 2025",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Livres",
    description: "Le guide complet des stratégies de marketing digital pour 2025. Écrit par les meilleurs experts du domaine.",
    rating: 4.9,
    stock: 75,
    isNew: true,
    isFeatured: true
  },
  {
    id: 4,
    name: "Pack Premium Photographie",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Équipements",
    description: "Pack premium incluant un manuel de techniques avancées, un filtre professionnel et des accessoires exclusifs.",
    rating: 4.7,
    stock: 30,
    discount: 15,
    isNew: true
  },
  {
    id: 5,
    name: "Coffret Dégustation Gourmet",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1515696955266-4f67e13219e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Gastronomie",
    description: "Sélection des meilleures spécialités françaises présentées au Festival de la Gastronomie. Une expérience gustative unique.",
    rating: 4.9,
    stock: 50,
    isFeatured: true
  },
  {
    id: 6,
    name: "Casque Audio Conférence Tech",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Électronique",
    description: "Casque audio haute performance utilisé lors de la Conférence Tech Innovations. Qualité sonore exceptionnelle.",
    rating: 4.6,
    stock: 40,
    discount: 20
  }
];
