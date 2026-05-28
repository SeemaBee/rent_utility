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
    },
    heading: {
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.headingSmall,
    },
    profileCard: {
      marginVertical: moderateScale(25),
      flexDirection: 'row',
      alignItems: 'center',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    detailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      height: moderateScale(50),
      width: '100%',
      justifyContent: 'space-between',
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
    divider: {
      backgroundColor: COLORS.placeholderText,
      height: StyleSheet.hairlineWidth,
      width: '100%',
    },
    tileTitle: {
      fontSize: Fonts.smallText,
      color: COLORS.black,
    },
    tileValue: {
      fontFamily: Fonts.medium,
      fontSize: Fonts.smallText,
      color: COLORS.black,
    },

    paymentStatusChip: {alignSelf: 'center'},
  });
};
