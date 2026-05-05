import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  FlatList,
  Alert,
  ScrollView,
} from "react-native";

const API_URL = "https://eyes-recent-criterion-relatively.trycloudflare.com";
// If you use laptop web version, change it to:
// const API_URL = "http://localhost:5000";

export default function HomeScreen() {
  const [screen, setScreen] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("adina@gmail.com");
  const [password, setPassword] = useState("12345");

  const [user, setUser] = useState<any>(null);
  const [vocabulary, setVocabulary] = useState<any[]>([]);
  const [quizzes, setQuizzes] = useState<any[]>([]);

  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showAnswerResult, setShowAnswerResult] = useState(false);
  const [score, setScore] = useState(0);

  const register = async () => {
    if (!name || !email || !password) {
      Alert.alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();
      Alert.alert(data.message || data.error || "Registered");
      setScreen("login");
    } catch (error) {
      Alert.alert("Backend is not running");
    }
  };

  const login = async () => {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.user) {
        setUser(data.user);
        setScreen("home");
      } else {
        Alert.alert(data.error || "Login error");
      }
    } catch (error) {
      Alert.alert("Backend is not running");
    }
  };

  const loadVocabulary = async () => {
    try {
      const response = await fetch(`${API_URL}/vocabulary`);
      const data = await response.json();
      setVocabulary(data);
      setScreen("vocabulary");
    } catch (error) {
      Alert.alert("Cannot load vocabulary");
    }
  };

  const loadQuizzes = async () => {
    try {
      const response = await fetch(`${API_URL}/quizzes`);
      const data = await response.json();

      setQuizzes(data);
      setCurrentQuizIndex(0);
      setSelectedAnswer(null);
      setShowAnswerResult(false);
      setScore(0);

      setScreen("quiz");
    } catch (error) {
      Alert.alert("Cannot load quizzes");
    }
  };

  const handleAnswerPress = (answer: string) => {
    if (showAnswerResult) return;

    setSelectedAnswer(answer);
    setShowAnswerResult(true);

    if (answer === quizzes[currentQuizIndex].correct_answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuizIndex < quizzes.length - 1) {
      setCurrentQuizIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowAnswerResult(false);
    } else {
      Alert.alert("Quiz completed", `Your score: ${score} / ${quizzes.length}`);
      setScreen("home");
    }
  };

  const saveProgress = async () => {
    if (!user) {
      Alert.alert("Please login first");
      setScreen("login");
      return;
    }

    try {
      await fetch(`${API_URL}/progress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          lesson_name: "Basic Kazakh Words",
          score: 100,
        }),
      });

      Alert.alert("Progress saved!");
    } catch (error) {
      Alert.alert("Cannot save progress");
    }
  };

  const AppButton = ({ title, subtitle, emoji, onPress }: any) => (
    <Pressable style={styles.menuCard} onPress={onPress}>
      <View style={styles.iconBox}>
        <Text style={styles.icon}>{emoji}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );

  const BackButton = () => (
    <Pressable style={styles.backButton} onPress={() => setScreen("home")}>
      <Text style={styles.backText}>← Back</Text>
    </Pressable>
  );

  if (screen === "login") {
    return (
      <View style={styles.authPage}>
        <View style={styles.authCard}>
          <Text style={styles.logo}>Soile</Text>
          <Text style={styles.authTitle}>Learn Kazakh easily</Text>
          <Text style={styles.authSubtitle}>
            Vocabulary, quizzes, pronunciation and daily goals
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            secureTextEntry
            onChangeText={setPassword}
          />

          <Pressable style={styles.primaryButton} onPress={login}>
            <Text style={styles.primaryButtonText}>Login</Text>
          </Pressable>

          <Pressable onPress={() => setScreen("register")}>
            <Text style={styles.switchText}>Create new account</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (screen === "register") {
    return (
      <View style={styles.authPage}>
        <View style={styles.authCard}>
          <Text style={styles.logo}>Soile</Text>
          <Text style={styles.authTitle}>Create account</Text>

          <TextInput
            style={styles.input}
            placeholder="Name"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            secureTextEntry
            onChangeText={setPassword}
          />

          <Pressable style={styles.primaryButton} onPress={register}>
            <Text style={styles.primaryButtonText}>Register</Text>
          </Pressable>

          <Pressable onPress={() => setScreen("login")}>
            <Text style={styles.switchText}>Back to login</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (screen === "home") {
    return (
      <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.smallText}>Welcome back</Text>
            <Text style={styles.headerTitle}>
              {user ? user.name : "Student"} 👋
            </Text>
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>Day 1</Text>
          </View>
        </View>

        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Learn Kazakh language</Text>
          <Text style={styles.heroText}>
            Complete lessons, practice words, answer quizzes and track your
            progress every day.
          </Text>

          <View style={styles.progressOuter}>
            <View style={styles.progressInner} />
          </View>

          <Text style={styles.progressText}>Daily goal: 3 / 5 words</Text>
        </View>

        <Text style={styles.sectionTitle}>Main functions</Text>

        <AppButton
          emoji="📚"
          title="Vocabulary Lessons"
          subtitle="Learn Kazakh words with translation"
          onPress={loadVocabulary}
        />

        <AppButton
          emoji="🧠"
          title="Interactive Quizzes"
          subtitle="Answer questions and get score"
          onPress={loadQuizzes}
        />

        <AppButton
          emoji="🎙️"
          title="Pronunciation Practice"
          subtitle="Practice speaking Kazakh words"
          onPress={() => setScreen("pronunciation")}
        />

        <AppButton
          emoji="📈"
          title="Progress Tracking"
          subtitle="View and save your learning progress"
          onPress={() => setScreen("progress")}
        />

        <AppButton
          emoji="🏆"
          title="Achievements"
          subtitle="Get rewards for learning"
          onPress={() => setScreen("achievements")}
        />

        <AppButton
          emoji="🔥"
          title="Daily Goals"
          subtitle="Complete your daily learning plan"
          onPress={() => setScreen("goals")}
        />
      </ScrollView>
    );
  }

  if (screen === "vocabulary") {
    return (
      <View style={styles.page}>
        <View style={styles.topBar}>
          <BackButton />
          <Text style={styles.screenTitle}>Vocabulary Lessons</Text>
        </View>

        <FlatList
          contentContainerStyle={styles.listContent}
          data={vocabulary}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.wordCard}>
              <Text style={styles.kazakhWord}>{item.kazakh_word}</Text>
              <Text style={styles.translation}>{item.english_translation}</Text>
              <Text style={styles.example}>{item.example_sentence}</Text>
            </View>
          )}
        />
      </View>
    );
  }

  if (screen === "quiz") {
    const currentQuiz = quizzes[currentQuizIndex];

    if (!currentQuiz) {
      return (
        <View style={styles.page}>
          <View style={styles.topBar}>
            <BackButton />
            <Text style={styles.screenTitle}>Interactive Quiz</Text>
          </View>

          <View style={styles.centerCard}>
            <Text style={styles.example}>No quiz data found.</Text>
          </View>
        </View>
      );
    }

    const options = [
      currentQuiz.option_a,
      currentQuiz.option_b,
      currentQuiz.option_c,
    ];

    return (
      <View style={styles.page}>
        <View style={styles.topBar}>
          <BackButton />
          <Text style={styles.screenTitle}>Interactive Quiz</Text>
        </View>

        <View style={styles.quizMainCard}>
          <Text style={styles.quizCounter}>
            Question {currentQuizIndex + 1} of {quizzes.length}
          </Text>

          <View style={styles.quizProgressOuter}>
            <View
              style={[
                styles.quizProgressInner,
                {
                  width: `${((currentQuizIndex + 1) / quizzes.length) * 100}%`,
                },
              ]}
            />
          </View>

          <Text style={styles.quizQuestion}>{currentQuiz.question}</Text>

          {options.map((option, index) => {
            const isCorrect = option === currentQuiz.correct_answer;
            const isSelected = option === selectedAnswer;

            return (
              <Pressable
                key={index}
                style={[
                  styles.optionButton,
                  showAnswerResult && isCorrect && styles.correctOption,
                  showAnswerResult && isSelected && !isCorrect && styles.wrongOption,
                ]}
                onPress={() => handleAnswerPress(option)}
              >
                <Text style={styles.optionLetter}>
                  {index === 0 ? "A" : index === 1 ? "B" : "C"}
                </Text>
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            );
          })}

          {showAnswerResult && (
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>
                {selectedAnswer === currentQuiz.correct_answer
                  ? "Correct! 🎉"
                  : `Wrong. Correct answer: ${currentQuiz.correct_answer}`}
              </Text>

              <Text style={styles.scoreText}>
                Score: {score} / {quizzes.length}
              </Text>

              <Pressable style={styles.primaryButton} onPress={handleNextQuestion}>
                <Text style={styles.primaryButtonText}>
                  {currentQuizIndex < quizzes.length - 1
                    ? "Next Question"
                    : "Finish Quiz"}
                </Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    );
  }

  if (screen === "pronunciation") {
    return (
      <View style={styles.page}>
        <View style={styles.topBar}>
          <BackButton />
          <Text style={styles.screenTitle}>Pronunciation Practice</Text>
        </View>

        <View style={styles.centerCard}>
          <Text style={styles.bigEmoji}>🎙️</Text>
          <Text style={styles.kazakhWord}>Сәлем</Text>
          <Text style={styles.example}>Meaning: Hello</Text>
          <Text style={styles.example}>
            User can listen to the word and practice pronunciation.
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={() => Alert.alert("Microphone feature")}
          >
            <Text style={styles.primaryButtonText}>Start Practice</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (screen === "progress") {
    return (
      <View style={styles.page}>
        <View style={styles.topBar}>
          <BackButton />
          <Text style={styles.screenTitle}>Progress Tracking</Text>
        </View>

        <View style={styles.centerCard}>
          <Text style={styles.bigEmoji}>📈</Text>
          <Text style={styles.heroTitleDark}>Your Progress</Text>

          <Text style={styles.example}>Vocabulary learned: 3 / 5 words</Text>
          <View style={styles.progressOuterLight}>
            <View style={styles.progressInnerLight} />
          </View>

          <Text style={styles.example}>Quiz score: {score} points</Text>
          <Text style={styles.example}>Daily goal: 60% completed</Text>

          <Pressable style={styles.primaryButton} onPress={saveProgress}>
            <Text style={styles.primaryButtonText}>Save Progress</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  if (screen === "achievements") {
    return (
      <View style={styles.page}>
        <View style={styles.topBar}>
          <BackButton />
          <Text style={styles.screenTitle}>Achievements</Text>
        </View>

        <View style={styles.achievementCard}>
          <Text style={styles.bigEmoji}>🏆</Text>
          <Text style={styles.menuTitle}>First Lesson Completed</Text>
          <Text style={styles.menuSubtitle}>
            User gets this reward after finishing the first lesson.
          </Text>
        </View>

        <View style={styles.achievementCard}>
          <Text style={styles.bigEmoji}>⭐</Text>
          <Text style={styles.menuTitle}>Vocabulary Beginner</Text>
          <Text style={styles.menuSubtitle}>
            User gets this reward after learning first Kazakh words.
          </Text>
        </View>

        <View style={styles.achievementCard}>
          <Text style={styles.bigEmoji}>🔥</Text>
          <Text style={styles.menuTitle}>Daily Goal Completed</Text>
          <Text style={styles.menuSubtitle}>
            User gets this reward after completing daily goal.
          </Text>
        </View>
      </View>
    );
  }

  if (screen === "goals") {
    return (
      <View style={styles.page}>
        <View style={styles.topBar}>
          <BackButton />
          <Text style={styles.screenTitle}>Daily Goals</Text>
        </View>

        <View style={styles.centerCard}>
          <Text style={styles.bigEmoji}>🔥</Text>
          <Text style={styles.heroTitleDark}>Today&apos;s Goal</Text>
          <Text style={styles.example}>Learn 5 new Kazakh words today.</Text>

          <View style={styles.progressOuterLight}>
            <View style={styles.progressInnerLight} />
          </View>

          <Pressable
            style={styles.primaryButton}
            onPress={() => Alert.alert("Goal completed!")}
          >
            <Text style={styles.primaryButtonText}>Mark as Completed</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F6F1E9",
  },

  pageContent: {
    padding: 24,
    paddingBottom: 50,
  },

  authPage: {
    flex: 1,
    backgroundColor: "#F6F1E9",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  authCard: {
    width: "100%",
    maxWidth: 430,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 28,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 5,
  },

  logo: {
    fontSize: 42,
    fontWeight: "900",
    color: "#214C3A",
    textAlign: "center",
    marginBottom: 8,
  },

  authTitle: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    color: "#263A32",
  },

  authSubtitle: {
    textAlign: "center",
    color: "#6C7A73",
    marginTop: 8,
    marginBottom: 24,
  },

  input: {
    backgroundColor: "#F7F7F7",
    borderWidth: 1,
    borderColor: "#E1E1E1",
    padding: 15,
    borderRadius: 16,
    marginBottom: 12,
    fontSize: 15,
  },

  primaryButton: {
    backgroundColor: "#214C3A",
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 12,
    width: "100%",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 16,
  },

  switchText: {
    color: "#214C3A",
    textAlign: "center",
    marginTop: 18,
    fontWeight: "700",
  },

  header: {
    marginTop: 35,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  smallText: {
    color: "#7B837F",
    fontSize: 14,
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: "900",
    color: "#213D34",
  },

  badge: {
    backgroundColor: "#DCEFE4",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
  },

  badgeText: {
    color: "#214C3A",
    fontWeight: "800",
  },

  heroCard: {
    backgroundColor: "#214C3A",
    borderRadius: 30,
    padding: 24,
    marginBottom: 24,
  },

  heroTitle: {
    fontSize: 25,
    fontWeight: "900",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  heroTitleDark: {
    fontSize: 25,
    fontWeight: "900",
    color: "#263A32",
    marginBottom: 8,
  },

  heroText: {
    color: "#E8F1EC",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 18,
  },

  progressOuter: {
    height: 12,
    backgroundColor: "#D8DDD9",
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 12,
  },

  progressInner: {
    width: "60%",
    height: "100%",
    backgroundColor: "#F0B84B",
    borderRadius: 999,
  },

  progressText: {
    color: "#FFFFFF",
    marginTop: 10,
    fontWeight: "700",
  },

  progressOuterLight: {
    height: 12,
    backgroundColor: "#D8DDD9",
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 12,
    marginBottom: 16,
    width: "100%",
  },

  progressInnerLight: {
    width: "60%",
    height: "100%",
    backgroundColor: "#F0B84B",
    borderRadius: 999,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#263A32",
    marginBottom: 12,
  },

  menuCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 2,
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#F2E7D5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  icon: {
    fontSize: 25,
  },

  menuTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#263A32",
  },

  menuSubtitle: {
    fontSize: 13,
    color: "#6C7A73",
    marginTop: 4,
  },

  arrow: {
    fontSize: 34,
    color: "#214C3A",
    fontWeight: "300",
  },

  topBar: {
    paddingTop: 40,
    paddingHorizontal: 22,
    paddingBottom: 14,
    backgroundColor: "#F6F1E9",
  },

  backButton: {
    marginBottom: 10,
  },

  backText: {
    color: "#214C3A",
    fontSize: 16,
    fontWeight: "800",
  },

  screenTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#263A32",
  },

  listContent: {
    padding: 22,
  },

  wordCard: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 24,
    marginBottom: 14,
    borderLeftWidth: 6,
    borderLeftColor: "#214C3A",
  },

  kazakhWord: {
    fontSize: 30,
    fontWeight: "900",
    color: "#214C3A",
  },

  translation: {
    fontSize: 18,
    color: "#263A32",
    marginTop: 6,
    fontWeight: "700",
  },

  example: {
    fontSize: 15,
    color: "#6C7A73",
    marginTop: 8,
    lineHeight: 22,
    textAlign: "center",
  },

  centerCard: {
    margin: 22,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 28,
    alignItems: "center",
  },

  bigEmoji: {
    fontSize: 52,
    marginBottom: 14,
  },

  achievementCard: {
    marginHorizontal: 22,
    marginBottom: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 22,
  },

  quizMainCard: {
    margin: 22,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },

  quizCounter: {
    color: "#6C7A73",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
  },

  quizProgressOuter: {
    height: 10,
    backgroundColor: "#E6E6E6",
    borderRadius: 999,
    overflow: "hidden",
    marginBottom: 24,
  },

  quizProgressInner: {
    height: "100%",
    backgroundColor: "#F0B84B",
    borderRadius: 999,
  },

  quizQuestion: {
    fontSize: 23,
    fontWeight: "900",
    color: "#263A32",
    marginBottom: 18,
    lineHeight: 30,
  },

  optionButton: {
    width: "100%",
    backgroundColor: "#F6F1E9",
    padding: 16,
    borderRadius: 18,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },

  optionLetter: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    textAlign: "center",
    lineHeight: 34,
    fontWeight: "900",
    color: "#214C3A",
    marginRight: 12,
  },

  optionText: {
    fontSize: 16,
    color: "#263A32",
    fontWeight: "700",
  },

  correctOption: {
    backgroundColor: "#CFEAD6",
    borderColor: "#2E7D32",
  },

  wrongOption: {
    backgroundColor: "#F8D7DA",
    borderColor: "#C62828",
  },

  resultBox: {
    marginTop: 20,
    alignItems: "center",
  },

  resultText: {
    fontSize: 17,
    fontWeight: "900",
    color: "#214C3A",
    textAlign: "center",
  },

  scoreText: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "700",
    color: "#6C7A73",
    textAlign: "center",
  },
});