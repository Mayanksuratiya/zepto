import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './src/HomeScreen';
import { StyleSheet } from 'react-native';
import {Colors} from "./src/contants";

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, {backgroundColor: Colors.pink_bg}]}>
        <HomeScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
