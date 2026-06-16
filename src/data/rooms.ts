import boutiqueImg from "@/assets/NB1.jpg";
import villaImg from "@/assets/J&G.jpg";

export type RoomDetail = {
  propertyId: string;
  propertyName: string;
  propertyPath: string;
  slug: string;
  number?: string;
  name: string;
  reserveName: string;
  type: string;
  capacity: string;
  highlight: string;
  intro: string;
  description: string;
  facilities: string[];
  gallery: string[];
};

const boutiqueFacilities = [
  "Premium WiFi",
  "Private bathroom",
  "Air conditioning",
  "Fine linens",
  "Breakfast available",
  "Daily housekeeping",
];

const villaFacilities = [
  "Premium WiFi",
  "Private villa atmosphere",
  "Air conditioning",
  "Private bathroom",
  "Breakfast available",
  "Quiet retreat setting",
];

export const roomDetails: RoomDetail[] = [
  {
    propertyId: "niche-boutique-hotel",
    propertyName: "Niche Boutique Hotel",
    propertyPath: "/niche-boutique-hotel",
    slug: "double-room-garden-view",
    number: "01",
    name: "Double Room with Garden View",
    reserveName: "01 Double Room with Garden View",
    type: "Double room",
    capacity: "2 guests",
    highlight: "Garden view",
    intro: "A calm double room looking toward the garden, designed for quiet mornings and easy city stays.",
    description: "This room suits couples or solo travelers who want the comfort of the flagship hotel with a softer, garden-facing atmosphere.",
    facilities: [...boutiqueFacilities, "Garden view"],
    gallery: [boutiqueImg, boutiqueImg, boutiqueImg],
  },
  {
    propertyId: "niche-boutique-hotel",
    propertyName: "Niche Boutique Hotel",
    propertyPath: "/niche-boutique-hotel",
    slug: "triple-room-garden-view",
    number: "02",
    name: "Triple Room with Garden View",
    reserveName: "02 Triple Room with Garden View",
    type: "Triple room",
    capacity: "3 guests",
    highlight: "Garden view",
    intro: "A garden-facing triple room for friends or small families who want a quieter outlook.",
    description: "With flexible sleeping capacity and the calm of the garden view, this room is an easy choice for guests traveling together.",
    facilities: [...boutiqueFacilities, "Garden view", "Flexible sleeping layout"],
    gallery: [boutiqueImg, boutiqueImg, boutiqueImg],
  },
  {
    propertyId: "niche-boutique-hotel",
    propertyName: "Niche Boutique Hotel",
    propertyPath: "/niche-boutique-hotel",
    slug: "double-room-balcony",
    number: "03",
    name: "Double Room with Balcony",
    reserveName: "03 Double Room with Balcony",
    type: "Double room",
    capacity: "2 guests",
    highlight: "Private balcony",
    intro: "A refined double room with a private balcony for a little more air and privacy.",
    description: "Ideal for guests who enjoy a private outdoor moment before or after exploring Tirana.",
    facilities: [...boutiqueFacilities, "Private balcony"],
    gallery: [boutiqueImg, boutiqueImg, boutiqueImg],
  },
  {
    propertyId: "niche-boutique-hotel",
    propertyName: "Niche Boutique Hotel",
    propertyPath: "/niche-boutique-hotel",
    slug: "triple-room-balcony",
    number: "04",
    name: "Triple Room with Balcony",
    reserveName: "04 Triple Room with Balcony",
    type: "Triple room",
    capacity: "3 guests",
    highlight: "Private balcony",
    intro: "A triple room with balcony space, made for guests who want comfort and flexibility.",
    description: "This room brings together a practical layout for three guests and the added pleasure of a private balcony.",
    facilities: [...boutiqueFacilities, "Private balcony", "Flexible sleeping layout"],
    gallery: [boutiqueImg, boutiqueImg, boutiqueImg],
  },
  {
    propertyId: "niche-boutique-hotel",
    propertyName: "Niche Boutique Hotel",
    propertyPath: "/niche-boutique-hotel",
    slug: "suite-balcony",
    number: "05",
    name: "Suite with Balcony",
    reserveName: "05 Suite with Balcony",
    type: "Suite",
    capacity: "5 guests",
    highlight: "Balcony and lounge feel",
    intro: "The suite offers more room to settle in, with balcony access and space for up to five guests.",
    description: "A generous choice for families or longer stays, balancing the intimacy of the boutique hotel with a more spacious layout.",
    facilities: [...boutiqueFacilities, "Private balcony", "Suite layout", "Space for up to 5 guests"],
    gallery: [boutiqueImg, boutiqueImg, boutiqueImg],
  },
  {
    propertyId: "niche-boutique-hotel",
    propertyName: "Niche Boutique Hotel",
    propertyPath: "/niche-boutique-hotel",
    slug: "triple-room-city-view",
    number: "06",
    name: "Triple Room with City View",
    reserveName: "06 Triple Room with City View",
    type: "Triple room",
    capacity: "3 guests",
    highlight: "City view",
    intro: "A triple room with a city-facing outlook for guests who like being close to the rhythm of Tirana.",
    description: "Comfortable and practical, this room is well suited to small groups who want a polished city base.",
    facilities: [...boutiqueFacilities, "City view", "Flexible sleeping layout"],
    gallery: [boutiqueImg, boutiqueImg, boutiqueImg],
  },
  {
    propertyId: "niche-boutique-hotel",
    propertyName: "Niche Boutique Hotel",
    propertyPath: "/niche-boutique-hotel",
    slug: "apartment-terrace",
    number: "07",
    name: "Apartment with Terrace",
    reserveName: "07 Apartment with Terrace",
    type: "Apartment",
    capacity: "5 guests",
    highlight: "Private terrace",
    intro: "The apartment is the most independent stay at the hotel, with a private terrace and room for five.",
    description: "A strong choice for families, longer visits or guests who want a little more privacy while staying within the hotel experience.",
    facilities: [...boutiqueFacilities, "Private terrace", "Apartment layout", "Space for up to 5 guests"],
    gallery: [boutiqueImg, boutiqueImg, boutiqueImg],
  },
  {
    propertyId: "villa-niche",
    propertyName: "Villa Niche by Bratheim",
    propertyPath: "/villa-niche",
    slug: "double-room",
    name: "Double Room",
    reserveName: "Double Room",
    type: "4 rooms available",
    capacity: "2 guests",
    highlight: "Private villa atmosphere",
    intro: "A calm double room within Villa Niche, suited to couples or solo guests.",
    description: "The double rooms keep the villa experience simple and serene, with quiet interiors and the comfort expected from The Niche Collection.",
    facilities: [...villaFacilities, "Double occupancy"],
    gallery: [villaImg, villaImg, villaImg],
  },
  {
    propertyId: "villa-niche",
    propertyName: "Villa Niche by Bratheim",
    propertyPath: "/villa-niche",
    slug: "suite",
    name: "Suite",
    reserveName: "Suite",
    type: "2 suites available",
    capacity: "3 guests",
    highlight: "Extra space",
    intro: "A more generous suite within the villa, with space for up to three guests.",
    description: "The suites are designed for guests who want extra room while keeping the quiet, private rhythm of the villa.",
    facilities: [...villaFacilities, "Suite layout", "Space for up to 3 guests"],
    gallery: [villaImg, villaImg, villaImg],
  },
];

export const getRoomBySlug = (propertyId: string | undefined, slug: string | undefined) =>
  roomDetails.find((room) => room.propertyId === propertyId && room.slug === slug);

export const getRoomsByProperty = (propertyId: string) =>
  roomDetails.filter((room) => room.propertyId === propertyId);
