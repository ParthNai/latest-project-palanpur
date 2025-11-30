import React, { useState, useRef } from "react";
import { View, StyleSheet, Pressable, Alert, Platform, Image, ScrollView, Linking } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import * as Sharing from "expo-sharing";
import * as MediaLibrary from "expo-media-library";
import { captureRef } from "react-native-view-shot";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { TemplateCategory, getTemplateById } from "@/data/templates";
import { saveCard, createEmptyCard } from "@/utils/storage";

type HomeStackParamList = {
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
  Home: undefined;
};

type PreviewScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "Preview">;
  route: RouteProp<HomeStackParamList, "Preview">;
};

export default function PreviewScreen({ navigation, route }: PreviewScreenProps) {
  const params = route.params;
  const { theme } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const cardRef = useRef<View>(null);

  const template = getTemplateById(params.templateId);
  const [mediaLibraryPermission, requestMediaLibraryPermission] = MediaLibrary.usePermissions();

  const [textSize, setTextSize] = useState(16);
  const [textAlignment, setTextAlignment] = useState<"left" | "center" | "right">("center");
  const [decorations, setDecorations] = useState({
    diya: true,
    garland: false,
    flowers: true,
    candle: false,
    ribbon: false,
  });
  const [isSaving, setIsSaving] = useState(false);

  const toggleDecoration = (key: keyof typeof decorations) => {
    setDecorations((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const openSettings = async () => {
    if (Platform.OS !== "web") {
      try {
        await Linking.openSettings();
      } catch (error) {
        console.log("Could not open settings");
      }
    }
  };

  const requestMediaPermission = async (): Promise<boolean> => {
    if (Platform.OS === "web") {
      return true;
    }

    if (mediaLibraryPermission?.granted) {
      return true;
    }

    if (mediaLibraryPermission?.canAskAgain !== false) {
      const result = await requestMediaLibraryPermission();
      return result.granted;
    }

    Alert.alert(
      "Permission Required",
      "Media library access is required to save images. Please enable it in Settings.",
      [
        { text: t.cancel, style: "cancel" },
        { text: "Open Settings", onPress: openSettings },
      ]
    );
    return false;
  };

  const handleSaveToGallery = async () => {
    if (!cardRef.current) return;
    setIsSaving(true);

    try {
      const hasPermission = await requestMediaPermission();
      if (!hasPermission) {
        setIsSaving(false);
        return;
      }

      const uri = await captureRef(cardRef, {
        format: "png",
        quality: 1,
        width: 1080,
        height: 1920,
      });

      if (Platform.OS !== "web") {
        await MediaLibrary.saveToLibraryAsync(uri);
      }

      const card = createEmptyCard(params.templateId, params.category);
      card.photo = params.photo;
      card.photoMask = params.photoMask;
      card.photoFilter = params.photoFilter;
      card.fullName = params.fullName;
      card.age = params.age;
      card.fatherHusbandOf = params.fatherHusbandOf;
      card.dateOfDeath = params.dateOfDeath;
      card.message = params.message;
      card.address = params.address;
      card.contactNumber = params.contactNumber;
      card.textSize = textSize;
      card.textAlignment = textAlignment;
      card.decorations = decorations;

      await saveCard(card);

      Alert.alert(t.saved, "", [
        { text: "OK", onPress: () => navigation.navigate("Home") },
      ]);
    } catch (error) {
      console.error("Error saving:", error);
      Alert.alert("Error", "Failed to save image. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleShare = async () => {
    if (!cardRef.current) return;
    setIsSaving(true);

    try {
      const uri = await captureRef(cardRef, {
        format: "png",
        quality: 1,
        width: 1080,
        height: 1920,
      });

      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
        await Sharing.shareAsync(uri, {
          mimeType: "image/png",
          dialogTitle: t.share,
        });
      } else {
        if (Platform.OS === "web") {
          Alert.alert("Share", "Sharing is not available on web. Please use Expo Go on your mobile device.");
        } else {
          Alert.alert("Share", "Sharing is not available on this device.");
        }
      }
    } catch (error) {
      console.error("Error sharing:", error);
      Alert.alert("Error", "Failed to share image. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!template) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Template not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: headerHeight + Spacing.md, paddingBottom: 200 + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          ref={cardRef}
          style={[styles.cardPreview, { backgroundColor: template.backgroundColor }]}
          collapsable={false}
        >
          <View style={[styles.cardFrame, { borderColor: template.accentColor }]}>
            {decorations.garland && (
              <View style={styles.garlandTop}>
                <View style={[styles.garlandDot, { backgroundColor: template.accentColor }]} />
                <View style={[styles.garlandDot, { backgroundColor: template.accentColor }]} />
                <View style={[styles.garlandDot, { backgroundColor: template.accentColor }]} />
              </View>
            )}

            {decorations.flowers && (
              <View style={styles.flowersCorner}>
                <Feather name="sun" size={20} color={template.accentColor} />
              </View>
            )}

            <View style={styles.photoSection}>
              {params.photo ? (
                <View
                  style={[
                    styles.photoWrapper,
                    params.photoMask === "round" ? styles.roundPhoto : styles.ovalPhoto,
                    { borderColor: template.accentColor },
                  ]}
                >
                  <Image
                    source={{ uri: params.photo }}
                    style={[
                      styles.photo,
                      params.photoFilter === "grayscale" && styles.grayscale,
                    ]}
                    resizeMode="cover"
                  />
                </View>
              ) : (
                <View
                  style={[
                    styles.photoPlaceholder,
                    { backgroundColor: template.accentColor + "30", borderColor: template.accentColor },
                  ]}
                >
                  <Feather name="user" size={40} color={template.accentColor} />
                </View>
              )}
            </View>

            <View style={styles.textSection}>
              <ThemedText
                type="h2"
                style={[
                  styles.nameText,
                  {
                    color: template.textColor,
                    fontSize: textSize + 8,
                    textAlign: textAlignment,
                  },
                ]}
              >
                {params.fullName}
              </ThemedText>

              {(params.age || params.fatherHusbandOf) && (
                <ThemedText
                  type="body"
                  style={[
                    styles.detailText,
                    { color: template.textColor, fontSize: textSize, textAlign: textAlignment },
                  ]}
                >
                  {params.age ? `Age: ${params.age}` : ""}
                  {params.age && params.fatherHusbandOf ? " | " : ""}
                  {params.fatherHusbandOf ? `${params.fatherHusbandOf}` : ""}
                </ThemedText>
              )}

              {params.dateOfDeath && (
                <ThemedText
                  type="body"
                  style={[
                    styles.dateText,
                    { color: template.accentColor, fontSize: textSize, textAlign: textAlignment },
                  ]}
                >
                  {params.dateOfDeath}
                </ThemedText>
              )}

              {params.message && (
                <ThemedText
                  type="body"
                  style={[
                    styles.messageText,
                    { color: template.textColor, fontSize: textSize - 2, textAlign: textAlignment },
                  ]}
                >
                  {params.message}
                </ThemedText>
              )}

              {params.address && (
                <ThemedText
                  type="small"
                  style={[
                    styles.addressText,
                    { color: template.textColor + "CC", fontSize: textSize - 2, textAlign: textAlignment },
                  ]}
                >
                  {params.address}
                </ThemedText>
              )}
            </View>

            <View style={styles.decorationsRow}>
              {decorations.diya && (
                <Feather name="sun" size={24} color={template.accentColor} />
              )}
              {decorations.candle && (
                <Feather name="droplet" size={24} color={template.accentColor} />
              )}
              {decorations.ribbon && (
                <Feather name="award" size={24} color={template.accentColor} />
              )}
            </View>
          </View>
        </View>

        <View style={[styles.editPanel, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.panelTitle}>{t.textSize}</ThemedText>
          <View style={styles.sizeButtons}>
            <Pressable
              onPress={() => setTextSize((s) => Math.max(12, s - 2))}
              style={[styles.sizeButton, { backgroundColor: theme.backgroundSecondary }]}
            >
              <ThemedText type="h3">A-</ThemedText>
            </Pressable>
            <ThemedText type="body">{textSize}px</ThemedText>
            <Pressable
              onPress={() => setTextSize((s) => Math.min(24, s + 2))}
              style={[styles.sizeButton, { backgroundColor: theme.backgroundSecondary }]}
            >
              <ThemedText type="h3">A+</ThemedText>
            </Pressable>
          </View>

          <ThemedText type="h4" style={styles.panelTitle}>{t.alignment}</ThemedText>
          <View style={styles.alignButtons}>
            {(["left", "center", "right"] as const).map((align) => (
              <Pressable
                key={align}
                onPress={() => setTextAlignment(align)}
                style={[
                  styles.alignButton,
                  {
                    backgroundColor: textAlignment === align ? theme.primary : theme.backgroundSecondary,
                  },
                ]}
              >
                <Feather
                  name={`align-${align}` as any}
                  size={20}
                  color={textAlignment === align ? "#FFFFFF" : theme.text}
                />
              </Pressable>
            ))}
          </View>

          <ThemedText type="h4" style={styles.panelTitle}>{t.decorations}</ThemedText>
          <View style={styles.decorationButtons}>
            {(Object.keys(decorations) as (keyof typeof decorations)[]).map((key) => (
              <Pressable
                key={key}
                onPress={() => toggleDecoration(key)}
                style={[
                  styles.decorationButton,
                  {
                    backgroundColor: decorations[key] ? theme.primary : theme.backgroundSecondary,
                  },
                ]}
              >
                <ThemedText
                  type="small"
                  style={{ color: decorations[key] ? "#FFFFFF" : theme.text }}
                >
                  {t[key]}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomActions, { paddingBottom: insets.bottom + Spacing.lg, backgroundColor: theme.backgroundRoot }]}>
        <Pressable
          onPress={handleSaveToGallery}
          disabled={isSaving}
          style={[styles.actionButton, { backgroundColor: theme.primary, opacity: isSaving ? 0.6 : 1 }]}
        >
          <Feather name="download" size={22} color="#FFFFFF" />
          <ThemedText type="body" style={{ color: "#FFFFFF", fontWeight: "600" }}>
            {t.saveToGallery}
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={handleShare}
          disabled={isSaving}
          style={[styles.shareButton, { borderColor: theme.primary, opacity: isSaving ? 0.6 : 1 }]}
        >
          <Feather name="share-2" size={22} color={theme.primary} />
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
  },
  cardPreview: {
    aspectRatio: 9 / 16,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
    marginBottom: Spacing.xl,
  },
  cardFrame: {
    flex: 1,
    borderWidth: 3,
    margin: Spacing.lg,
    borderRadius: BorderRadius.sm,
    padding: Spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  garlandTop: {
    position: "absolute",
    top: Spacing.md,
    flexDirection: "row",
    gap: Spacing.lg,
  },
  garlandDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  flowersCorner: {
    position: "absolute",
    top: Spacing.md,
    right: Spacing.md,
  },
  photoSection: {
    marginBottom: Spacing.xl,
  },
  photoWrapper: {
    width: 120,
    height: 150,
    overflow: "hidden",
    borderWidth: 3,
  },
  ovalPhoto: {
    borderRadius: 60,
  },
  roundPhoto: {
    borderRadius: 75,
    width: 120,
    height: 120,
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  grayscale: {
    opacity: 0.9,
  },
  photoPlaceholder: {
    width: 120,
    height: 150,
    borderRadius: 60,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  textSection: {
    alignItems: "center",
    width: "100%",
    gap: Spacing.sm,
  },
  nameText: {
    fontWeight: "700",
  },
  detailText: {
    opacity: 0.9,
  },
  dateText: {
    fontWeight: "600",
    marginVertical: Spacing.xs,
  },
  messageText: {
    fontStyle: "italic",
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  addressText: {
    marginTop: Spacing.sm,
  },
  decorationsRow: {
    flexDirection: "row",
    gap: Spacing.lg,
    marginTop: Spacing.xl,
  },
  editPanel: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  panelTitle: {
    marginTop: Spacing.sm,
  },
  sizeButtons: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xl,
  },
  sizeButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  alignButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  alignButton: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  decorationButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  decorationButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  bottomActions: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  shareButton: {
    width: Spacing.buttonHeight,
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
});
