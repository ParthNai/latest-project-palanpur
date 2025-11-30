import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Language = "en" | "gu";

interface Translations {
  appName: string;
  home: string;
  create: string;
  history: string;
  settings: string;
  createNewCard: string;
  categories: {
    shradhanjali: string;
    tribute: string;
    besnu: string;
    deathAnniversary: string;
    memorialPosts: string;
  };
  templateGallery: string;
  selectTemplate: string;
  addPhoto: string;
  cardDetails: string;
  preview: string;
  savedCards: string;
  fullName: string;
  age: string;
  fatherHusbandOf: string;
  dateOfDeath: string;
  messagePrayer: string;
  addressVillage: string;
  contactNumber: string;
  required: string;
  optional: string;
  previewCard: string;
  saveToGallery: string;
  share: string;
  edit: string;
  delete: string;
  cancel: string;
  confirm: string;
  deleteConfirm: string;
  noSavedCards: string;
  textSize: string;
  alignment: string;
  decorations: string;
  diya: string;
  garland: string;
  flowers: string;
  candle: string;
  ribbon: string;
  selectPhoto: string;
  cropPhoto: string;
  rotate: string;
  zoom: string;
  mask: string;
  oval: string;
  round: string;
  filter: string;
  grayscale: string;
  original: string;
  done: string;
  language: string;
  contactSupport: string;
  termsPrivacy: string;
  version: string;
  saved: string;
  shared: string;
  english: string;
  gujarati: string;
  all: string;
  chooseFromGallery: string;
  takePhoto: string;
}

const translations: Record<Language, Translations> = {
  en: {
    appName: "Post Hub by Latest",
    home: "Home",
    create: "Create",
    history: "History",
    settings: "Settings",
    createNewCard: "Create New Card",
    categories: {
      shradhanjali: "Shradhanjali",
      tribute: "Tribute",
      besnu: "Besnu",
      deathAnniversary: "Death Anniversary",
      memorialPosts: "Memorial Posts",
    },
    templateGallery: "Template Gallery",
    selectTemplate: "Select Template",
    addPhoto: "Add Photo",
    cardDetails: "Card Details",
    preview: "Preview",
    savedCards: "Saved Cards",
    fullName: "Full Name",
    age: "Age",
    fatherHusbandOf: "Father/Husband of",
    dateOfDeath: "Date of Death",
    messagePrayer: "Message / Prayer",
    addressVillage: "Address / Village",
    contactNumber: "Contact Number",
    required: "Required",
    optional: "Optional",
    previewCard: "Preview Card",
    saveToGallery: "Save to Gallery",
    share: "Share",
    edit: "Edit",
    delete: "Delete",
    cancel: "Cancel",
    confirm: "Confirm",
    deleteConfirm: "Are you sure you want to delete this card?",
    noSavedCards: "No saved cards yet",
    textSize: "Text Size",
    alignment: "Alignment",
    decorations: "Decorations",
    diya: "Diya",
    garland: "Garland",
    flowers: "Flowers",
    candle: "Candle",
    ribbon: "Ribbon",
    selectPhoto: "Select Photo",
    cropPhoto: "Crop Photo",
    rotate: "Rotate",
    zoom: "Zoom",
    mask: "Mask",
    oval: "Oval",
    round: "Round",
    filter: "Filter",
    grayscale: "Grayscale",
    original: "Original",
    done: "Done",
    language: "Language",
    contactSupport: "Contact & Support",
    termsPrivacy: "Terms & Privacy",
    version: "Version",
    saved: "Saved to Gallery",
    shared: "Shared Successfully",
    english: "English",
    gujarati: "Gujarati",
    all: "All",
    chooseFromGallery: "Choose from Gallery",
    takePhoto: "Take Photo",
  },
  gu: {
    appName: "પોસ્ટ હબ બાય લેટેસ્ટ",
    home: "હોમ",
    create: "બનાવો",
    history: "ઇતિહાસ",
    settings: "સેટિંગ્સ",
    createNewCard: "નવું કાર્ડ બનાવો",
    categories: {
      shradhanjali: "શ્રદ્ધાંજલિ",
      tribute: "શ્રદ્ધાસુમન",
      besnu: "બેસણું",
      deathAnniversary: "પુણ્યતિથિ",
      memorialPosts: "સ્મૃતિ પોસ્ટ",
    },
    templateGallery: "ટેમ્પલેટ ગેલેરી",
    selectTemplate: "ટેમ્પલેટ પસંદ કરો",
    addPhoto: "ફોટો ઉમેરો",
    cardDetails: "કાર્ડ વિગતો",
    preview: "પ્રીવ્યૂ",
    savedCards: "સાચવેલા કાર્ડ",
    fullName: "પૂરું નામ",
    age: "ઉંમર",
    fatherHusbandOf: "પિતા/પતિ",
    dateOfDeath: "મૃત્યુ તારીખ",
    messagePrayer: "સંદેશ / પ્રાર્થના",
    addressVillage: "સરનામું / ગામ",
    contactNumber: "સંપર્ક નંબર",
    required: "ફરજિયાત",
    optional: "વૈકલ્પિક",
    previewCard: "કાર્ડ જુઓ",
    saveToGallery: "ગેલેરીમાં સાચવો",
    share: "શેર કરો",
    edit: "સંપાદિત કરો",
    delete: "કાઢી નાખો",
    cancel: "રદ કરો",
    confirm: "પુષ્ટિ કરો",
    deleteConfirm: "શું તમે ખરેખર આ કાર્ડ કાઢી નાખવા માંગો છો?",
    noSavedCards: "હજી સુધી કોઈ કાર્ડ સાચવ્યું નથી",
    textSize: "ટેક્સ્ટ સાઇઝ",
    alignment: "ગોઠવણી",
    decorations: "સજાવટ",
    diya: "દીવો",
    garland: "માળા",
    flowers: "ફૂલ",
    candle: "મીણબત્તી",
    ribbon: "રિબન",
    selectPhoto: "ફોટો પસંદ કરો",
    cropPhoto: "ફોટો કાપો",
    rotate: "ફેરવો",
    zoom: "ઝૂમ",
    mask: "માસ્ક",
    oval: "અંડાકાર",
    round: "ગોળ",
    filter: "ફિલ્ટર",
    grayscale: "ગ્રેસ્કેલ",
    original: "મૂળ",
    done: "પૂર્ણ",
    language: "ભાષા",
    contactSupport: "સંપર્ક અને સહાય",
    termsPrivacy: "શરતો અને ગોપનીયતા",
    version: "વર્ઝન",
    saved: "ગેલેરીમાં સાચવ્યું",
    shared: "સફળતાપૂર્વક શેર કર્યું",
    english: "English",
    gujarati: "ગુજરાતી",
    all: "બધા",
    chooseFromGallery: "ગેલેરીમાંથી પસંદ કરો",
    takePhoto: "ફોટો લો",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_KEY = "@post_hub_language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
      if (savedLanguage === "en" || savedLanguage === "gu") {
        setLanguageState(savedLanguage);
      }
    } catch (error) {
      console.error("Error loading language:", error);
    }
  };

  const setLanguage = async (lang: Language) => {
    try {
      await AsyncStorage.setItem(LANGUAGE_KEY, lang);
      setLanguageState(lang);
    } catch (error) {
      console.error("Error saving language:", error);
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
