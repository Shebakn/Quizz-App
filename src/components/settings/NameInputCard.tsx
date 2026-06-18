import { Feather } from "@expo/vector-icons";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface NameInputCardProps {
  name: string;
  setName: (text: string) => void;
  isAr: boolean;
}

export default function NameInputCard({
  name,
  setName,
  isAr,
}: NameInputCardProps) {
  return (
    <View
      style={[
        styles.settingCard,
        { flexDirection: isAr ? "row-reverse" : "row" },
      ]}
    >
      <View
        style={[
          styles.iconWrapper,
          isAr ? { marginLeft: 14 } : { marginRight: 14 },
          { backgroundColor: "#E6F0FF" },
        ]}
      >
        <Feather name="user" size={22} color="#3B91F4" />
      </View>
      <View style={styles.settingBody}>
        <Text
          style={[styles.settingLabel, { textAlign: isAr ? "right" : "left" }]}
        >
          {isAr ? "الاسم الكامل" : "Full Name"}
        </Text>
        <TextInput
          style={[styles.nameInput, { textAlign: isAr ? "right" : "left" }]}
          value={name}
          onChangeText={setName}
          placeholder={isAr ? "أدخل اسمك" : "Enter your name"}
          placeholderTextColor="#A5A5A5"
          autoCorrect={false}
        />
      </View>
    </View>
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
  settingBody: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8C8E9F",
    marginBottom: 2,
  },
  nameInput: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F1035",
    padding: 0,
    height: 24,
  },
});
