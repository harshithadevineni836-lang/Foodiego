import { View, Text, StyleSheet } from "react-native";

export default function OfferCard({ title, description }) {
  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.description}>
        {description}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#FFE0B2",
    padding: 20,
    borderRadius: 15,
    marginTop: 15,
    alignItems: "center",
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
  },

});