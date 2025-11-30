import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, Platform, Alert, Image, Linking } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import * as ImagePicker from "expo-image-picker";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { TemplateCategory } from "@/data/templates";

type HomeStackParamList = {
  PhotoEdit: { templateId: string; category: TemplateCategory };
  UserInput: { templateId: string; category: TemplateCategory; photo: string | null; photoMask: "oval" | "round"; photoFilter: "original" | "grayscale" };
};

type PhotoEditScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "PhotoEdit">;
  route: RouteProp<HomeStackParamList, "PhotoEdit">;
};

export default function PhotoEditScreen({ navigation, route }: PhotoEditScreenProps) {
  const { templateId, category } = route.params;
  const { theme } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  const [photo, setPhoto] = useState<string | null>(null);
  const [mask, setMask] = useState<"oval" | "round">("oval");
  const [filter, setFilter] = useState<"original" | "grayscale">("original");
  const [rotation, setRotation] = useState(0);
  const [mediaLibraryPermission, requestMediaLibraryPermission] = ImagePicker.useMediaLibraryPermissions();
  const [cameraPermission, requestCameraPermission] = ImagePicker.useCameraPermissions();

  const openSettings = async () => {
    if (Platform.OS !== "web") {
      try {
        await Linking.openSettings();
      } catch (error) {
        console.log("Could not open settings");
      }
    }
  };

  const pickImageFromGallery = async () => {
    if (!mediaLibraryPermission?.granted) {
      if (mediaLibraryPermission?.canAskAgain !== false) {
        const result = await requestMediaLibraryPermission();
        if (!result.granted) {
          return;
        }
      } else {
        Alert.alert(
          "Permission Required",
          "Photo library access is required. Please enable it in Settings.",
          [
            { text: t.cancel, style: "cancel" },
            ...(Platform.OS !== "web" ? [{ text: "Open Settings", onPress: openSettings }] : []),
          ]
        );
        return;
      }
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhoto(result.assets[0].uri);
    }
  };

  const takePhotoWithCamera = async () => {
    if (Platform.OS === "web") {
      Alert.alert("Not Available", "Camera is not available on web. Please use Expo Go on your mobile device.");
      return;
    }

    if (!cameraPermission?.granted) {
      if (cameraPermission?.canAskAgain !== false) {
        const result = await requestCameraPermission();
        if (!result.granted) {
          return;
        }
      } else {
        Alert.alert(
          "Permission Required",
          "Camera access is required. Please enable it in Settings.",
          [
            { text: t.cancel, style: "cancel" },
            { text: "Open Settings", onPress: openSettings },
          ]
        );
        return;
      }
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhoto(result.assets[0].uri);
    }
  };

  const pickImage = async () => {
    if (Platform.OS === "web") {
      pickImageFromGallery();
    } else {
      Alert.alert(
        t.selectPhoto,
        "",
        [
          {
            text: t.chooseFromGallery,
            onPress: pickImageFromGallery,
          },
          {
            text: t.takePhoto,
            onPress: takePhotoWithCamera,
          },
          {
            text: t.cancel,
            style: "cancel",
          },
        ]
      );
    }
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleDone = () => {
    navigation.navigate("UserInput", {
      templateId,
      category,
      photo,
      photoMask: mask,
      photoFilter: filter,
    });
  };

  const handleSkip = () => {
    navigation.navigate("UserInput", {
      templateId,
      category,
      photo: null,
      photoMask: mask,
      photoFilter: filter,
    });
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.content, { paddingTop: headerHeight + Spacing.xl }]}>
        <View style={styles.photoContainer}>
          {photo ? (
            <View
              style={[
                styles.photoWrapper,
                mask === "round" ? styles.roundMask : styles.ovalMask,
                { backgroundColor: theme.backgroundSecondary },
              ]}
            >
              <Image
                source={{ uri: photo }}
                style={[
                  styles.photo,
                  { transform: [{ rotate: `${rotation}deg` }] },
                  filter === "grayscale" && styles.grayscale,
                ]}
                resizeMode="cover"
              />
            </View>
          ) : (
            <Pressable
              onPress={pickImage}
              style={[styles.photoPlaceholder, { backgroundColor: theme.backgroundSecondary }]}
            >
              <Feather name="camera" size={48} color={theme.primary} />
              <ThemedText type="body" style={{ color: theme.textSecondary, marginTop: Spacing.md }}>
                {t.selectPhoto}
              </ThemedText>
            </Pressable>
          )}
        </View>

        {photo && (
          <View style={styles.editTools}>
            <Pressable
              onPress={pickImage}
              style={[styles.toolButton, { backgroundColor: theme.backgroundSecondary }]}
            >
              <Feather name="image" size={22} color={theme.text} />
              <ThemedText type="small">{t.chooseFromGallery}</ThemedText>
            </Pressable>

            <Pressable
              onPress={handleRotate}
              style={[styles.toolButton, { backgroundColor: theme.backgroundSecondary }]}
            >
              <Feather name="rotate-cw" size={22} color={theme.text} />
              <ThemedText type="small">{t.rotate}</ThemedText>
            </Pressable>
          </View>
        )}

        <View style={styles.optionsContainer}>
          <ThemedText type="h4" style={styles.optionTitle}>{t.mask}</ThemedText>
          <View style={styles.optionsRow}>
            <Pressable
              onPress={() => setMask("oval")}
              style={[
                styles.optionButton,
                {
                  backgroundColor: mask === "oval" ? theme.primary : theme.backgroundSecondary,
                },
              ]}
            >
              <ThemedText
                type="small"
                style={{ color: mask === "oval" ? "#FFFFFF" : theme.text }}
              >
                {t.oval}
              </ThemedText>
            </Pressable>
            <Pressable
              onPress={() => setMask("round")}
              style={[
                styles.optionButton,
                {
                  backgroundColor: mask === "round" ? theme.primary : theme.backgroundSecondary,
                },
              ]}
            >
              <ThemedText
                type="small"
                style={{ color: mask === "round" ? "#FFFFFF" : theme.text }}
              >
                {t.round}
              </ThemedText>
            </Pressable>
          </View>

          <ThemedText type="h4" style={styles.optionTitle}>{t.filter}</ThemedText>
          <View style={styles.optionsRow}>
            <Pressable
              onPress={() => setFilter("original")}
              style={[
                styles.optionButton,
                {
                  backgroundColor: filter === "original" ? theme.primary : theme.backgroundSecondary,
                },
              ]}
            >
              <ThemedText
                type="small"
                style={{ color: filter === "original" ? "#FFFFFF" : theme.text }}
              >
                {t.original}
              </ThemedText>
            </Pressable>
            <Pressable
              onPress={() => setFilter("grayscale")}
              style={[
                styles.optionButton,
                {
                  backgroundColor: filter === "grayscale" ? theme.primary : theme.backgroundSecondary,
                },
              ]}
            >
              <ThemedText
                type="small"
                style={{ color: filter === "grayscale" ? "#FFFFFF" : theme.text }}
              >
                {t.grayscale}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </View>

      <View style={[styles.bottomButtons, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <Pressable
          onPress={handleSkip}
          style={[styles.skipButton, { borderColor: theme.border }]}
        >
          <ThemedText type="body">{t.optional}</ThemedText>
        </Pressable>
        <Pressable
          onPress={handleDone}
          style={[styles.doneButton, { backgroundColor: theme.primary }]}
        >
          <ThemedText type="body" style={{ color: "#FFFFFF", fontWeight: "600" }}>
            {t.done}
          </ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  photoContainer: {
    alignItems: "center",
    marginVertical: Spacing.xl,
  },
  photoWrapper: {
    width: 200,
    height: 240,
    overflow: "hidden",
  },
  ovalMask: {
    borderRadius: 100,
  },
  roundMask: {
    borderRadius: 120,
    width: 200,
    height: 200,
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  grayscale: {
    opacity: 0.9,
  },
  photoPlaceholder: {
    width: 200,
    height: 240,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  editTools: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  toolButton: {
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.xs,
  },
  optionsContainer: {
    gap: Spacing.md,
  },
  optionTitle: {
    marginTop: Spacing.md,
  },
  optionsRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  optionButton: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
  },
  bottomButtons: {
    flexDirection: "row",
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  skipButton: {
    flex: 1,
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  doneButton: {
    flex: 1,
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
});
