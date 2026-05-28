import {StyleSheet} from 'react-native';
import COLORS from '../../constants/colors';
import {moderateScale} from 'react-native-size-matters';
import {Fonts} from '../../constants/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container2: {
    height: 150,
    backgroundColor: 'transparent',
  },
  gradient: {
    flex: 1,
  },
  curve: {
    position: 'absolute',
    bottom: 0,
  },
  headerGradient: {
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
    width: '100%',
    flex: 1,
    alignItems: 'center',
    alignSelf: 'flex-end',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingTop: moderateScale(75),
  },
  titleBox: {
    marginLeft: moderateScale(10),
  },
  title: {
    fontSize: moderateScale(34),
    color: COLORS.textPrimary,
    fontFamily: Fonts.semiBold,
    lineHeight: moderateScale(34),
    letterSpacing: 0,
  },
  subTitle: {
    fontSize: moderateScale(26),
    color: COLORS.black,
    fontFamily: Fonts.semiBold,
    lineHeight: moderateScale(26),
    letterSpacing: 0,
  },
});
