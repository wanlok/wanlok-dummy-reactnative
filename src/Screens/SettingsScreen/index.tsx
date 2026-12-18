import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Colors} from '../../Utils/Colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  text: {
    fontSize: 16,
    color: Colors.black,
  },
});

export const SettingsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Settings</Text>
    </View>
  );
};
