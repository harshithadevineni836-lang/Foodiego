import { StyleSheet, Text, View } from 'react-native';

export default function CategoryCard({ emoji, name }) {
  return (
    <View style={styles.card}>

      <Text style={styles.emoji}>
        {emoji}
      </Text>

      <Text style={styles.name}>
        {name}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    width: 80,
    height: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 35,
    marginBottom: 5,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },

});