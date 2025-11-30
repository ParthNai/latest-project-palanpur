import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { TemplateCategory, CATEGORY_ICONS } from "@/data/templates";
import Spacer from "@/components/Spacer";

type HomeStackParamList = {
  Home: undefined;
  TemplateGallery: { category: TemplateCategory };
  Settings: undefined;
};

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "Home">;
};

const CATEGORIES: TemplateCategory[] = [
  "shradhanjali",
  "tribute",
  "besnu",
  "deathAnniversary",
  "memorialPosts",
];

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const getCategoryName = (category: TemplateCategory): string => {
    return t.categories[category];
  };

  const handleCategoryPress = (category: TemplateCategory) => {
    navigation.navigate("TemplateGallery", { category });
  };

  const handleCreatePress = () => {
    navigation.navigate("TemplateGallery", { category: "shradhanjali" });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <ScreenScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedText type="h2" style={styles.sectionTitle}>
          {t.categories.shradhanjali}
        </ThemedText>
        <ThemedText type="small" style={[styles.subtitle, { color: theme.textSecondary }]}>
          {t.selectTemplate}
        </ThemedText>
        
        <Spacer height={Spacing.xl} />

        <View style={styles.categoriesGrid}>
          {CATEGORIES.map((category) => (
            <Pressable
              key={category}
              onPress={() => handleCategoryPress(category)}
              style={({ pressed }) => [
                styles.categoryCard,
                {
                  backgroundColor: theme.backgroundDefault,
                  transform: [{ scale: pressed ? 0.96 : 1 }],
                },
              ]}
            >
              <View style={[styles.iconContainer, { backgroundColor: theme.primary + "20" }]}>
                <Feather
                  name={CATEGORY_ICONS[category] as any}
                  size={28}
                  color={theme.primary}
                />
              </View>
              <ThemedText type="h4" style={styles.categoryName}>
                {getCategoryName(category)}
              </ThemedText>
            </Pressable>
          ))}
        </View>

        <Spacer height={Spacing["3xl"]} />
      </ScreenScrollView>

      <View style={[styles.bottomContainer, { backgroundColor: theme.backgroundRoot }]}>
        <Pressable
          onPress={handleCreatePress}
          style={({ pressed }) => [
            styles.createButton,
            {
              backgroundColor: theme.primary,
              opacity: pressed ? 0.9 : 1,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            },
          ]}
        >
          <Feather name="plus" size={24} color="#FFFFFF" />
          <ThemedText type="h4" style={styles.createButtonText}>
            {t.createNewCard}
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  sectionTitle: {
    marginBottom: Spacing.xs,
  },
  subtitle: {
    opacity: 0.7,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  categoryCard: {
    width: "47%",
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    gap: Spacing.md,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryName: {
    textAlign: "center",
  },
  bottomContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing["3xl"],
  },
  createButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    gap: Spacing.sm,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
