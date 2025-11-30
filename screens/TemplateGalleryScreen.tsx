import React from "react";
import { View, StyleSheet, Pressable, FlatList } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Template, getTemplatesByCategory, TemplateCategory } from "@/data/templates";

type HomeStackParamList = {
  Home: undefined;
  TemplateGallery: { category: TemplateCategory };
  PhotoEdit: { templateId: string; category: TemplateCategory };
};

type TemplateGalleryScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "TemplateGallery">;
  route: RouteProp<HomeStackParamList, "TemplateGallery">;
};

export default function TemplateGalleryScreen({ navigation, route }: TemplateGalleryScreenProps) {
  const { category } = route.params;
  const { theme } = useTheme();
  const { t, language } = useLanguage();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const templates = getTemplatesByCategory(category);

  const getLanguageLabel = (lang: string): string => {
    if (lang === "en") return "EN";
    if (lang === "gu") return "GU";
    return "EN/GU";
  };

  const handleTemplatePress = (template: Template) => {
    navigation.navigate("PhotoEdit", { templateId: template.id, category });
  };

  const renderTemplate = ({ item, index }: { item: Template; index: number }) => (
    <Pressable
      onPress={() => handleTemplatePress(item)}
      style={({ pressed }) => [
        styles.templateCard,
        {
          backgroundColor: item.backgroundColor,
          transform: [{ scale: pressed ? 0.96 : 1 }],
          marginRight: index % 2 === 0 ? Spacing.sm : 0,
          marginLeft: index % 2 === 1 ? Spacing.sm : 0,
        },
      ]}
    >
      <View style={[styles.templateFrame, { borderColor: item.accentColor }]}>
        <View style={[styles.photoPlaceholder, { backgroundColor: item.accentColor + "40" }]}>
          <Feather name="user" size={32} color={item.accentColor} />
        </View>
        
        <View style={styles.templateTextArea}>
          <View style={[styles.textLine, { backgroundColor: item.textColor + "60", width: "80%" }]} />
          <View style={[styles.textLine, { backgroundColor: item.textColor + "40", width: "60%" }]} />
          <View style={[styles.textLine, { backgroundColor: item.textColor + "30", width: "70%" }]} />
        </View>

        {item.hasFloral && (
          <View style={styles.floralIndicator}>
            <Feather name="sun" size={16} color={item.accentColor} />
          </View>
        )}
      </View>

      <View style={styles.templateMeta}>
        <View style={[styles.languageBadge, { backgroundColor: item.accentColor }]}>
          <ThemedText type="caption" style={styles.languageText}>
            {getLanguageLabel(item.language)}
          </ThemedText>
        </View>
        <ThemedText type="caption" style={[styles.styleLabel, { color: item.textColor + "80" }]}>
          {item.frameStyle}
        </ThemedText>
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <FlatList
        data={templates}
        renderItem={renderTemplate}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
  },
  templateCard: {
    flex: 1,
    aspectRatio: 0.65,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    padding: Spacing.sm,
    overflow: "hidden",
  },
  templateFrame: {
    flex: 1,
    borderWidth: 2,
    borderRadius: BorderRadius.xs,
    padding: Spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  photoPlaceholder: {
    width: 60,
    height: 70,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  templateTextArea: {
    alignItems: "center",
    gap: Spacing.xs,
    width: "100%",
  },
  textLine: {
    height: 6,
    borderRadius: 3,
  },
  floralIndicator: {
    position: "absolute",
    top: Spacing.xs,
    right: Spacing.xs,
  },
  templateMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  languageBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  languageText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
  styleLabel: {
    fontSize: 10,
    textTransform: "capitalize",
  },
});
