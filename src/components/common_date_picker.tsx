import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import DatePicker from "react-native-date-picker";
import { moderateScale } from "react-native-size-matters";
import COLORS from "../constants/colors";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Fonts } from "../constants/fonts";
import { format } from "date-fns";
import CommonText from "./common_text";

interface CommonDatePickerProps {
  label: string;
  dateFormat?: "yyyy-MM-dd" | "MMM dd, yyyy";
  initialValue?: Date | null;
  onSelect: (data: Date) => void;
}

const CommonDatePicker = ({
  label,
  dateFormat = "yyyy-MM-dd",
  initialValue = null,
  onSelect,
}: CommonDatePickerProps) => {
  const [date, setDate] = useState<Date | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (initialValue !== null) {
      setDate(initialValue);
    }
  }, [initialValue]);

  return (
    <View style={styles.container}>
      <CommonText style={styles.label}>{label}</CommonText>
      <View style={styles.subContainer}>
        <CommonText
          style={[
            styles.text,
            date ? { color: COLORS.black } : { color: COLORS.placeholderText },
          ]}
        >
          {date ? `${format(date, dateFormat)}` : "Select Date"}
        </CommonText>
        <TouchableOpacity onPress={() => setOpen(true)}>
          <Ionicons name="calendar-outline" style={styles.iconButton} />
        </TouchableOpacity>
      </View>
      <DatePicker
        modal
        mode="date"
        open={open}
        date={date ?? new Date()}
        onConfirm={(val) => {
          setOpen(false);
          setDate(val);
          onSelect(val);
        }}
        onCancel={() => {
          setOpen(false);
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
  subContainer: {
    width: "100%",
    height: moderateScale(50),
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: COLORS.inputBackground,
    borderRadius: moderateScale(5),
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconButton: {
    fontSize: moderateScale(20),
    color: COLORS.placeholderText,
    padding: moderateScale(12),
    alignSelf: "center",
  },
  text: {
    fontSize: moderateScale(14),
    paddingHorizontal: moderateScale(15),
    alignSelf: "center",
  },
});

export default CommonDatePicker;
