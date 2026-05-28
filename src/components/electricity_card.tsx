import {StyleSheet, View} from 'react-native';
import React from 'react';
import Card from './card';
import {moderateScale} from 'react-native-size-matters';
import CommonText from './common_text';
import {Fonts} from '../constants/fonts';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLORS from '../constants/colors';
import CommonButton from './common_button';

type Props = {
  name: string;
  buildingName: string;
  roomCount: string;
};

const ElectricityCard = ({name, buildingName, roomCount}: Props) => {
  return (
    <Card cardStyle={styles.container}>
      <CommonText style={styles.name}>{name}</CommonText>
      <View style={styles.buildingRow}>
        <Ionicons
          name="business-outline"
          color={COLORS.primary}
          size={moderateScale(15)}
        />
        <CommonText style={styles.buildingText}>{buildingName}</CommonText>
        <Ionicons
          name="bed-outline"
          color={COLORS.primary}
          size={moderateScale(15)}
        />
        <CommonText style={styles.buildingText}>{roomCount} rooms</CommonText>
      </View>
      <View style={styles.row}>
        <CommonText style={styles.rowTitle}>Consumption</CommonText>
        <CommonText style={styles.rowSubtitle}>320 kWh</CommonText>
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <CommonText style={styles.rowTitle}>Bill Amount</CommonText>
        <CommonText style={styles.rowSubtitleColored}>$ 200</CommonText>
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <CommonText style={styles.rowTitle}>Bill Date</CommonText>
        <CommonText style={styles.rowSubtitle}>May 1, 2025</CommonText>
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <CommonText style={styles.rowTitle}>Due Date</CommonText>
        <CommonText style={styles.rowSubtitle}>May 15, 2025</CommonText>
      </View>
      <View style={styles.buttonBox}>
        <CommonButton label="Pay Now" fullWidth={false} onPress={() => {}} />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: moderateScale(16),
    padding: moderateScale(15),
    backgroundColor: COLORS.white,
    borderColor: COLORS.secondaryLight,
    borderWidth: moderateScale(1),
  },
  name: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.extraLargeText,
  },
  buildingRow: {
    flexDirection: 'row',
    marginVertical: moderateScale(8),
  },
  buildingText: {
    fontSize: Fonts.smallText,
    marginHorizontal: moderateScale(10),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  divider: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.placeholderText,
    marginVertical: moderateScale(5),
  },
  rowTitle: {
    fontSize: Fonts.smallText,
  },
  rowSubtitle: {
    fontFamily: Fonts.medium,
    fontSize: Fonts.smallText,
  },
  rowSubtitleColored: {
    fontSize: Fonts.smallText,
    color: COLORS.primary,
  },
  buttonBox: {
    width: '100%',
    alignItems: 'flex-end',
  },
});

export default ElectricityCard;
