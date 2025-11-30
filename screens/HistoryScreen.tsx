import React, { useState, useCallback } from "react";
import { View, StyleSheet, Pressable, FlatList, Alert, Image } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useFocusEffect } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { SavedCard, getSavedCards, deleteCard } from "@/utils/storage";
import { getTemplateById, TemplateCategory } from "@/data/templates";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

type HistoryStackParamList = {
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

type HistoryScreenProps = {
  navigation: NativeStackNavigationProp<HistoryStackParamList, "HistoryList">;
};

export default function HistoryScreen({ navigation }: HistoryScreenProps) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();

  const [cards, setCards] = useState<SavedCard[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadCards = async () => {
    setLoading(true);
    try {
      const savedCards = await getSavedCards();
      setCards(savedCards);
    } catch (error) {
      console.error("Error loading cards:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadCards();
    }, [])
  );

  const handleCardPress = (card: SavedCard) => {
    if (isEditMode) return;

    navigation.navigate("Preview", {
      templateId: card.templateId,
      category: card.category as TemplateCategory,
      photo: card.photo,
      photoMask: card.photoMask,
      photoFilter: card.photoFilter,
      fullName: card.fullName,
      age: card.age,
      fatherHusbandOf: card.fatherHusbandOf,
      dateOfDeath: card.dateOfDeath,
      message: card.message,
      address: card.address,
      contactNumber: card.contactNumber,
      cardId: card.id,
    });
  };

  const handleDeleteCard = (cardId: string) => {
    Alert.alert(t.delete, t.deleteConfirm, [
      { text: t.cancel, style: "cancel" },
      {
        text: t.delete,
        style: "destructive",
        onPress: async () => {
          try {
            await deleteCard(cardId);
            setCards((prev) => prev.filter((c) => c.id !== cardId));
          } catch (error) {
            console.error("Error deleting card:", error);
          }
        },
      },
    ]);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const renderCard = ({ item }: { item: SavedCard }) => {
    const template = getTemplateById(item.templateId);

    return (
      <Pressable
        onPress={() => handleCardPress(item)}
        style={({ pressed }) => [
          styles.cardItem,
          {
            backgroundColor: template?.backgroundColor || theme.backgroundDefault,
            transform: [{ scale: pressed && !isEditMode ? 0.97 : 1 }],
          },
        ]}
      >
        <View style={[styles.cardFrame, { borderColor: template?.accentColor || theme.primary }]}>
          {item.photo ? (
            <Image
              source={{ uri: item.photo }}
              style={[
                styles.cardPhoto,
                item.photoFilter === "grayscale" && styles.grayscale,
              ]}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.photoPlaceholder, { backgroundColor: (template?.accentColor || theme.primary) + "30" }]}>
              <Feather name="user" size={24} color={template?.accentColor || theme.primary} />
            </View>
          )}

          <ThemedText
            type="small"
            style={[styles.cardName, { color: template?.textColor || "#FFFFFF" }]}
            numberOfLines={1}
          >
            {item.fullName}
          </ThemedText>
        </View>

        <View style={styles.cardMeta}>
          <ThemedText type="caption" style={{ color: theme.textSecondary }}>
            {formatDate(item.createdAt)}
          </ThemedText>
        </View>

        {isEditMode && (
          <Pressable
            onPress={() => handleDeleteCard(item.id)}
            style={[styles.deleteButton, { backgroundColor: theme.error }]}
          >
            <Feather name="trash-2" size={16} color="#FFFFFF" />
          </Pressable>
        )}
      </Pressable>
    );
  };

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={[styles.emptyIcon, { backgroundColor: theme.backgroundSecondary }]}>
        <Feather name="image" size={48} color={theme.textSecondary} />
      </View>
      <ThemedText type="h3" style={styles.emptyTitle}>
        {t.noSavedCards}
      </ThemedText>
      <ThemedText type="body" style={[styles.emptyText, { color: theme.textSecondary }]}>
        {t.createNewCard}
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      {cards.length > 0 && (
        <View style={[styles.header, { paddingTop: headerHeight + Spacing.md }]}>
          <Pressable
            onPress={() => setIsEditMode(!isEditMode)}
            style={[styles.editButton, { backgroundColor: theme.backgroundSecondary }]}
          >
            <Feather
              name={isEditMode ? "check" : "trash-2"}
              size={18}
              color={isEditMode ? theme.primary : theme.text}
            />
            <ThemedText type="small" style={{ color: isEditMode ? theme.primary : theme.text }}>
              {isEditMode ? t.done : t.edit}
            </ThemedText>
          </Pressable>
        </View>
      )}

      <FlatList
        data={cards}
        renderItem={renderCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: cards.length > 0 ? Spacing.md : headerHeight + Spacing.xl,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
        ]}
        columnWrapperStyle={cards.length > 0 ? styles.row : undefined}
        ListEmptyComponent={!loading ? EmptyState : null}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
  },
  row: {
    gap: Spacing.md,
  },
  cardItem: {
    flex: 1,
    aspectRatio: 0.75,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    overflow: "hidden",
  },
  cardFrame: {
    flex: 1,
    borderWidth: 2,
    margin: Spacing.sm,
    borderRadius: BorderRadius.xs,
    padding: Spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  cardPhoto: {
    width: 50,
    height: 60,
    borderRadius: 25,
    marginBottom: Spacing.sm,
  },
  grayscale: {
    opacity: 0.9,
  },
  photoPlaceholder: {
    width: 50,
    height: 60,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  cardName: {
    textAlign: "center",
    fontWeight: "600",
  },
  cardMeta: {
    paddingHorizontal: Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  deleteButton: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing["3xl"],
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  emptyText: {
    textAlign: "center",
  },
});
