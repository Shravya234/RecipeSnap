import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import api from "../services/api";

export default function Recipes() {
  const { ingredients } = useLocalSearchParams();
  const [meals, setMeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
  try {
    const firstIngredient = ingredients?.toString().split(",")[0].trim();
    const response = await api.get(`/filter.php?i=${firstIngredient}`);
    setMeals(response.data.meals || []);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};


  const renderItem = ({ item }: any) => (
    <Pressable
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/recipe-detail/[id]",
          params: { id: item.idMeal },
        })
      }
    >
      <Image source={{ uri: item.strMealThumb }} style={styles.image} />
      <Text style={styles.name}>{item.strMeal}</Text>
    </Pressable>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading recipes...</Text>
      </View>
    );
  }

  if (meals.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No recipes found 😢</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={meals}
        keyExtractor={(item) => item.idMeal}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  card: {
    marginBottom: 15,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 3,
  },
  image: {
    height: 180,
    width: "100%",
  },
  name: {
    padding: 10,
    fontSize: 16,
    fontWeight: "600",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
