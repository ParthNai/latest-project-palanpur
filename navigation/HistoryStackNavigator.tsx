import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HistoryScreen from "@/screens/HistoryScreen";
import PreviewScreen from "@/screens/PreviewScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { getCommonScreenOptions } from "@/navigation/screenOptions";
import { TemplateCategory } from "@/data/templates";

export type HistoryStackParamList = {
  HistoryList: undefined;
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
    cardId: string;
  };
};

const Stack = createNativeStackNavigator<HistoryStackParamList>();

export default function HistoryStackNavigator() {
  const { theme, isDark } = useTheme();
  const { t } = useLanguage();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name="HistoryList"
        component={HistoryScreen}
        options={{
          headerTitle: () => <HeaderTitle title={t.savedCards} />,
        }}
      />
      <Stack.Screen
        name="Preview"
        component={PreviewScreen}
        options={{
          headerTitle: t.preview,
        }}
      />
    </Stack.Navigator>
  );
}
