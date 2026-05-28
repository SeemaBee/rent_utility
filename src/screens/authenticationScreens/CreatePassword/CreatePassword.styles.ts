import {StyleSheet} from 'react-native';
import COLORS from '../../../constants/colors';
import {Fonts} from '../../../constants/fonts';
import {moderateScale} from 'react-native-size-matters';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    paddingHorizontal: moderateScale(25),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.headingSmall,
  },
  subTitle: {
    marginTop: moderateScale(8),
    marginBottom: moderateScale(14),
    textAlign: 'center',
  },
});
