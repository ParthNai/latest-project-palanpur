import AsyncStorage from "@react-native-async-storage/async-storage";

export interface SavedCard {
  id: string;
  templateId: string;
  category: string;
  photo: string | null;
  photoMask: "oval" | "round";
  photoFilter: "original" | "grayscale";
  fullName: string;
  age: string;
  fatherHusbandOf: string;
  dateOfDeath: string;
  message: string;
  address: string;
  contactNumber: string;
  textSize: number;
  textAlignment: "left" | "center" | "right";
  decorations: {
    diya: boolean;
    garland: boolean;
    flowers: boolean;
    candle: boolean;
    ribbon: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

const SAVED_CARDS_KEY = "@post_hub_saved_cards";
const MAX_SAVED_CARDS = 20;

export async function getSavedCards(): Promise<SavedCard[]> {
  try {
    const data = await AsyncStorage.getItem(SAVED_CARDS_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    console.error("Error getting saved cards:", error);
    return [];
  }
}

export async function saveCard(card: SavedCard): Promise<void> {
  try {
    const existingCards = await getSavedCards();
    const existingIndex = existingCards.findIndex((c) => c.id === card.id);
    
    let updatedCards: SavedCard[];
    if (existingIndex >= 0) {
      updatedCards = [...existingCards];
      updatedCards[existingIndex] = { ...card, updatedAt: new Date().toISOString() };
    } else {
      updatedCards = [card, ...existingCards];
      if (updatedCards.length > MAX_SAVED_CARDS) {
        updatedCards = updatedCards.slice(0, MAX_SAVED_CARDS);
      }
    }
    
    await AsyncStorage.setItem(SAVED_CARDS_KEY, JSON.stringify(updatedCards));
  } catch (error) {
    console.error("Error saving card:", error);
    throw error;
  }
}

export async function deleteCard(cardId: string): Promise<void> {
  try {
    const existingCards = await getSavedCards();
    const updatedCards = existingCards.filter((c) => c.id !== cardId);
    await AsyncStorage.setItem(SAVED_CARDS_KEY, JSON.stringify(updatedCards));
  } catch (error) {
    console.error("Error deleting card:", error);
    throw error;
  }
}

export async function getCardById(cardId: string): Promise<SavedCard | null> {
  try {
    const cards = await getSavedCards();
    return cards.find((c) => c.id === cardId) || null;
  } catch (error) {
    console.error("Error getting card:", error);
    return null;
  }
}

export function generateCardId(): string {
  return `card_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function createEmptyCard(templateId: string, category: string): SavedCard {
  return {
    id: generateCardId(),
    templateId,
    category,
    photo: null,
    photoMask: "oval",
    photoFilter: "original",
    fullName: "",
    age: "",
    fatherHusbandOf: "",
    dateOfDeath: "",
    message: "",
    address: "",
    contactNumber: "",
    textSize: 16,
    textAlignment: "center",
    decorations: {
      diya: true,
      garland: false,
      flowers: true,
      candle: false,
      ribbon: false,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}
