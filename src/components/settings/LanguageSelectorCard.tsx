import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface LanguageSelectorCardProps {
  language: string;
  toggleLanguage: () => void;
  isAr: boolean;
}

export default function LanguageSelectorCard({
  language,
  toggleLanguage,
  isAr,
}: LanguageSelectorCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={toggleLanguage}
      style={[
        styles.settingCard,
        { flexDirection: isAr ? "row-reverse" : "row" },
      ]}
    >
      <View
        style={[
          styles.iconWrapper,
          isAr ? { marginLeft: 14 } : { marginRight: 14 },
          { backgroundColor: "#E8F5E9" },
        ]}
      >
        <MaterialCommunityIcons name="translate" size={22} color="#3CD070" />
      </View>
      <View
        style={[
          styles.settingBodyRow,
          { flexDirection: isAr ? "row-reverse" : "row" },
        ]}
      >
        <View style={{ alignItems: isAr ? "flex-end" : "flex-start" }}>
          <Text style={styles.settingLabel}>
            {isAr ? "لغة التطبيق" : "App Language"}
          </Text>
          <Text style={styles.settingValueSub}>
            {language === "en" ? "English" : "العربية"}
          </Text>
        </View>
        <Feather name="refresh-cw" size={16} color="#8C8E9F" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  settingCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#5E5A8A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  iconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  settingBodyRow: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  settingLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8C8E9F",
    marginBottom: 2,
  },
  settingValueSub: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F1035",
  },
});
