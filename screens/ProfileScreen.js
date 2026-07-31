import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
} from "react-native";

export default function ProfileScreen({ navigation }) {

  return (
    <View style={styles.container}>

      <Text style={styles.avatar}>👩</Text>

      <Text style={styles.title}>
        My Profile
      </Text>

      <Text style={styles.name}>
        Harshitha Devineni
      </Text>

      <Text style={styles.info}>
        📧 harshithadevineni836@gmail.com
      </Text>

      <Text style={styles.info}>
        📱 9876543210
      </Text>

      <Text style={styles.info}>
        🍔 FoodieGo Customer
      </Text>

      <View style={{ marginTop: 30 }}>
        <Button
          title="Logout"
          color="#FF9800"
          onPress={() => navigation.replace("Login")}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF8F0",
    padding: 20,
  },

  avatar: {
    fontSize: 90,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FF9800",
    marginVertical: 20,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
  },

  info: {
    fontSize: 18,
    marginTop: 10,
  },

});