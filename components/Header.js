import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>

      <Text style={styles.logo}>
        🍔 FoodieGo
      </Text>

      <Text style={styles.welcome}>
        Welcome to FoodieGo!
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  header: {
    backgroundColor: "#FF9800",
    paddingVertical: 20,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },

  welcome: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },

});