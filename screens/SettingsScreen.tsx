import React from "react";
import { View, StyleSheet, Pressable, Linking, Alert } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import Constants from "expo-constants";

export default function SettingsScreen() {
  const { theme } = useTheme();
  const { t, language, setLanguage } = useLanguage();

  const handleLanguageChange = (lang: "en" | "gu") => {
    setLanguage(lang);
  };

  const handleContactSupport = () => {
    const email = "support@posthubbylatest.com";
    const subject = "Support Request - Post Hub by Latest";
    Linking.openURL(`mailto:${email}?subject=${encodeURIComponent(subject)}`).catch(() => {
      Alert.alert("Error", "Could not open email app");
    });
  };

  const handleTermsPrivacy = () => {
    Linking.openURL("https://posthubbylatest.com/terms").catch(() => {
      Alert.alert("Terms & Privacy", "Visit posthubbylatest.com/terms for our terms and privacy policy.");
    });
  };

  const appVersion = Constants.expoConfig?.version || "1.0.0";

  const SettingItem = ({
    icon,
    title,
    value,
    onPress,
    showChevron = true,
  }: {
    icon: string;
    title: string;
    value?: string;
    onPress?: () => void;
    showChevron?: boolean;
  }) => (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.settingItem,
        {
          backgroundColor: theme.backgroundDefault,
          opacity: pressed && onPress ? 0.8 : 1,
        },
      ]}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.iconContainer, { backgroundColor: theme.primary + "20" }]}>
          <Feather name={icon as any} size={20} color={theme.primary} />
        </View>
        <ThemedText type="body">{title}</ThemedText>
      </View>
      <View style={styles.settingRight}>
        {value && (
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {value}
          </ThemedText>
        )}
        {showChevron && onPress && (
          <Feather name="chevron-right" size={20} color={theme.textSecondary} />
        )}
      </View>
    </Pressable>
  );

  return (
    <ScreenScrollView>
      <View style={styles.section}>
        <ThemedText type="caption" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          {t.language.toUpperCase()}
        </ThemedText>
        <View style={[styles.languageContainer, { backgroundColor: theme.backgroundDefault }]}>
          <Pressable
            onPress={() => handleLanguageChange("en")}
            style={[
              styles.languageOption,
              {
                backgroundColor: language === "en" ? theme.primary : "transparent",
              },
            ]}
          >
            <ThemedText
              type="body"
              style={{
                color: language === "en" ? "#FFFFFF" : theme.text,
                fontWeight: language === "en" ? "600" : "400",
              }}
            >
              {t.english}
            </ThemedText>
          </Pressable>
          <Pressable
            onPress={() => handleLanguageChange("gu")}
            style={[
              styles.languageOption,
              {
                backgroundColor: language === "gu" ? theme.primary : "transparent",
              },
            ]}
          >
            <ThemedText
              type="body"
              style={{
                color: language === "gu" ? "#FFFFFF" : theme.text,
                fontWeight: language === "gu" ? "600" : "400",
              }}
            >
              {t.gujarati}
            </ThemedText>
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText type="caption" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          SUPPORT
        </ThemedText>
        <SettingItem
          icon="mail"
          title={t.contactSupport}
          onPress={handleContactSupport}
        />
        <SettingItem
          icon="file-text"
          title={t.termsPrivacy}
          onPress={handleTermsPrivacy}
        />
      </View>

      <View style={styles.section}>
        <ThemedText type="caption" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          ABOUT
        </ThemedText>
        <SettingItem
          icon="info"
          title={t.version}
          value={appVersion}
          showChevron={false}
        />
      </View>

      <View style={styles.footer}>
        <ThemedText type="small" style={{ color: theme.textSecondary, textAlign: "center" }}>
          {t.appName}
        </ThemedText>
        <ThemedText type="caption" style={{ color: theme.textDisabled, textAlign: "center", marginTop: Spacing.xs }}>
          Made with care for memorial tributes
        </ThemedText>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },
  languageContainer: {
    flexDirection: "row",
    borderRadius: BorderRadius.md,
    padding: Spacing.xs,
    gap: Spacing.xs,
  },
  languageOption: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  footer: {
    marginTop: Spacing["3xl"],
    paddingVertical: Spacing.xl,
  },
});
