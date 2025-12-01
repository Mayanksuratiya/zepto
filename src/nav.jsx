import React from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

function Nav() {
  return (
    <View style={styles.container}>
      {/*// left both box*/}
      <View style={styles.timeAdd}>
        <View style={styles.timeBox}>
          <Image
            style={styles.thunder}
            source={require('../public/thunder.png')}
          />
          <Text style={styles.time}>{`5 Minutes`}</Text>
        </View>
        <View style={styles.addressBox}>
          <Text style={styles.addName}>Other</Text>
          <Text>- 334,Pandit Mohhala, Kondli ,Delhi...</Text>
        </View>
      </View>
      {/*// right user box*/}
      <View style={styles.user}>
        <Image
          style={styles.userImage}
          source={require('../public/user.png')}
        />
      </View>
    </View>
  );
}

export default Nav;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '8%',

    paddingHorizontal: 20,
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  timeAdd: {
    // backgroundColor: 'lime',
    width: '80%',
  },

  user: {
    // backgroundColor: 'brown',
    width: '20%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userImage: {
    width: '60%',
    height: '70%',

  },

  time: {
    fontSize: 20,
    marginTop: 8,
    fontWeight: '600',
  },
  timeBox: {
    flexDirection: 'row',
    width: '32%',
    height: 32,
    // backgroundColor: 'red',
  },
  thunder: {
    width: width * 0.06,
    height: width * 0.05,
    marginTop: 10,
  },
  addName: {
    fontWeight: 'bold',
    marginLeft: 4,
  },
  addressBox: {
    flexDirection: 'row',

  },
});
