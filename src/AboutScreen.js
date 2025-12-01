import React from 'react';
import {View, StyleSheet, Text} from "react-native";

function HomeScreen(props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Apple
      </Text>
    </View>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "red",
  },
  text: {
    fontSize: 20,
  }
})