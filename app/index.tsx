import { router, Stack } from "expo-router";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Index() {
  return (
       <>
      <Stack.Screen options={{ headerShown: false }} />
    <ImageBackground
    
      source={{
        uri: "https://images.unsplash.com/photo-1498579809087-ef1e558fd1da",
      }}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Top content */}
      <View style={styles.topContent}>
        <Text style={styles.title}>RecipeSnap 🍽️</Text>
        <Text style={styles.subtitle}>
          Cook smart with what you have
        </Text>
      </View>

      {/* Bottom buttons */}
      <View style={styles.bottomContent}>
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.primaryText}>Get Started</Text>
        </Pressable>

        <Pressable onPress={() => router.push("/register")}>
          <Text style={styles.secondaryText}>Create an account</Text>
        </Pressable>
      </View>
    </ImageBackground>
    </>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "space-between",
    padding: 10,
  },

  topContent: {
    marginTop: 250,
    alignItems:"center"
  },

  title: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#000", // image has white space
  },

  subtitle: {
    fontSize: 16,
    color: "#333",
    marginTop: 8,
  },

  bottomContent: {
    marginBottom: 250,
  },

  primaryButton: {
    backgroundColor: "#ff7043",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },

  primaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  secondaryText: {
    textAlign: "center",
    color: "#ff7043",
    fontSize: 14,
  },
});
