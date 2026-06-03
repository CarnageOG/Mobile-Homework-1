import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TabTwoScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContent}>
        <Text style={styles.text}>Lorem ipsum dolor sit amet...</Text>
        <Text style={styles.text}>Lorem ipsum dolor sit amet...</Text>
        <Text style={styles.text}>Lorem ipsum dolor sit amet...</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFCF9",
  },
  scrollContent: {
    margin: 12,
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
    padding: 10,
  },
});
