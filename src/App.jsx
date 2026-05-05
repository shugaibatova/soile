import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
} from "react-native";

const API_URL = "http://localhost:5000";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState(null);
  const [vocabulary, setVocabulary] = useState([]);
  const [quizzes, setQuizzes] = useState([]);

  const register = async () => {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();
    alert(data.message || data.error);
    setScreen("login");
  };

  const login = async () => {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (data.user) {
      setUser(data.user);
      setScreen("home");
    } else {
      alert(data.error);
    }
  };

  const loadVocabulary = async () => {
    const response = await fetch(`${API_URL}/vocabulary`);
    const data = await response.json();
    setVocabulary(data);
    setScreen("vocabulary");
  };

  const loadQuizzes = async () => {
    const response = await fetch(`${API_URL}/quizzes`);
    const data = await response.json();
    setQuizzes(data);
    setScreen("quiz");
  };

  const saveProgress = async () => {
    await fetch(`${API_URL}/progress`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: user.id,
        lesson_name: "Basic Kazakh Words",
        score: 100,
      }),
    });

    alert("Progress saved!");
  };

  if (screen === "login") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Soile Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          onChangeText={setPassword}
        />

        <Button title="Login" onPress={login} />

        <Text style={styles.link} onPress={() => setScreen("register")}>
          Create account
        </Text>
      </View>
    );
  }

  if (screen === "register") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Soile Register</Text>

        <TextInput
          style={styles.input}
          placeholder="Name"
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          onChangeText={setPassword}
        />

        <Button title="Register" onPress={register} />

        <Text style={styles.link} onPress={() => setScreen("login")}>
          Back to login
        </Text>
      </View>
    );
  }

  if (screen === "home") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Welcome to Soile</Text>
        <Text style={styles.text}>Learn Kazakh language every day.</Text>

        <Button title="Vocabulary Lessons" onPress={loadVocabulary} />
        <Button title="Interactive Quizzes" onPress={loadQuizzes} />
        <Button title="Pronunciation Practice" onPress={() => setScreen("pronunciation")} />
        <Button title="Progress Tracking" onPress={saveProgress} />
        <Button title="Achievements" onPress={() => setScreen("achievements")} />
        <Button title="Daily Goals" onPress={() => setScreen("goals")} />
      </View>
    );
  }

  if (screen === "vocabulary") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Vocabulary Lessons</Text>

        <FlatList
          data={vocabulary}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.word}>{item.kazakh_word}</Text>
              <Text>{item.english_translation}</Text>
              <Text>{item.example_sentence}</Text>
            </View>
          )}
        />

        <Button title="Back" onPress={() => setScreen("home")} />
      </View>
    );
  }

  if (screen === "quiz") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Interactive Quiz</Text>

        <FlatList
          data={quizzes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.word}>{item.question}</Text>
              <Text>A: {item.option_a}</Text>
              <Text>B: {item.option_b}</Text>
              <Text>C: {item.option_c}</Text>
              <Text>Correct answer: {item.correct_answer}</Text>
            </View>
          )}
        />

        <Button title="Back" onPress={() => setScreen("home")} />
      </View>
    );
  }

  if (screen === "pronunciation") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Pronunciation Practice</Text>
        <Text style={styles.text}>
          Here users can practice Kazakh pronunciation.
        </Text>
        <Text style={styles.text}>Example word: Сәлем</Text>
        <Button title="Start Practice" onPress={() => alert("Microphone practice feature")} />
        <Button title="Back" onPress={() => setScreen("home")} />
      </View>
    );
  }

  if (screen === "achievements") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Achievements</Text>
        <Text style={styles.text}>First Lesson Completed</Text>
        <Text style={styles.text}>Vocabulary Beginner</Text>
        <Text style={styles.text}>Daily Goal Completed</Text>
        <Button title="Back" onPress={() => setScreen("home")} />
      </View>
    );
  }

  if (screen === "goals") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Daily Goals</Text>
        <Text style={styles.text}>Today goal: Learn 5 new Kazakh words.</Text>
        <Button title="Mark as Completed" onPress={() => alert("Goal completed!")} />
        <Button title="Back" onPress={() => setScreen("home")} />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: "center",
    backgroundColor: "#F7F4ED",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2E4A3F",
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#B7B7B7",
    backgroundColor: "white",
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
  },
  link: {
    marginTop: 15,
    color: "#2E4A3F",
    textAlign: "center",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  word: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E4A3F",
  },
});