import {StyleSheet} from 'react-native';
import COLORS from '../../../constants/colors';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/fonts';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';

export const getStyles = () => {
  const bottomTabBarHeight = useBottomTabBarHeight();
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
      paddingBottom: bottomTabBarHeight,
    },
    gradientHeader: {
      width: '100%',
      height: moderateScale(100),
      position: 'absolute',
      resizeMode: 'stretch',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 0,
    },
    subContainer: {
      flex: 1,
      padding: moderateScale(25),
      zIndex: 1,
    },
    defaultCard: {
      width: '100%',
      elevation: 10,
      padding: moderateScale(10),
      marginBottom: moderateScale(20),
      shadowColor: COLORS.black,
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.1,
      shadowRadius: 8,
      backgroundColor: COLORS.white,
      borderWidth: 1,
      borderRadius: moderateScale(16),
      borderColor: COLORS.secondaryLight,
    },
    cardStyle: {
      padding: moderateScale(10),
      backgroundColor: COLORS.white,
      borderColor: COLORS.secondaryLight,
    },
    titleBox: {
      flexDirection: 'row',
    },
    titleText: {
      fontSize: Fonts.text,
      color: COLORS.secondary,
      fontWeight: '600',
      marginLeft: moderateScale(5),
    },
    contentBox: {
      height: moderateScale(30),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    divider: {
      height: StyleSheet.hairlineWidth,
      width: '100%',
      backgroundColor: COLORS.grey,
    },
  });
};
