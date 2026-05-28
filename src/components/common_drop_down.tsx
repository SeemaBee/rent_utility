import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Dropdown } from "react-native-element-dropdown";
import { moderateScale } from "react-native-size-matters";
import COLORS from "../constants/colors";
import { Fonts } from "../constants/fonts";
import CommonText from "./common_text";

export interface DropdownItem {
  label: string;
  value: string;
}

interface DropdownProps {
  label: string;
  data: DropdownItem[];
  initialValue: DropdownItem | null;
  placeHolderText: string;
  leadingIcon?: string | null;
  onSelect: (val: string | null) => void;
}

const DropdownComponent = ({
  label,
  data,
  initialValue,
  placeHolderText,
  leadingIcon,
  onSelect,
}: DropdownProps) => {
  const [value, setValue] = useState<DropdownItem | null>(null);

  useEffect(() => {
    if (initialValue !== null) {
      setValue(initialValue);
    }
  }, [initialValue]);

  function renderItem(item: DropdownItem) {
    return (
      <View style={styles.optionTile}>
        <CommonText style={styles.optionText}>{item.value}</CommonText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CommonText style={styles.label}>{label}</CommonText>
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.optionText}
        data={data}
        maxHeight={300}
        labelField="value"
        valueField="label"
        placeholder={placeHolderText}
        value={value}
        onChange={(item) => {
          setValue(item);
          onSelect(item.label);
        }}
        renderLeftIcon={() =>
          leadingIcon ? (
            <Ionicons name={leadingIcon} style={styles.inputIcon} />
          ) : null
        }
        renderItem={(val) => {
          return renderItem(val);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: moderateScale(15),
  },
  label: {
    fontSize: Fonts.text,
    marginBottom: moderateScale(6),
    color: COLORS.black,
    letterSpacing: 0,
  },
  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.inputBackground,
    borderRadius: moderateScale(5),
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: moderateScale(12),
    height: moderateScale(50),
  },
  inputIcon: {
    marginRight: moderateScale(10),
    fontSize: moderateScale(20),
    color: COLORS.placeholderText,
  },
  placeholderStyle: {
    color: COLORS.placeholderText,
    fontSize: moderateScale(14),
  },
  optionTile: { flexDirection: "row", padding: moderateScale(5) },
  optionText: {
    fontSize: Fonts.smallText,
    letterSpacing: 0,
  },
});

export default DropdownComponent;
