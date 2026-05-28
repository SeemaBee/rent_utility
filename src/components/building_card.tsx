import { StyleSheet, TouchableOpacity, View } from "react-native";
import React from "react";
import { Fonts } from "../constants/fonts";
import COLORS from "../constants/colors";
import { moderateScale } from "react-native-size-matters";
import Card from "./card";
import CommonText from "./common_text";
import Ionicons from "react-native-vector-icons/Ionicons";
import { BuildingItem } from "../store/slices/buildingSlice";

type Props = {
  item: BuildingItem;
  onPress: () => void;
  onDelete: () => void;
  onEdit: () => void;
};

const BuildingCard = ({ item, onPress, onDelete, onEdit }: Props) => {
  return (
    <Card cardStyle={styles.container} onCardPress={onPress}>
      <View style={styles.titleBox}>
        <CommonText style={styles.name}>{item.name}</CommonText>
        <View style={styles.iconBox}>
          <TouchableOpacity activeOpacity={0.8} onPress={() => onEdit()}>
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
      <View style={styles.row}>
        <Ionicons
          name="location-outline"
          size={moderateScale(14)}
          color={COLORS.primary}
        />
        <CommonText style={styles.rowTitle}>{item.address}</CommonText>
      </View>
      <View style={styles.row}>
        <Ionicons
          name="bed-outline"
          size={moderateScale(14)}
          color={COLORS.primary}
        />
        <CommonText style={styles.rowTitle}>
          {item.no_of_flats} Flats
        </CommonText>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: moderateScale(12),
    backgroundColor: COLORS.white,
    borderColor: COLORS.secondaryLight,
    borderWidth: moderateScale(1),
    marginBottom: moderateScale(16),
  },
  titleBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  name: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.extraLargeText,
  },
  iconBox: {
    flexDirection: "row",
  },
  buildingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: moderateScale(10),
  },
  buildingText: {
    fontSize: Fonts.smallText,
    marginHorizontal: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  divider: {
    width: "100%",
    height: StyleSheet.hairlineWidth,
    backgroundColor: COLORS.grey,
    marginVertical: moderateScale(5),
  },
  rowTitle: {
    fontSize: Fonts.smallText,
    marginLeft: moderateScale(5),
  },
  buttonBox: {
    width: moderateScale(50),
    height: moderateScale(25),
    backgroundColor: COLORS.success,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: moderateScale(25),
    marginTop: moderateScale(10),
  },
  buttonText: {
    color: COLORS.white,
    fontSize: Fonts.smallText,
  },
});

export default BuildingCard;
