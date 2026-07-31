import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

export default function FoodListScreen() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
      .then((response) => response.json())
      .then((data) => {
        setFoods(data.meals.slice(0, 10));
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        alert("Unable to load food data.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>

        <Text style={styles.logo}>🍔</Text>

        <Text style={styles.appName}>
          FoodieGo
        </Text>

        <ActivityIndicator
          size="large"
          color="#FF9800"
        />

        <Text style={styles.loadingText}>
          Loading Delicious Food...
        </Text>

      </View>
    );
  }

  if (!loading && foods.length === 0) {
    return (
      <View style={styles.loader}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>
          No Data Available
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#FFF8F0" }}>

      <Text style={styles.total}>
        Total Items : {foods.length}
      </Text>

      <FlatList
        data={foods}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <Image
              source={{ uri: item.strMealThumb }}
              style={styles.image}
            />

            <Text style={styles.name}>
              {item.strMeal}
            </Text>

            <Text style={styles.description}>
              Category : {item.strCategory}
            </Text>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF8F0",
  },

  logo: {
    fontSize: 70,
  },

  appName: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FF9800",
    marginBottom: 20,
  },

  loadingText: {
    fontSize: 18,
    marginTop: 15,
  },

  total: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#FF9800",
    marginVertical: 15,
  },

  card: {
    backgroundColor: "#FFFFFF",
    margin: 10,
    borderRadius: 15,
    padding: 15,
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 200,
    borderRadius: 15,
    marginBottom: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF9800",
    textAlign: "center",
  },

  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
    marginTop: 5,
  },

});