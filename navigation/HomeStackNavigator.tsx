import React from "react";
import { Pressable } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import HomeScreen from "@/screens/HomeScreen";
import TemplateGalleryScreen from "@/screens/TemplateGalleryScreen";
import PhotoEditScreen from "@/screens/PhotoEditScreen";
import UserInputScreen from "@/screens/UserInputScreen";
import PreviewScreen from "@/screens/PreviewScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { getCommonScreenOptions } from "@/navigation/screenOptions";
import { TemplateCategory } from "@/data/templates";

export type HomeStackParamList = {
  Home: undefined;
  TemplateGallery: { category: TemplateCategory };
  PhotoEdit: { templateId: string; category: TemplateCategory };
  UserInput: {
    templateId: string;
    category: TemplateCategory;
    photo: string | null;
    photoMask: "oval" | "round";
    photoFilter: "original" | "grayscale";
  };
  Preview: {
    templateId: string;
    category: TemplateCategory;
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
    cardId?: string;
  };
  Settings: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStackNavigator() {
  const { theme, isDark } = useTheme();
  const { t, language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "gu" : "en");
  };

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          headerTitle: () => <HeaderTitle title={t.appName} />,
          headerRight: () => (
            <Pressable
              onPress={() => navigation.navigate("Settings")}
              style={{ padding: 8 }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Feather name="settings" size={22} color={theme.text} />
            </Pressable>
          ),
          headerLeft: () => (
            <Pressable
              onPress={toggleLanguage}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 6,
                backgroundColor: theme.backgroundSecondary,
                borderRadius: 16,
              }}
            >
              <Feather
                name="globe"
                size={18}
                color={theme.primary}
              />
            </Pressable>
          ),
        })}
      />
      <Stack.Screen
        name="TemplateGallery"
        component={TemplateGalleryScreen}
        options={({ route }) => ({
          headerTitle: t.categories[route.params.category],
        })}
      />
      <Stack.Screen
        name="PhotoEdit"
        component={PhotoEditScreen}
        options={{
          headerTitle: t.addPhoto,
        }}
      />
      <Stack.Screen
        name="UserInput"
        component={UserInputScreen}
        options={{
          headerTitle: t.cardDetails,
        }}
      />
      <Stack.Screen
        name="Preview"
        component={PreviewScreen}
        options={{
          headerTitle: t.preview,
        }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          headerTitle: t.settings,
        }}
      />
    </Stack.Navigator>
  );
}
