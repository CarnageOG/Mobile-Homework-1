import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [text, setText] = useState("Hello World");
  const data = [
    {
      id: "one",
      title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    },
    {
      id: "two",
      title: "Mens Casual Premium Slim Fit T-Shirts ",
    },
    {
      id: "three",
      title: "Mens Cotton Jacket",
    },
  ];

  return (
    <View style={styles.container}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.inputcontainer}>
          <TextInput style={styles.input} onChangeText={setText} value={text} />
          <FlatList
            style={styles.list}
            data={data}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.itemText}>{item.title}</Text>
              </View>
            )}
          />
        </SafeAreaView>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFCF9",
  },
  inputcontainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    maxWidth: 300,
    width: "100%",
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
  },
  list: {
    margin: 12,
  },
  itemText: {
    fontSize: 16,
    padding: 10,
  },
  item: {
    backgroundColor: "#E0E0E0",
    margin: 12,
    borderRadius: 8,
  },
  scrollView: {
    margin: 12,
  },
  text: {
    fontSize: 16,
    padding: 10,
  },
});
