import {Dimensions, StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/fonts';
import COLORS from '../../../constants/colors';

const {width} = Dimensions.get('screen');

export const styles = StyleSheet.create({
  container: {
    paddingTop: moderateScale(40),
    paddingHorizontal: moderateScale(25),
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  gradientHeader: {
    width: width,
    height: moderateScale(200),
    position: 'absolute',
    resizeMode: 'stretch',
    top: 0,
    left: 0,
    right: 0,
    zIndex: -1,
  },
  logo: {
    width: moderateScale(250),
    height: moderateScale(80),
  },
  title: {
    marginTop: moderateScale(80),
    fontSize: Fonts.title,
    fontFamily: Fonts.medium,
    color: COLORS.textPrimary,
  },
  subTitle: {
    fontSize: Fonts.headingSmall,
    color: COLORS.black,
    fontFamily: Fonts.semiBold,
  },
  formContainer: {
    width: '100%',
    marginTop: moderateScale(30),
  },
  forgotPassword: {
    color: COLORS.textPrimary,
    alignSelf: 'flex-end',
    fontFamily: Fonts.medium,
    marginBottom: moderateScale(20),
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: moderateScale(40),
  },
  footerText: {
    fontFamily: Fonts.medium,
    fontSize: Fonts.smallText,
    color: COLORS.grey,
    marginRight: 5,
    letterSpacing: 0,
  },
  link: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.smallText,
    color: COLORS.textPrimary,
    letterSpacing: 0,
  },
});
