import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import Svg from 'react-native-svg';
import LinearGradient from 'react-native-linear-gradient';

const {width} = Dimensions.get('window');

export default function GradientHeader() {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#FFDAB9', '#E6EEFF']} style={styles.gradient}>
        <Svg
          height="100%"
          width="100%"
          viewBox={`0 0 ${width} 150`}
          style={styles.curve}
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    height: 150,
    backgroundColor: 'transparent',
  },
  gradient: {
    flex: 1,
  },
  curve: {
    position: 'absolute',
    bottom: 0,
  },
});
