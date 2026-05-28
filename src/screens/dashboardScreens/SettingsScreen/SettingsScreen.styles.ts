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
      backgroundColor: COLORS.white,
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
      flexGrow: 1,
    },
    heading: {
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.headingSmall,
      marginBottom: moderateScale(30),
    },
    row: {flexDirection: 'row', alignItems: 'center'},
    detailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      height: moderateScale(48),
      width: '100%',
      justifyContent: 'space-between',
      paddingHorizontal: moderateScale(10),
    },
    divider: {
      backgroundColor: COLORS.placeholderText,
      height: StyleSheet.hairlineWidth,
      width: '100%',
    },

    paymentStatusChip: {alignSelf: 'center'},
  });
};
