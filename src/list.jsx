import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

function List(props) {
  return (
    <View style={styles.container}>
      <Text>List</Text>
    </View>
  );
}

export default List;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '8%',
    backgroundColor: 'rgba(232, 217, 253)',
  }
})