import {StyleSheet} from 'react-native';
import COLORS from '../../../constants/colors';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../../constants/fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  subContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: moderateScale(25),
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
  title: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.headingSmall,
    letterSpacing: 0,
  },
  subTitle: {
    fontSize: Fonts.text,
    textAlign: 'center',
  },
  emailText: {
    fontSize: Fonts.smallText,
    color: COLORS.grey,
  },
  resendCode: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.smallText,
    color: COLORS.primary,
    padding: 6,
  },
  link: {
    fontSize: Fonts.smallText,
    color: COLORS.textPrimary,
    fontFamily: Fonts.semiBold,
    padding: 6,
  },
  otpInputContainer: {marginTop: 25, marginBottom: 12},
  otpInputField: {
    height: moderateScale(48),
    width: moderateScale(48),
    backgroundColor: COLORS.inputBackground,
    borderRadius: moderateScale(5),
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeOtpInputField: {
    height: moderateScale(48),
    width: moderateScale(48),
    backgroundColor: COLORS.inputBackground,
    borderRadius: moderateScale(5),
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
});

export default styles;
