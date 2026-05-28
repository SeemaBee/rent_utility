import {View, StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {moderateScale} from 'react-native-size-matters';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLORS from '../constants/colors';
import {Fonts} from '../constants/fonts';
import {LogoWithText} from '../assets/svg';

type HeaderProps = {
  showBackIcon?: boolean;
  showProfileIcon?: boolean;
  onBackPress?: () => void;
};

const CommonHeader = ({
  showBackIcon = false,
  showProfileIcon = false,
  onBackPress,
}: HeaderProps) => {
  return (
    <View style={styles.container}>
      {showBackIcon ? (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onBackPress && onBackPress()}>
          <Ionicons
            name="arrow-back"
            color={COLORS.black}
            size={moderateScale(27)}
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.empty} />
      )}
      <LogoWithText style={styles.logo} />
      {showProfileIcon ? (
        <TouchableOpacity>
          <Ionicons
            name="account-circle"
            color={COLORS.grey}
            size={moderateScale(27)}
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.empty} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: Fonts.headerHeight,
    flexDirection: 'row',
    paddingHorizontal: moderateScale(25),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    width: moderateScale(150),
    height: moderateScale(50),
  },
  empty: {
    width: moderateScale(25),
  },
});

export default CommonHeader;
