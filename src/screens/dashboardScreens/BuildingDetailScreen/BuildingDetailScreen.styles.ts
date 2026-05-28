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
      flex: 1,
      paddingHorizontal: moderateScale(25),
    },
    heading: {
      marginVertical: moderateScale(25),
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.headingSmall,
    },
    flx: {
      flex: 1,
    },
    flatList: {
      flexGrow: 1,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.white,
      padding: moderateScale(10),
      borderColor: COLORS.border,
      borderWidth: 1,
      borderRadius: moderateScale(16),
      marginBottom: moderateScale(10),
    },
    detailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      height: moderateScale(48),
      width: '100%',
      justifyContent: 'space-between',
    },
    subCard: {flex: 1},
    cardTitle: {
      fontFamily: Fonts.medium,
      fontSize: Fonts.text,
      color: COLORS.secondary,
    },
    cardSubTitle: {
      fontSize: Fonts.extraSmallText,
      color: COLORS.placeholderText,
    },
    profilePicture: {
      height: moderateScale(45),
      width: moderateScale(45),
      borderRadius: moderateScale(70),
      marginRight: moderateScale(10),
    },
    iconBox: {
      backgroundColor: COLORS.backgroundLight,
    },
    verticalDivider: {
      height: moderateScale(33),
      margin: moderateScale(10),
      width: StyleSheet.hairlineWidth,
      backgroundColor: COLORS.placeholderText,
    },
  });
};
