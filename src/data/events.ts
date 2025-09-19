export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  price: number;
  image: string;
  category: string;
  description: string;
  availableSeats: number;
}

export const events: Event[] = [
  {
    id: 1,
    title: "Festival de la Gastronomie Française",
    date: "25 Octobre 2025",
    time: "10:00 - 22:00",
    location: "Palais des Congrès, Paris",
    price: 45,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Gastronomie",
    description: "Une journée dédiée à la découverte des saveurs françaises avec les plus grands chefs étoilés. Dégustations, ateliers et conférences au programme.",
    availableSeats: 250
  },
  {
    id: 2,
    title: "Conférence Tech Innovations 2025",
    date: "15 Novembre 2025",
    time: "09:00 - 18:00",
    location: "Centre des Sciences, Lyon",
    price: 75,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Technologie",
    description: "Découvrez les dernières innovations technologiques présentées par les leaders du marché. Ateliers pratiques et networking inclus.",
    availableSeats: 120
  },
  {
    id: 3,
    title: "Salon du Marketing Digital",
    date: "3 Décembre 2025",
    time: "10:00 - 19:00",
    location: "Espace Grande Arche, Paris",
    price: 60,
    image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Business",
    description: "Le rendez-vous incontournable des professionnels du marketing digital. Conférences, études de cas et réseautage.",
    availableSeats: 180
  },
  {
    id: 4,
    title: "Atelier de Photographie Avancée",
    date: "20 Octobre 2025",
    time: "14:00 - 19:00",
    location: "Studio Lumière, Marseille",
    price: 95,
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    category: "Arts",
    description: "Perfectionnez votre technique photographique avec des professionnels reconnus. Matériel fourni et sorties en extérieur incluses.",
    availableSeats: 25
  }
];
