import {StyleSheet, View} from 'react-native';
import React from 'react';
import {moderateScale} from 'react-native-size-matters';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLORS from '../constants/colors';
import {Fonts} from '../constants/fonts';
import Card from './card';
import CommonText from './common_text';
import SimpleMenu from './menu';
import PaymentStatusChip from './payment_status_chip';

type Props = {
  name: string;
  buildingName: string;
  roomCount: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
};

const RentCard = ({name, buildingName, roomCount, status}: Props) => {
  return (
    <Card cardStyle={styles.container}>
      <View style={styles.titleBox}>
        <CommonText style={styles.name}>{name}</CommonText>
        <SimpleMenu />
      </View>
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
        <CommonText style={styles.rowTitle}>Amount</CommonText>
        <CommonText style={styles.rowSubtitleColored}>$200</CommonText>
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <CommonText style={styles.rowTitle}>Payment Date</CommonText>
        <CommonText style={styles.rowSubtitle}>May 1, 2025</CommonText>
      </View>
      <PaymentStatusChip status={status} />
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
  titleBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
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
    fontFamily: Fonts.medium,
    fontSize: Fonts.smallText,
    color: COLORS.primary,
  },
});

export default RentCard;
