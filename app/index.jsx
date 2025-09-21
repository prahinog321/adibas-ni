import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Pressable, ImageBackground } from "react-native";
import bgImage from '../assets/images/background-image1.png';
import { router } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace("/auth/login");
      } else {
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <ImageBackground
        source={bgImage}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color="#F4A9C7" />
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground
      source={bgImage}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Adibas Note</Text>
        <Text style={styles.subtitle}>Organize your note</Text>
        <Pressable style={styles.button} onPress={() => router.push("/goals")}> 
          <Text style={styles.buttonText}>View Your Note</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => router.push("/goals/create")}> 
          <Text style={styles.buttonText}>Add a New Note</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
 background: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'absolute', 
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(22, 11, 11, 0.7)',
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    marginBottom: 10,
    fontSize: 32,
    fontWeight: "bold",
    color: "#f5f1f7ff",
  },
  subtitle: {
    fontSize: 16,
    color: "#a72f2fff",
    marginBottom: 40,
  },
  button: {
    marginVertical: 12,
    paddingVertical: 14,
    paddingHorizontal: 30,
    backgroundColor: "#09030eff",
    borderRadius: 20,
    shadowColor: "#563066",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default Home;
