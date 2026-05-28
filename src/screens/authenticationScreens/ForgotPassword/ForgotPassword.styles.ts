import {StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import COLORS from '../../../constants/colors';
import {Fonts} from '../../../constants/fonts';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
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
    flex: 1,
    padding: moderateScale(25),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: Fonts.headingSmall,
    fontFamily: Fonts.semiBold,
  },
  subTitle: {
    fontSize: Fonts.text,
    color: COLORS.black,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: moderateScale(40),
  },
  footerText: {
    fontSize: Fonts.smallText,
    color: COLORS.grey,
    marginRight: moderateScale(5),
  },
  link: {
    fontSize: Fonts.smallText,
    color: COLORS.textPrimary,
    fontFamily: Fonts.semiBold,
  },
  footerLogoBox: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
    zIndex: -1,
    alignItems: 'center',
  },
});
