import { getUser } from "@/utils/user-storage";
import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const user = await getUser();

    if (user) {
      router.replace("/home");
    } else {
      router.replace("/welcome");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ActivityIndicator />
    </View>
  );
}
