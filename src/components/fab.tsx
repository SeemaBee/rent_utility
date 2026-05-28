import {StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {moderateScale} from 'react-native-size-matters';
import Ionicons from 'react-native-vector-icons/MaterialIcons';
import COLORS from '../constants/colors';

type Props = {
  onPress: () => void;
};

const FAB = ({onPress}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.container}
      onPress={() => onPress()}>
      <Ionicons name="add" color={COLORS.white} size={moderateScale(30)} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: moderateScale(50),
    height: moderateScale(50),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: moderateScale(25),
    position: 'absolute',
    bottom: moderateScale(30),
    right: moderateScale(20),
    backgroundColor: COLORS.primary,
    zIndex: 999,
  },
});

export default FAB;
