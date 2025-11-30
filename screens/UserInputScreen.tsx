import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable, Platform } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Feather } from "@expo/vector-icons";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { TemplateCategory } from "@/data/templates";
import Spacer from "@/components/Spacer";

type HomeStackParamList = {
  UserInput: { templateId: string; category: TemplateCategory; photo: string | null; photoMask: "oval" | "round"; photoFilter: "original" | "grayscale" };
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
  };
};

type UserInputScreenProps = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "UserInput">;
  route: RouteProp<HomeStackParamList, "UserInput">;
};

export default function UserInputScreen({ navigation, route }: UserInputScreenProps) {
  const { templateId, category, photo, photoMask, photoFilter } = route.params;
  const { theme } = useTheme();
  const { t } = useLanguage();

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [fatherHusbandOf, setFatherHusbandOf] = useState("");
  const [dateOfDeath, setDateOfDeath] = useState("");
  const [message, setMessage] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleDateChange = (event: any, date?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (date) {
      setSelectedDate(date);
      const formattedDate = date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      setDateOfDeath(formattedDate);
    }
  };

  const handlePreview = () => {
    if (!fullName.trim()) {
      return;
    }

    navigation.navigate("Preview", {
      templateId,
      category,
      photo,
      photoMask,
      photoFilter,
      fullName: fullName.trim(),
      age: age.trim(),
      fatherHusbandOf: fatherHusbandOf.trim(),
      dateOfDeath: dateOfDeath.trim(),
      message: message.trim(),
      address: address.trim(),
      contactNumber: contactNumber.trim(),
    });
  };

  const renderInput = (
    label: string,
    value: string,
    onChange: (text: string) => void,
    required: boolean = false,
    multiline: boolean = false,
    keyboardType: "default" | "numeric" | "phone-pad" = "default",
    onPress?: () => void
  ) => (
    <View style={styles.inputContainer}>
      <View style={styles.labelRow}>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {label}
        </ThemedText>
        {required ? (
          <ThemedText type="caption" style={{ color: theme.error }}>
            *{t.required}
          </ThemedText>
        ) : (
          <ThemedText type="caption" style={{ color: theme.textDisabled }}>
            {t.optional}
          </ThemedText>
        )}
      </View>
      <Pressable onPress={onPress} disabled={!onPress}>
        <TextInput
          value={value}
          onChangeText={onChange}
          style={[
            styles.input,
            {
              backgroundColor: theme.backgroundDefault,
              color: theme.text,
              borderColor: required && !value.trim() ? theme.error + "50" : theme.border,
            },
            multiline && styles.multilineInput,
          ]}
          placeholderTextColor={theme.textDisabled}
          multiline={multiline}
          keyboardType={keyboardType}
          editable={!onPress}
          pointerEvents={onPress ? "none" : "auto"}
        />
      </Pressable>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <ScreenKeyboardAwareScrollView>
        {renderInput(t.fullName, fullName, setFullName, true)}
        {renderInput(t.age, age, setAge, false, false, "numeric")}
        {renderInput(t.fatherHusbandOf, fatherHusbandOf, setFatherHusbandOf)}
        
        <View style={styles.inputContainer}>
          <View style={styles.labelRow}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {t.dateOfDeath}
            </ThemedText>
            <ThemedText type="caption" style={{ color: theme.textDisabled }}>
              {t.optional}
            </ThemedText>
          </View>
          <Pressable
            onPress={() => setShowDatePicker(true)}
            style={[
              styles.input,
              styles.dateInput,
              { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
            ]}
          >
            <ThemedText type="body" style={{ color: dateOfDeath ? theme.text : theme.textDisabled }}>
              {dateOfDeath || "DD MMM YYYY"}
            </ThemedText>
            <Feather name="calendar" size={20} color={theme.textSecondary} />
          </Pressable>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={handleDateChange}
            maximumDate={new Date()}
          />
        )}

        {renderInput(t.messagePrayer, message, setMessage, false, true)}
        {renderInput(t.addressVillage, address, setAddress)}
        {renderInput(t.contactNumber, contactNumber, setContactNumber, false, false, "phone-pad")}

        <Spacer height={Spacing.xl} />

        <Pressable
          onPress={handlePreview}
          disabled={!fullName.trim()}
          style={[
            styles.previewButton,
            {
              backgroundColor: fullName.trim() ? theme.primary : theme.textDisabled,
            },
          ]}
        >
          <ThemedText type="h4" style={{ color: "#FFFFFF" }}>
            {t.previewCard}
          </ThemedText>
          <Feather name="arrow-right" size={20} color="#FFFFFF" />
        </Pressable>

        <Spacer height={Spacing["3xl"]} />
      </ScreenKeyboardAwareScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  input: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    paddingHorizontal: Spacing.lg,
    fontSize: 16,
  },
  multilineInput: {
    height: 100,
    paddingTop: Spacing.md,
    textAlignVertical: "top",
  },
  dateInput: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  previewButton: {
    flexDirection: "row",
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },
});
