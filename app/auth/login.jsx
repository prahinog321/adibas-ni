import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, ImageBackground } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { router } from "expo-router";
import React from 'react';
import bgImage from '../../assets/images/background-image1.png'; 

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
     <ImageBackground
      source={bgImage}
      style={styles.background}
      resizeMode="cover"
    >
  <View style={styles.overlay}>
      <Text style={styles.title}>Adibas Note</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#0c0607ff"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#0b080eff"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <Pressable
        style={styles.linkButton}
        onPress={() => router.push("/auth/signup")}
      >
        <Text style={styles.linkText}>Don’t have an account? Sign up</Text>
      </Pressable>
    </View>
    </ImageBackground>
  );
}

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
    backgroundColor: 'rgba(19, 11, 11, 0.7)',
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "bold",
    color: "#f5f1f1ff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#470505ff",
    padding: 12,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "white",
    color: "#0c070eff",
    width: '80%',
    textAlign: 'center',
    alignSelf: 'center',
  },
  button: {
    backgroundColor: "#18060dff", 
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    width: '80%',
    alignSelf: 'center',
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: 'center',
  },
  linkButton: {
    marginTop: 15,
    alignItems: "center",
    width: '80%',
    alignSelf: 'center',
  },
  linkText: {
    color: "#f8f8f8ff",
    fontSize: 14,
    textAlign: 'center',
  },
  error: {
    color: "red",
    marginBottom: 10,
    textAlign: "center",
  },
});
