export type StepId =
  | "intro"
  | "date"
  | "food"
  | "place"
  | "summary"
  | "proposal"
  | "celebration";

export interface DatingState {
  currentStep: StepId;
  selectedDate: string | null;
  selectedDateFormatted: string | null;
  selectedTime?: string | null;
  selectedFoodId?: string | null;
  selectedFood: string | null;
  selectedFoodSubtitle?: string;
  selectedPlaceId?: string | null;
  selectedPlace: string | null;
  selectedPlaceSubtitle?: string;
  placeThemeColor?: string;
}

export interface FoodOption {
  id: string;
  name: string;
  subtitle: string;
  iconName: string;
  emoji?: string;
  description: string;
}

export interface PlaceOption {
  id: string;
  name: string;
  subtitle: string;
  iconName: string;
  tagline: string;
  glowColor: string;
  gradientBg: string;
}

export const FOOD_OPTIONS: FoodOption[] = [
  {
    id: "pizza",
    name: "Pizza",
    subtitle: "Crispy crust & melted cheese",
    iconName: "Pizza",
    description: "Good pizza, good drinks, zero fuss.",
  },
  {
    id: "pasta",
    name: "Pasta",
    subtitle: "Handmade & extra parmesan",
    iconName: "UtensilsCrossed",
    description: "Fresh pasta and cozy corner vibes.",
  },
  {
    id: "sushi",
    name: "Sushi",
    subtitle: "Fresh rolls & spicy tuna",
    iconName: "Fish",
    description: "Always a great choice.",
  },
  {
    id: "burger",
    name: "Burgers & Fries",
    subtitle: "Smash patties & crispy fries",
    iconName: "Sandwich",
    description: "Casual, hearty, and delicious.",
  },
  {
    id: "dessert",
    name: "Dessert & Drinks",
    subtitle: "Warm cake & late night drinks",
    iconName: "Cake",
    description: "Sweet tooth first, questions later.",
  },
  {
    id: "custom",
    name: "You Choose ❤️",
    subtitle: "Your favorite spot, my treat",
    iconName: "HeartHandshake",
    description: "You name the place, I'll make the booking.",
  },
];

export const PLACE_OPTIONS: PlaceOption[] = [
  {
    id: "rooftop",
    name: "Rooftop Lounge",
    subtitle: "City lights & cool breeze",
    iconName: "Sparkles",
    tagline: "City views and good music above the streets.",
    glowColor: "rgba(245, 158, 11, 0.2)",
    gradientBg: "radial-gradient(ellipse at 50% 0%, rgba(245, 158, 11, 0.15) 0%, transparent 70%)",
  },
  {
    id: "beach",
    name: "Beach Walk",
    subtitle: "Sunset stroll by the water",
    iconName: "Waves",
    tagline: "Sunset, ocean air, and walking along the water.",
    glowColor: "rgba(244, 63, 94, 0.2)",
    gradientBg: "radial-gradient(ellipse at 50% 0%, rgba(244, 63, 94, 0.18) 0%, transparent 70%)",
  },
  {
    id: "cafe",
    name: "Cozy Café",
    subtitle: "Quiet booth & warm lights",
    iconName: "Coffee",
    tagline: "A quiet spot with great drinks and easy conversation.",
    glowColor: "rgba(217, 119, 6, 0.18)",
    gradientBg: "radial-gradient(ellipse at 50% 0%, rgba(217, 119, 6, 0.15) 0%, transparent 70%)",
  },
  {
    id: "park",
    name: "Evening Stroll",
    subtitle: "Golden hour walk",
    iconName: "Trees",
    tagline: "A relaxed walk while the sun goes down.",
    glowColor: "rgba(16, 185, 129, 0.15)",
    gradientBg: "radial-gradient(ellipse at 50% 0%, rgba(16, 185, 129, 0.12) 0%, transparent 70%)",
  },
  {
    id: "cinema",
    name: "Indie Cinema",
    subtitle: "Movie night & warm popcorn",
    iconName: "Film",
    tagline: "A classic movie date with good snacks.",
    glowColor: "rgba(139, 92, 246, 0.2)",
    gradientBg: "radial-gradient(ellipse at 50% 0%, rgba(139, 92, 246, 0.16) 0%, transparent 70%)",
  },
];
