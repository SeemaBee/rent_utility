import React from 'react';
import {Pressable, StyleSheet, ViewStyle} from 'react-native';
import CommonText from './common_text';
import {moderateScale} from 'react-native-size-matters';
import COLORS from '../constants/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Fonts} from '../constants/fonts';

type ButtonProps = {
  fullWidth: boolean;
  label: string;
  icon?: string;
  onPress: () => void;
  disabled?: boolean;
};

const CommonButton: React.FC<ButtonProps> = ({
  fullWidth,
  label,
  icon,
  onPress,
  disabled = false,
}) => {
  return (
    <Pressable
      onPress={() => (disabled ? undefined : onPress())}
      style={({pressed}) => [
        fullWidth ? styles.fullWidthStyle : styles.normalStyle,
        pressed && styles.pressedBorder,
        disabled && styles.disabledButton,
      ]}>
      {({pressed}) => (
        <>
          {icon ? (
            <Ionicons
              name={icon}
              color={pressed ? COLORS.primary : COLORS.white}
              size={moderateScale(14)}
              style={{marginRight: moderateScale(6)}}
            />
          ) : null}
          <CommonText
            style={[
              fullWidth ? styles.fullWidthLabel : styles.label,
              pressed && styles.pressedText,
              disabled && styles.disabledText,
            ]}>
            {label}
          </CommonText>
        </>
      )}
    </Pressable>
  );
};

const baseButtonStyle: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: COLORS.primary,
  shadowColor: COLORS.black,
  shadowOffset: {width: 0, height: 2},
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 2,
  borderRadius: moderateScale(5),
  borderWidth: 1,
  borderColor: COLORS.primary,
  marginTop: moderateScale(16),
};

const styles = StyleSheet.create({
  fullWidthStyle: {
    ...baseButtonStyle,
    width: '100%',
    height: moderateScale(50),
  },
  normalStyle: {
    ...baseButtonStyle,
    paddingVertical: moderateScale(5),
    paddingHorizontal: moderateScale(8),
  },
  fullWidthLabel: {
    fontSize: Fonts.largeText,
    color: COLORS.white,
    fontFamily: Fonts.medium,
  },
  label: {
    fontSize: Fonts.smallText,
    color: COLORS.white,
    fontFamily: Fonts.medium,
  },
  pressedText: {
    color: COLORS.primary,
    fontFamily: Fonts.medium,
  },
  pressedBorder: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.primary,
    fontSize: Fonts.largeText,
  },
  disabledButton: {
    backgroundColor: COLORS.disabled,
    borderColor: COLORS.disabled,
    fontSize: Fonts.largeText,
    fontFamily: Fonts.medium,
  },
  disabledText: {
    color: COLORS.white,
  },
});

export default CommonButton;
