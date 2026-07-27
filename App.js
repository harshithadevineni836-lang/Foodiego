import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      {/* App Logo */}
      <Text style={styles.logo}>🍔</Text>

      {/* App Name */}
      <Text style={styles.title}>FoodieGo</Text>

      {/* Welcome Message */}
      <Text style={styles.message}>
        Delicious food, delivered to your door!
      </Text>

      {/* Button */}
      <View style={styles.buttonContainer}>
        <Button
          title="Order Now"
        />
      </View>

      {/* Categories Section */}
      <Text style={styles.sectionTitle}>
        What are you craving?
      </Text>

      <View style={styles.categories}>

        <View style={styles.categoryBox}>
          <Text style={styles.emoji}>🍕</Text>
          <Text style={styles.categoryText}>Pizza</Text>
        </View>

        <View style={styles.categoryBox}>
          <Text style={styles.emoji}>🍔</Text>
          <Text style={styles.categoryText}>Burger</Text>
        </View>

        <View style={styles.categoryBox}>
          <Text style={styles.emoji}>🍟</Text>
          <Text style={styles.categoryText}>Fries</Text>
        </View>

      </View>

      {/* Offer Section */}
      <View style={styles.offerBox}>
        <Text style={styles.offerTitle}>
          🎉 Special Offer
        </Text>

        <Text style={styles.offerText}>
          Enjoy delicious food at amazing prices!
        </Text>
      </View>

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({

  // Main screen
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  // Logo
  logo: {
    fontSize: 65,
    marginBottom: 10,
  },

  // App name
  title: {
    fontSize: 35,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  // Welcome message
  message: {
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 25,
  },

  // Button
  buttonContainer: {
    width: 180,
    marginBottom: 30,
  },

  // Section heading
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  // Categories
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  // Each category
  categoryBox: {
    width: 100,
    height: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },

  // Category emoji
  emoji: {
    fontSize: 35,
    marginBottom: 5,
  },

  // Category text
  categoryText: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Offer box
  offerBox: {
    width: '100%',
    backgroundColor: '#FFE0B2',
    borderRadius: 15,
    padding: 20,
    marginTop: 30,
    alignItems: 'center',
  },

  // Offer heading
  offerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  // Offer description
  offerText: {
    fontSize: 14,
    textAlign: 'center',
  },

});