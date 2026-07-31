import React from "react";
import { View, Text, StyleSheet, Button, Image } from "react-native";

export default function FoodCard({
  image,
  name,
  description,
  price,
}) {
  return (
    <View style={styles.card}>

      <Image
        source={image}
        style={styles.image}
        resizeMode="cover"
      />

      <Text style={styles.name}>{name}</Text>

      <Text style={styles.description}>{description}</Text>

      <Text style={styles.price}>{price}</Text>

      <Button
        title="Add to Cart"
        color="#FF9800"
      />

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: "center",
    elevation: 5,
  },

  image: {
    width: 140,
    height: 140,
    borderRadius: 10,
    marginBottom: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
  },

  description: {
    fontSize: 16,
    color: "#666",
    marginVertical: 8,
    textAlign: "center",
  },

  price: {
    fontSize: 18,
    color: "#FF9800",
    fontWeight: "bold",
    marginBottom: 10,
  },
});