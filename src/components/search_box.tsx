import {StyleSheet, TextInput, View} from 'react-native';
import React from 'react';
import {moderateScale} from 'react-native-size-matters';
import COLORS from '../constants/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const SearchBox = ({value, onChange}: Props) => {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        color={COLORS.placeholderText}
        size={moderateScale(18)}
      />
      <TextInput
        placeholder="Search"
        placeholderTextColor={COLORS.placeholderText}
        value={value}
        style={styles.inputBox}
        onChangeText={text => onChange(text)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: moderateScale(50),
    borderRadius: moderateScale(25),
    paddingHorizontal: moderateScale(16),
    marginBottom: moderateScale(20),
    backgroundColor: COLORS.white,
    borderWidth: moderateScale(1),
    borderColor: COLORS.secondaryLight,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputBox: {flexGrow: 1, marginLeft: moderateScale(5), color: COLORS.black},
});

export default SearchBox;
