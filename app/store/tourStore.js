import { create } from "zustand";

const useTourStore = create((set) => ({
  tours: [
    {
      id: 1,
      title: "Grand City Tour",
      image:
        "https://res.cloudinary.com/dtakyi9mf/image/upload/v1768557785/cascade-banner_ddpksn.jpg",
      images: [
        "https://res.cloudinary.com/dtakyi9mf/image/upload/v1768557785/cascade-banner_ddpksn.jpg",
      ],
      description:
        "Visit Victory Park, the Cascade, and Saint Gregory the illuminator Cathedral, enjoy a traditional Armenian lunch, and travel comfortably with free transfers included.",
      price: "20,000 AMD",
      duration: "5 hours",
      groupSize: "2-15 people",
      included: [
        "Professional English-speaking guide",
        "Hotel pick-up and drop-off",
        "Transportation in air-conditioned vehicle",
        "Entrance fees to all monuments",
        "Welcome drink",
      ],
      options: [
        "Lunch at traditional Armenian restaurant (+$20)",
        "Photography tour (+$15)",
        "Evening city lights tour (+$25)",
      ],
    },
    {
      id: 2,
      title: "Sevan & Tsakhgazor",
      image:
        "https://res.cloudinary.com/dtakyi9mf/image/upload/v1768558382/thumb_7774403265.sevan_lake_things_to_do_armenia_holidayme_473042674_rzoln8.jpg",
      images: [
        "https://res.cloudinary.com/dtakyi9mf/image/upload/v1768558382/thumb_7774403265.sevan_lake_things_to_do_armenia_holidayme_473042674_rzoln8.jpg",
      ],
      description:
        "Experience the stunning beauty of Lake Sevan, one of the largest high-altitude lakes in the world, and visit the medieval Sevanavank monastery.",
      price: "27,000 AMD",
      duration: "8 hours",
      groupSize: "2-20 people",
      included: [
        "Professional guide",
        "Hotel transfers",
        "Air-conditioned vehicle",
        "Monastery entrance fee",
        "Picnic lunch with water and snacks",
      ],
      options: [
        "Water sports activities (+$30)",
        "Dinner at lakeside restaurant (+$25)",
        "Sunset boat tour (+$35)",
        "Souvenir shopping time",
      ],
    },
    {
      id: 3,
      title: "Garni & Geghard",
      image:
        "https://res.cloudinary.com/dtakyi9mf/image/upload/v1768557799/temple_of_sun_1c7cd4f16fada422799d1711ddd8acf83_xnoa3h.jpg",
      images: [
        "https://res.cloudinary.com/dtakyi9mf/image/upload/v1768557799/temple_of_sun_1c7cd4f16fada422799d1711ddd8acf83_xnoa3h.jpg",
      ],
      description:
        "Journey to the ancient Garni pagan temple and the UNESCO-listed Geghard monastery carved into the mountain.",
      price: "27,000 AMD",
      duration: "6 hours",
      groupSize: "2-16 people",
      included: [
        "Expert guide",
        "Hotel pick-up and drop-off",
        "Private transportation",
        "Entrance fees",
        "Welcome refreshment",
      ],
      options: [
        "Lunch at traditional village house (+$18)",
        "Arm yourself with an ancient bow (+$15)",
        "Armenian craft workshop (+$20)",
      ],
    },
    {
      id: 4,
      title: "Noy Wine Factory",
      image:
        "https://res.cloudinary.com/dtakyi9mf/image/upload/v1768394398/Suite-Room-scaled_vq5h9g.jpg",
      images: [
        "https://res.cloudinary.com/dtakyi9mf/image/upload/v1768394398/Suite-Room-scaled_vq5h9g.jpg",
      ],
      description:
        "Savor the flavors of Armenia on the Noy Wine & Culinary Tour. Visit the historic Noy Wine Factory and taste exceptional wines, including the rare 80 year old vintage, paired with authentic Armenian dishes, all with comfortable free transfers included.",
      price: "23000 AMD",
      duration: "7 hours",
      groupSize: "2-18 people",
      included: [
        "Knowledgeable guide",
        "Hotel transfers",
        "Air-conditioned vehicle",
        "Entrance to monastery and cave",
        "Wine tasting with 5 Armenian wines",
      ],
      options: [
        "Lunch with wine pairing (+$35)",
        "Premium wine tasting (+$20)",
        "Mount Ararat photography stop (+$10)",
        "Cognac distillery visit (+$25)",
      ],
    },
  ],
  getTourById: (id) => {
    const state = useTourStore.getState();
    return state.tours.find((tour) => tour.id === parseInt(id));
  },
}));

export default useTourStore;
