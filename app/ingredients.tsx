import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Ingredients() {
  const [ingredients, setIngredients] = useState("");

  const handleSearch = () => {
    if (!ingredients.trim()) return;
    router.push({
      pathname: "/recipes",
      params: { ingredients },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Ingredients</Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. tomato, onion, egg"
        value={ingredients}
        onChangeText={setIngredients}
      />

      <Pressable style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Find Recipes</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#ff7043",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
