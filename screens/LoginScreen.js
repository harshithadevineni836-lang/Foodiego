import React, { useState } from "react";
import {View,Text,TextInput,Button,StyleSheet,Alert,} from "react-native";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "" || password === "") {
      alert( "Please enter all details.");
      return;
    }

    if (
      email === "harshithadevineni836@gmail.com" &&
      password === "chinni"
    ) {
      alert( "Login Successful!");
      navigation.navigate("Home");
    } else {
      alert( "Invalid Email or Password");
    }
  };

  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.logo}>🍔</Text>

        <Text style={styles.title}>
          FoodieGo Login
        </Text>

        <Text style={styles.subtitle}>
          Welcome Back!
        </Text>

        <Text style={styles.label}>Email Address</Text>

        <TextInput
          placeholder="Enter your email"
          style={styles.input}
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>

        <TextInput
          placeholder="Enter your password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <Button
          title="LOGIN"
          color="#FF9800"
          onPress={handleLogin}
        />

        <Text style={styles.text}>
          Don't have an account?
        </Text>

        <Button
          title="REGISTER NOW"
          color="#F57C00"
          onPress={() => navigation.navigate("Register")}
        />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#FFF8F0",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    elevation: 8,
  },

  logo: {
    fontSize: 55,
    textAlign: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FF6F00",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 18,
    textAlign: "center",
    color: "#F57C00",
    marginBottom: 25,
  },

  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#444",
  },

  input: {
    borderWidth: 1,
    borderColor: "#FFCC80",
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 18,
  },

  text: {
    textAlign: "center",
    marginTop: 20,
    marginBottom: 10,
    fontSize: 16,
  },

});