import CustomBottomTabBar from "@/components/home/CustomBottomTabBar";
import FeaturedChallengeCard from "@/components/home/FeaturedChallengeCard";
import Header from "@/components/home/Header";
import LiveQuizzesSection from "@/components/home/LiveQuizzesSection";
import RecentQuizCard from "@/components/home/RecentQuizCard";
import { theme } from "@/theme";

import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.bgColor,
      }}
    >
      <ScrollView
        style={{
          flex: 1,
          paddingHorizontal: 16,
        }}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Header />

        <RecentQuizCard />

        <FeaturedChallengeCard />

        <LiveQuizzesSection />
      </ScrollView>

      <CustomBottomTabBar />
    </SafeAreaView>
  );
}
