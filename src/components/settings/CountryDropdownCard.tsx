import { Country, countries } from "@/data/countries";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface CountryDropdownCardProps {
  selectedCountry: Country | null;
  setSelectedCountry: (country: Country) => void;
  isDropdownOpen: boolean;
  setIsDropdownOpen: (open: boolean) => void;
  isAr: boolean;
}

export default function CountryDropdownCard({
  selectedCountry,
  setSelectedCountry,
  isDropdownOpen,
  setIsDropdownOpen,
  isAr,
}: CountryDropdownCardProps) {
  return (
    <View style={[styles.dropdownContainer, { zIndex: 999 }]}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setIsDropdownOpen(!isDropdownOpen)}
        style={[
          styles.settingCardCustom,
          { flexDirection: isAr ? "row-reverse" : "row" },
        ]}
      >
        {selectedCountry ? (
          <View
            style={[
              styles.flagIconWrapper,
              isAr ? { marginLeft: 14 } : { marginRight: 14 },
            ]}
          >
            <Image
              source={selectedCountry.flagSource}
              style={styles.flagIcon}
              contentFit="contain"
            />
          </View>
        ) : (
          <View
            style={[
              styles.iconWrapper,
              isAr ? { marginLeft: 14 } : { marginRight: 14 },
              { backgroundColor: "#FFF3E0" },
            ]}
          >
            <Feather name="globe" size={22} color="#FF9900" />
          </View>
        )}
        <View
          style={[
            styles.settingBodyRow,
            { flexDirection: isAr ? "row-reverse" : "row" },
          ]}
        >
          <View style={{ alignItems: isAr ? "flex-end" : "flex-start" }}>
            <Text style={styles.settingLabel}>
              {isAr ? "الدولة" : "Country"}
            </Text>
            <Text style={styles.settingValueSub}>
              {selectedCountry
                ? isAr
                  ? selectedCountry.nameAr
                  : selectedCountry.nameEn
                : isAr
                  ? "اختر الدولة"
                  : "Select Country"}
            </Text>
          </View>
          <Feather
            name={isDropdownOpen ? "chevron-up" : "chevron-down"}
            size={20}
            color="#8C8E9F"
          />
        </View>
      </TouchableOpacity>

      {isDropdownOpen && (
        <View style={styles.dropdownMenu}>
          <ScrollView nestedScrollEnabled={true} style={{ maxHeight: 160 }}>
            {countries.map((countryItem) => (
              <TouchableOpacity
                key={countryItem.id}
                style={[
                  styles.dropdownItem,
                  { flexDirection: isAr ? "row-reverse" : "row" },
                ]}
                onPress={() => {
                  setSelectedCountry(countryItem);
                  setIsDropdownOpen(false);
                }}
              >
                <Image
                  source={countryItem.flagSource}
                  style={[
                    styles.dropdownItemFlag,
                    isAr ? { marginLeft: 14 } : { marginRight: 14 },
                  ]}
                  contentFit="contain"
                />
                <Text style={styles.dropdownItemText}>
                  {isAr ? countryItem.nameAr : countryItem.nameEn}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dropdownContainer: {
    position: "relative",
    marginBottom: 16,
  },
  settingCardCustom: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
  },
  iconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  flagIconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    backgroundColor: "#F0F0F2",
  },
  flagIcon: {
    width: 28,
    height: 20,
    borderRadius: 3,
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
  dropdownMenu: {
    position: "absolute",
    top: 84,
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#E2E5ED",
    shadowColor: "#5E5A8A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    zIndex: 1000,
  },
  dropdownItem: {
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  dropdownItemFlag: {
    width: 24,
    height: 16,
    borderRadius: 2,
  },
  dropdownItemText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F1035",
  },
});
