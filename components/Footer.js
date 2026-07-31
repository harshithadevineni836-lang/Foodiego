import { StyleSheet, Text, View } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footer}>

      <Text style={styles.text}>
        FoodieGo ❤️ | Good Food, Good Mood!
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  footer: {
    marginTop: 20,
    padding: 10,
    alignItems: 'center',
  },

  text: {
    fontSize: 15,
  },

});