import { User } from "@/types/user";
import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "user";

export const saveUser = async (user: User) => {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUser = async (): Promise<User | null> => {
  const data = await AsyncStorage.getItem(USER_KEY);

  if (!data) return null;

  return JSON.parse(data) as User;
};

export const deleteUser = async () => {
  await AsyncStorage.removeItem(USER_KEY);
};
