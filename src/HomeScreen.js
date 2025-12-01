import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Nav from './nav';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import List from "./list";

function HomeScreen() {
  return (
    <View style={styles.container}>
      {/*nav bar time and profile*/}
      <Nav />

      {/*all the four stores*/}
      <View style={styles.store}>
        <View style={[styles.default, styles.zeptoBox]}>
          <Image source={require('../public/zepto.png')} style={styles.zepto} />
        </View>
        <View style={[styles.default]}>
          <Image source={require('../public/502.png')} style={styles.zepto} />
        </View>
        <View style={[styles.default]}>
          <Image source={require('../public/mall.png')} style={styles.zepto} />
        </View>
        <View style={[styles.default]}>
          <Image source={require('../public/cafe.png')} style={styles.zepto} />
        </View>
      </View>



      {/*search and market*/}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <MaterialIcons name="search" size={25} color="#000" />
          <Text>Search for "Earphones"</Text>
        </View>
        <View style={[styles.gamesTab]}>
          <Text style={styles.gamesText}>GAMES{'\n'}MARKET</Text>
          <Image
            style={styles.gamePad}
            source={require('../public/controler.png')}
          />
        </View>



      </View>
      {/*list of all the types of products*/}
      <List/>



    </View>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  store: {
    width: '100%',
    height: '9%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },

  default: {
    width: '20%',
    backgroundColor: '#FFF',
    height: '70%',
    borderRadius: 8,

    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    height: '10%',
    backgroundColor: 'rgba(232, 217, 253)',
    flexDirection: 'row',

    alignItems: "center",
  },
  searchBox: {
    flexDirection: 'row',
    height: '70%',
    alignItems: 'center',
    width: '64%',
    backgroundColor: 'rgb(255,255,255)',
    borderRadius: 8,
    paddingHorizontal: 20,
    marginHorizontal:16,
    gap: 5,
    borderWidth: 1,
    borderColor: '#f5deae',
  },
  gamesText: {
    transform: [{ scaleY: 1.5 }],
    lineHeight: 14,
    fontSize: 16,
    marginLeft: 4,
    fontWeight: '900',
    paddingTop: 9,
    color: 'rgba(111, 32, 28, 1)',
    textTransform: 'uppercase',

    width: '60%',
    height: '80%',
  },
  gamesTab: {
    backgroundColor: '#FFF',
    width: '30%',
    height: '70%',

    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f5deae',
    overflow: 'hidden',
    padding: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  gamePad: {
    width: '30%',
    height: '100%',
  },
  zepto: {
    width: '70%',
    height: '70%',
    resizeMode: 'contain',
  },
  zeptoBox: {
    backgroundColor: 'rgba(232, 217, 253)',
  },
});
