import {StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/fonts';
import COLORS from '../../../constants/colors';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';

export const getStyles = () => {
  const bottomTabHeight = useBottomTabBarHeight();
  return StyleSheet.create({
    container: {
      flex: 1,
      zIndex: 1,
      backgroundColor: COLORS.background,
      paddingBottom: bottomTabHeight,
    },
    gradientHeader: {
      width: '100%',
      height: moderateScale(200),
      position: 'absolute',
      resizeMode: 'stretch',
      top: 0,
      left: 0,
      right: 0,
      zIndex: -1,
    },
    subContainer: {
      paddingHorizontal: moderateScale(25),
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.headingSmall,
      color: COLORS.black,
    },
    subTitle: {
      marginTop: moderateScale(8),
      marginBottom: moderateScale(14),
      fontSize: Fonts.text,
      color: COLORS.black,
      textAlign: 'center',
    },
  });
};
