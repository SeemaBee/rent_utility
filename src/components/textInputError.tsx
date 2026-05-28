import {StyleSheet} from 'react-native';
import React from 'react';
import {Fonts} from '../constants/fonts';
import CommonText from './common_text';

interface TextInputErrorProps {
  text: string;
}

const TextInputError = ({text}: TextInputErrorProps) => {
  return <CommonText style={styles.errorText}>{text}</CommonText>;
};

const styles = StyleSheet.create({
  errorText: {
    fontSize: Fonts.extraSmallText,
    color: 'red',
    alignSelf: 'flex-start',
  },
});

export default TextInputError;
