import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Fonts } from "../constants/fonts";
import COLORS from "../constants/colors";
import { moderateScale } from "react-native-size-matters";
import Card from "./card";
import CommonText from "./common_text";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { FlatItem } from "../store/slices/flatSlice";

type Props = {
  item: FlatItem;
  onPress: () => void;
  onDelete: () => void;
};

const RoomCard = ({ item, onPress, onDelete }: Props) => {
  const buildings = useSelector((state: RootState) => state.building.buildings);
  const [building, setBuilding] = useState("");

  useEffect(() => {
    const buildingData = buildings.filter(
      (data) => data.id == item.building_id
    );
    setBuilding(buildingData[0].name);
  }, []);

  // const buttonBoxColor = () => {
  //   switch (status) {
  //     case 'Paid':
  //       return COLORS.success;
  //     case 'Unpaid':
  //       return COLORS.yellow;
  //     case 'Overdue':
  //       return COLORS.error;
  //     default:
  //       return COLORS.success;
  //   }
  // };

  return (
    <Card cardStyle={styles.container} onCardPress={onPress}>
      <View style={styles.titleBox}>
        <CommonText style={styles.name}>Flat No. {item.flat_number}</CommonText>
        <View style={styles.iconBox}>
          <TouchableOpacity activeOpacity={0.8}>
            <Ionicons
              name="pencil"
              color={COLORS.black}
              size={moderateScale(15)}
              style={{ marginRight: moderateScale(10) }}
            />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.8} onPress={() => onDelete()}>
            <Ionicons
              name="trash"
              color={COLORS.error}
              size={moderateScale(15)}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.buildingRow}>
        <Ionicons
          name="business-outline"
          color={COLORS.primary}
          size={moderateScale(15)}
        />
        <CommonText style={styles.buildingText}>{building}</CommonText>
        {/* <View style={[styles.buttonBox, {backgroundColor: buttonBoxColor()}]}>
          <CommonText style={styles.buttonText}>{status}</CommonText>
        </View> */}
      </View>
      <View style={styles.row}>
        <CommonText style={styles.rowTitle}>Tenant</CommonText>
        <CommonText style={styles.rowSubtitle}>
          {item.tenant.tenant_name}
        </CommonText>
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <CommonText style={styles.rowTitle}>Rent</CommonText>
        <CommonText style={styles.rowSubtitleColored}>
          ${item.rent_amount}
        </CommonText>
      </View>
      <View style={styles.divider} />
      <View style={styles.row}>
        <CommonText style={styles.rowTitle}>Due Date</CommonText>
        <CommonText style={styles.rowSubtitle}>{item.rent_due_date}</CommonText>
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
  titleBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  name: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.extraLargeText,
    letterSpacing: 0,
  },
  iconBox: {
    flexDirection: "row",
  },
  buildingRow: {
    flexDirection: "row",
    marginVertical: moderateScale(10),
    alignItems: "center",
  },
  buildingText: {
    fontSize: Fonts.smallText,
    marginLeft: moderateScale(5),
    marginRight: moderateScale(10),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  divider: {
    width: "100%",
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.grey,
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
  buttonBox: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: moderateScale(25),
  },
  buttonText: {
    fontFamily: Fonts.medium,
    color: COLORS.white,
    fontSize: Fonts.smallText,
    letterSpacing: 0,
  },
});

export default RoomCard;
