import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">This is a modal</ThemedText>
      <Link href="/" dismissTo style={styles.link}>
        <ThemedText type="link">Go to home screen</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  optionButton: {
  width: "100%",
  backgroundColor: "#F6F1E9",
  padding: 16,
  borderRadius: 16,
  marginTop: 10,
},

optionText: {
  fontSize: 16,
  color: "#263A32",
  fontWeight: "600",
  textAlign: "center",
},

correctOption: {
  backgroundColor: "#CFEAD6",
  borderWidth: 2,
  borderColor: "#2E7D32",
},

wrongOption: {
  backgroundColor: "#F8D7DA",
  borderWidth: 2,
  borderColor: "#C62828",
},

scoreText: {
  marginTop: 18,
  fontSize: 16,
  fontWeight: "700",
  color: "#214C3A",
  textAlign: "center",
},
});
