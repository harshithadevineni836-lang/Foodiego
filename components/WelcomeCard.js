import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function WelcomeCard({ message }) {
  return (
    <View style={styles.card}>

      <View style={styles.header}>

        <Ionicons
          name="restaurant"
          size={35}
          color="#FF6F00"
        />

        <Text style={styles.title}>
          Welcome to FoodieGo!
        </Text>

      </View>

      <Text style={styles.message}>
        {message}
      </Text>

      <View style={styles.iconRow}>
 </View>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    width: "100%",
    backgroundColor: "#FFF3E0",
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
    elevation: 5,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF6F00",
    marginLeft: 10,
  },

  message: {
    fontSize: 17,
    textAlign: "center",
    color: "#444",
    marginBottom: 15,
  },

  iconRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 10,
  },

});