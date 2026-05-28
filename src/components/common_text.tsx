import {ReactNode} from 'react';
import {StyleProp, StyleSheet, Text, TextStyle} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import COLORS from '../constants/colors';
import {Fonts} from '../constants/fonts';

type Props = {
  style?: StyleProp<TextStyle>;
  children: ReactNode;
};

const CommonText = ({style, children}: Props) => {
  return (
    <Text allowFontScaling={false} style={[defaultStyles.text, style]}>
      {children}
    </Text>
  );
};

const defaultStyles = StyleSheet.create({
  text: {
    fontFamily: Fonts.regular,
    fontSize: Fonts.text,
    color: COLORS.black,
  },
});

export default CommonText;
