import {moderateScale} from 'react-native-size-matters';
import COLORS from '../../../constants/colors';
import {Fonts} from '../../../constants/fonts';
import {StyleSheet} from 'react-native';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';

export const getStyles = () => {
  const bottomTabHeight = useBottomTabBarHeight();
  return StyleSheet.create({
    container: {
      flex: 1,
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
      zIndex: 0,
    },
    subContainer: {
      padding: moderateScale(25),
    },
    heading: {
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.headingSmall,
      fontWeight: '600',
      marginBottom: moderateScale(10),
    },
    row: {flexDirection: 'row', alignItems: 'center'},
    card: {
      elevation: moderateScale(10),
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.white,
      padding: moderateScale(12),
      borderRadius: moderateScale(16),
      borderWidth: 0.5,
      borderColor: COLORS.primaryLight,
      marginBottom: moderateScale(25),
    },
    cardTitle: {
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.extraLargeText,
    },
    cardSubTitle: {
      fontSize: Fonts.smallText,
      marginLeft: moderateScale(6),
    },
    profilePicture: {
      height: moderateScale(70),
      width: moderateScale(70),
      borderRadius: moderateScale(70),
      marginRight: moderateScale(10),
    },
  });
};
