import React, { useState } from "react";
import {View,Text,TextInput,StyleSheet,Button,Alert,} from "react-native";

export default function RegistrationScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid =
    fullName.trim() !== "" &&
    email.includes("@") &&
    phone.length === 10 &&
    /^[0-9]+$/.test(phone) &&
    password.length >= 6;

  const handleRegister = () => {
    if (fullName.trim() === "") {
      alert("Please enter your Full Name.");
      return;
    }

    if (!email.includes("@")) {
      alert( "Please enter a valid Email.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      alert( "Phone Number must contain exactly 10 digits.");
      return;
    }

    if (password.length < 6) {
      alert( "Password must be at least 6 characters.");
      return;
    }

    alert(
      "Registration Successful!",
      [
        {
          text: "OK",
          onPress: () => navigation.navigate("Login"),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.logo}>🍔</Text>

        <Text style={styles.title}>FoodieGo</Text>

        <Text style={styles.subtitle}>Create Your Account</Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Full Name"
          value={fullName}
          onChangeText={setFullName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Phone Number"
          keyboardType="number-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Button
          title="REGISTER"
          color="#F57C00"
          onPress={handleRegister}
          
        />

        <View style={{ height: 15 }} />

        <Text style={styles.bottomText}>
          Already have an account?
        </Text>

        <Button
          title="LOGIN"
          color="#F57C00"
          onPress={() => navigation.navigate("Login")}
        />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#FFF8F0",
    padding: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    elevation: 8,
  },

  logo: {
    fontSize: 50,
    textAlign: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#FF7F50",
  },

  subtitle: {
    fontSize: 18,
    textAlign: "center",
    color: "#2563EB",
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#444",
  },

  input: {
    borderWidth: 1,
    borderColor: "#FFCC80",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 15,
  },

  bottomText: {
    textAlign: "center",
    marginBottom: 10,
    marginTop: 10,
    fontSize: 16,
  },

});