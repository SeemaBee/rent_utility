import React, {forwardRef, useCallback, useState} from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
  KeyboardTypeOptions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {moderateScale} from 'react-native-size-matters';
import COLORS from '../constants/colors';
import CommonText from './common_text';
import {Fonts} from '../constants/fonts';

type CommonTextInputProps = {
  label: string;
  iconName: string;
  value: string;
  onChangeText?: (value: string) => void;
  keyboardType?: KeyboardTypeOptions;
  editable?: boolean;
  blurOnSubmit?: boolean;
  placeholder?: string;
  secureTextEntry?: boolean;
  autoCorrect?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoComplete?:
    | 'off'
    | 'name'
    | 'email'
    | 'username'
    | 'password'
    | 'tel'
    | 'street-address'
    | 'postal-code'
    | 'cc-number';
  error?: string;
  success?: boolean;
  onSubmit?: () => void;
  multiline?: boolean;
  numberOfLines?: number;
} & Omit<TextInputProps, 'onChangeText'>;

const CustomTextInput = forwardRef<TextInput, CommonTextInputProps>(
  (
    {
      label,
      iconName,
      value,
      onChangeText,
      keyboardType = 'default',
      editable = true,
      placeholder = '',
      secureTextEntry = false,
      autoCorrect = true,
      autoCapitalize = 'none',
      autoComplete = 'off',
      error = '',
      onSubmit,
      multiline = false,
      numberOfLines = 1,
      ...props
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isSecure, setIsSecure] = useState(secureTextEntry);

    const toggleSecureEntry = useCallback(() => {
      setIsSecure(prev => !prev);
    }, []);

    return (
      <View style={styles.inputGroup}>
        <CommonText style={styles.label}>{label}</CommonText>
        <View style={styles.inputContainer}>
          <Ionicons
            name={iconName}
            size={moderateScale(20)}
            color={COLORS.placeholderText}
            style={styles.inputIcon}
          />
          <TextInput
            ref={ref}
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            editable={editable}
            placeholder={placeholder}
            placeholderTextColor={COLORS.placeholderText}
            secureTextEntry={isSecure}
            autoCorrect={autoCorrect}
            autoCapitalize={autoCapitalize}
            autoComplete={autoComplete}
            multiline={multiline}
            submitBehavior="submit"
            numberOfLines={numberOfLines}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onSubmitEditing={onSubmit}
            style={[
              styles.input,
              multiline && styles.multilineInput,
              isFocused && styles.focusedInput,
            ]}
            textAlignVertical={multiline ? 'top' : 'center'}
            {...props}
          />

          {secureTextEntry && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={toggleSecureEntry}
              style={styles.eyeIcon}>
              <Ionicons
                name={isSecure ? 'eye-off' : 'eye'}
                size={moderateScale(20)}
                color={COLORS.placeholderText}
              />
            </TouchableOpacity>
          )}
        </View>

        {!!error && <CommonText style={styles.error}>{error}</CommonText>}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  inputGroup: {
    width: '100%',
    marginBottom: moderateScale(15),
  },
  label: {
    marginBottom: moderateScale(6),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBackground,
    borderRadius: moderateScale(5),
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: moderateScale(12),
  },
  inputIcon: {
    marginRight: moderateScale(10),
  },
  input: {
    flex: 1,
    fontSize: moderateScale(14),
    color: COLORS.black,
    height: moderateScale(50),
    paddingRight: moderateScale(35),
  },
  multilineInput: {
    height: moderateScale(150),
    textAlignVertical: 'top',
  },
  focusedInput: {
    borderColor: COLORS.primary,
  },
  eyeIcon: {
    padding: moderateScale(8),
  },
  error: {
    alignSelf: 'flex-end',
    color: COLORS.error,
    fontSize: Fonts.miniText,
    marginTop: moderateScale(4),
  },
});

export default CustomTextInput;
