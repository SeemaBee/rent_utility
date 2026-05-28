import {Dimensions, StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/fonts';
import COLORS from '../../../constants/colors';

const {width} = Dimensions.get('screen');

export const styles = StyleSheet.create({
  container: {
    paddingTop: moderateScale(30),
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
    marginTop: moderateScale(40),
    fontSize: Fonts.title,
    color: COLORS.textPrimary,
    fontFamily: Fonts.medium,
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
  checkboxContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginVertical: moderateScale(15),
  },
  checkBoxText: {
    fontSize: Fonts.smallText,
    color: COLORS.grey,
  },
  forgotPassword: {
    color: COLORS.textPrimary,
    fontSize: Fonts.text,
    alignSelf: 'flex-end',
    marginBottom: moderateScale(20),
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: moderateScale(30),
  },
  footerText: {
    fontSize: Fonts.smallText,
    color: COLORS.grey,
    marginRight: moderateScale(5),
  },
  link: {
    fontSize: Fonts.smallText,
    color: COLORS.textPrimary,
    fontFamily: Fonts.bold,
  },
});
