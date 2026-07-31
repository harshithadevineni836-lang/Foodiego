import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Header() {
  return (
    <View style={styles.header}>

      <Text style={styles.logo}>🍔 FoodieGo</Text>

     

    </View>
  );
}

const styles = StyleSheet.create({

  header: {
    backgroundColor: "#FF9800",
    padding: 18,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  icons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

});