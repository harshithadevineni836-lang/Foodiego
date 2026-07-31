import React from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  Button,
} from "react-native";

import Header from "../components/Header";
import WelcomeCard from "../components/WelcomeCard";
import CategoryCard from "../components/CategoryCard";
import FoodCard from "../components/FoodCard";
import OfferCard from "../components/OfferCard";
import Footer from "../components/Footer";

import { foodData } from "../data/FoodData";

export default function HomeScreen({ navigation }) {
  const categories = [
    { emoji: "🍔", name: "Burger" },
    { emoji: "🍕", name: "Pizza" },
    { emoji: "🍟", name: "Fries" },
    { emoji: "🍗", name: "Biryani" },
  ];

  return (
    <ScrollView style={styles.container}>

      <Header />

      <WelcomeCard
        message="Enjoy your favorite food at the best price!"
      />

      <View style={styles.iconRow}>
        <Ionicons name="home" size={35} color="#FF9800" />
        <Ionicons name="search" size={35} color="#4CAF50" />
        <Ionicons name="heart" size={35} color="red" />
        <Ionicons name="cart" size={35} color="#3F51B5" />

        <Ionicons
          name="person-circle"
          size={35}
          color="#9C27B0"
          onPress={() => navigation.navigate("Profile")}
        />
      </View>

      <Text style={styles.heading}>Categories</Text>

      <View style={styles.categoryContainer}>
        {categories.map((item, index) => (
          <CategoryCard
            key={index}
            emoji={item.emoji}
            name={item.name}
          />
        ))}
      </View>

      <Text style={styles.heading}>
        Total Items : {foodData.length}
      </Text>

      <FlatList
        data={foodData}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <FoodCard
            image={item.image}
            name={item.name}
            description={item.description}
            price={item.price}
          />
        )}
      />

      <OfferCard
        title="Today's Special 🎉"
        description="Buy 1 Burger and Get Fries FREE!"
      />

      <View style={{ marginTop: 20, marginBottom: 20 }}>
        <Button
          title="View Online Food Menu"
          color="#B22222"
          onPress={() => navigation.navigate("FoodList")}
        />
      </View>

      <Footer />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
    padding: 15,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 15,
  },

  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  iconRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginVertical: 20,
  },
});