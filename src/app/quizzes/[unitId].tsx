import QuizResultView from "@/components/quiz/QuizResultView"; // استيراد كامبوننت واجهة النتائج المحدث
import { quizzesData } from "@/data/quizzes1";
import { theme } from "@/theme";
import { getUser } from "@/utils/user-storage";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
// استيراد الهوك والمكتبة الجديدة من expo-audio
import { useAudioPlayer } from "expo-audio";

export default function QuizzesScreen() {
  const { unitId } = useLocalSearchParams<{ unitId: string }>();
  const [currentLang, setCurrentLang] = useState<"ar" | "en">("en");

  useFocusEffect(
    useCallback(() => {
      async function fetchUserLang() {
        try {
          const userData = await getUser();
          setCurrentLang(userData?.language === "ar" ? "ar" : "en");
        } catch (error) {
          console.log("Error fetching user language in quiz:", error);
        }
      }
      fetchUserLang();
    }, []),
  );

  const filteredQuizzes = unitId
    ? quizzesData.filter((quiz) => quiz.unitId === unitId)
    : [];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [totalXpEarned, setTotalXpEarned] = useState<number>(0);
  const [isQuizFinished, setIsQuizFinished] = useState<boolean>(false);

  const currentQuiz = filteredQuizzes[currentIndex];
  const [timeLeft, setTimeLeft] = useState<number>(
    currentQuiz ? currentQuiz.time : 0,
  );

  // إعداد مشغلات الصوت باستخدام مكتبة expo-audio الجديدة
  const correctPlayer = useAudioPlayer(require("@/assets/sounds/correct.mp3"));
  const wrongPlayer = useAudioPlayer(require("@/assets/sounds/wrong.mp3"));

  // دالة تشغيل صوت الإجابة الصحيحة
  const playCorrectSound = () => {
    if (correctPlayer) {
      correctPlayer.seekTo(0); // إعادة الصوت للبداية لو ضغط بسرعة
      correctPlayer.play();
    }
  };

  // دالة تشغيل صوت الإجابة الخاطئة أو انتهاء الوقت
  const playWrongSound = () => {
    if (wrongPlayer) {
      wrongPlayer.seekTo(0);
      wrongPlayer.play();
    }
  };

  useEffect(() => {
    if (currentQuiz && !isQuizFinished) {
      setTimeLeft(currentQuiz.time);
    }
  }, [currentIndex, isQuizFinished]);

  useEffect(() => {
    if (timeLeft <= 0 || isQuizFinished || selectedOptionId) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, isQuizFinished, selectedOptionId]);

  const handleTimeout = () => {
    playWrongSound();
    setSelectedOptionId("TIMEOUT_EXPIRED");
    setIsCorrect(false);

    setTimeout(() => {
      handleNextQuestion();
    }, 1000);
  };

  const handleOptionPress = (optionId: string) => {
    if (selectedOptionId) return;

    setSelectedOptionId(optionId);
    const correct = optionId === currentQuiz.correctOptionId;
    setIsCorrect(correct);

    if (correct) {
      playCorrectSound();
      setScore((prev) => prev + 1);
      setTotalXpEarned((prev) => prev + (currentQuiz.points || 0));
    } else {
      playWrongSound();
    }

    setTimeout(() => {
      handleNextQuestion();
    }, 1000);
  };

  const handleNextQuestion = () => {
    setSelectedOptionId(null);
    setIsCorrect(null);

    if (currentIndex < filteredQuizzes.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsCorrect(null);
    setScore(0);
    setTotalXpEarned(0);
    setIsQuizFinished(false);
  };

  if (filteredQuizzes.length === 0) {
    return (
      <View
        style={[styles.screenContainer, { backgroundColor: theme.bgColor }]}
      >
        <View
          style={[
            styles.headerContainer,
            { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
          ]}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Feather
              name={currentLang === "ar" ? "arrow-right" : "arrow-left"}
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {currentLang === "en" ? "Quiz" : "الاختبار"}
          </Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.whiteSheet}>
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons
              name="comment-question-outline"
              size={48}
              color="#8C8E9F"
            />
            <Text style={styles.emptyText}>
              {currentLang === "en"
                ? "No quizzes found for this unit."
                : "لم يتم العثور على اختبارات لهذه الوحدة."}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  const currentData = currentQuiz[currentLang];

  return (
    <View style={[styles.screenContainer, { backgroundColor: theme.bgColor }]}>
      <View
        style={[
          styles.headerContainer,
          { flexDirection: currentLang === "ar" ? "row-reverse" : "row" },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Feather
            name={currentLang === "ar" ? "arrow-right" : "arrow-left"}
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {isQuizFinished
            ? currentLang === "en"
              ? "Results"
              : "النتائج"
            : currentLang === "en"
              ? "Quiz Progress"
              : "تقدم الاختبار"}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.whiteSheet}>
        {!isQuizFinished ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContainer}
          >
            <View style={styles.topProgressWrapper}>
              <View style={styles.progressBarTrack}>
                <View
                  style={[
                    styles.progressBarFill,
                    {
                      width: `${((currentIndex + 1) / filteredQuizzes.length) * 100}%`,
                    },
                  ]}
                />
              </View>
              <Text
                style={[
                  styles.progressText,
                  { textAlign: currentLang === "ar" ? "right" : "left" },
                ]}
              >
                {currentLang === "en"
                  ? `Question ${currentIndex + 1} of ${filteredQuizzes.length}`
                  : `السؤال ${currentIndex + 1} من ${filteredQuizzes.length}`}
              </Text>
            </View>

            <View style={styles.quizBlockCard}>
              <View
                style={[
                  styles.quizHeaderRow,
                  {
                    flexDirection: currentLang === "ar" ? "row-reverse" : "row",
                  },
                ]}
              >
                <View
                  style={[
                    styles.badgeContainer,
                    {
                      alignItems:
                        currentLang === "ar" ? "flex-end" : "flex-start",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.badgeText,
                      { textAlign: currentLang === "ar" ? "right" : "left" },
                    ]}
                    numberOfLines={1}
                  >
                    {currentData?.title}
                  </Text>
                </View>

                <View
                  style={[
                    styles.timeWrapper,
                    timeLeft <= 5 && styles.timeLowBadge,
                    {
                      flexDirection:
                        currentLang === "ar" ? "row-reverse" : "row",
                    },
                  ]}
                >
                  <MaterialCommunityIcons
                    name="timer-outline"
                    size={16}
                    color={timeLeft <= 5 ? "#FF5376" : "#635BFF"}
                    style={
                      currentLang === "en"
                        ? { marginRight: 4 }
                        : { marginLeft: 4 }
                    }
                  />
                  <Text
                    style={[
                      styles.timeText,
                      timeLeft <= 5 && { color: "#FF5376" },
                    ]}
                  >
                    {timeLeft}
                    {currentLang === "en" ? "s" : "ث"}
                  </Text>
                </View>
              </View>

              <Text
                style={[
                  styles.questionText,
                  { textAlign: currentLang === "ar" ? "right" : "left" },
                ]}
              >
                {currentData?.question}
              </Text>

              <View style={styles.optionsWrapper}>
                {currentData?.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  const isCorrectOption =
                    option.id === currentQuiz.correctOptionId;

                  let buttonStyle = {};
                  if (isSelected) {
                    buttonStyle = isCorrect
                      ? styles.correctOptionStyle
                      : styles.wrongOptionStyle;
                  } else if (selectedOptionId && isCorrectOption) {
                    buttonStyle = styles.correctOptionStyle;
                  }

                  return (
                    <TouchableOpacity
                      key={option.id}
                      activeOpacity={0.8}
                      disabled={selectedOptionId !== null}
                      style={[
                        styles.optionButton,
                        buttonStyle,
                        {
                          flexDirection:
                            currentLang === "ar" ? "row-reverse" : "row",
                        },
                      ]}
                      onPress={() => handleOptionPress(option.id)}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          isSelected && { fontWeight: "900" },
                          {
                            textAlign: currentLang === "ar" ? "right" : "left",
                          },
                        ]}
                      >
                        {option.text}
                      </Text>

                      <View
                        style={[
                          styles.optionRadioCircle,
                          isSelected && {
                            borderColor: isCorrect ? "#3CD070" : "#FF5376",
                          },
                          selectedOptionId &&
                            isCorrectOption && { borderColor: "#3CD070" },
                          currentLang === "en"
                            ? { marginLeft: 12 }
                            : { marginRight: 12 },
                        ]}
                      >
                        {(isSelected ||
                          (selectedOptionId && isCorrectOption)) && (
                          <View
                            style={[
                              styles.radioInnerDot,
                              {
                                backgroundColor: isCorrectOption
                                  ? "#3CD070"
                                  : "#FF5376",
                              },
                            ]}
                          />
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </ScrollView>
        ) : (
          <QuizResultView
            score={score}
            totalQuestions={filteredQuizzes.length}
            totalXpEarned={totalXpEarned}
            currentLang={currentLang}
            onReset={resetQuiz}
            onBack={() => router.back()}
            onNextUnit={() => {
              router.back();
            }}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    paddingTop: 20,
  },
  headerContainer: {
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 20,
    height: 60,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    flex: 1,
    textAlign: "center",
  },
  whiteSheet: {
    flex: 1,
    backgroundColor: "#EFF1F7",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: "hidden",
    paddingTop: 16,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  topProgressWrapper: {
    width: "100%",
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  progressBarTrack: {
    width: "100%",
    height: 8,
    backgroundColor: "#E4E7F4",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 6,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#635BFF",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#8C8E9F",
  },
  quizBlockCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 20,
    borderWidth: 1,
    borderColor: "#EAE9F5",
  },
  quizHeaderRow: {
    alignItems: "center",
    marginBottom: 16,
  },
  badgeContainer: {
    backgroundColor: "#F0F3FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    flex: 1,
  },
  badgeText: {
    fontSize: 12,
    color: "#635BFF",
    fontWeight: "800",
  },
  timeWrapper: {
    alignItems: "center",
    backgroundColor: "#F0F3FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  timeLowBadge: {
    backgroundColor: "#FFEBEE",
  },
  timeText: {
    fontSize: 13,
    color: "#635BFF",
    fontWeight: "800",
  },
  questionText: {
    fontSize: 19,
    fontWeight: "900",
    color: "#0F1035",
    lineHeight: 26,
    marginBottom: 24,
  },
  optionsWrapper: {
    width: "100%",
  },
  optionButton: {
    width: "100%",
    backgroundColor: "#F8F9FD",
    borderWidth: 1,
    borderColor: "#EFF1F7",
    borderRadius: 20,
    padding: 18,
    alignItems: "center",
    marginBottom: 12,
  },
  correctOptionStyle: {
    borderColor: "#3CD070",
    borderWidth: 2.5,
    backgroundColor: "#E8F5E9",
  },
  wrongOptionStyle: {
    borderColor: "#FF5376",
    borderWidth: 2.5,
    backgroundColor: "#FFEBEE",
  },
  optionText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F1035",
    flex: 1,
  },
  optionRadioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#C3D4FF",
    justifyContent: "center",
    alignItems: "center",
  },
  radioInnerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
  },
  emptyText: {
    fontSize: 14,
    color: "#8C8E9F",
    fontWeight: "600",
    marginTop: 12,
    textAlign: "center",
  },
});
