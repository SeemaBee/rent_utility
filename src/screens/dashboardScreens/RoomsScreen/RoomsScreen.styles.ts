import { StyleSheet } from "react-native";
import COLORS from "../../../constants/colors";
import { moderateScale } from "react-native-size-matters";
import { Fonts } from "../../../constants/fonts";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

export const getStyles = () => {
  const bottomTabHeight = useBottomTabBarHeight();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
      paddingBottom: bottomTabHeight,
    },
    gradientHeader: {
      width: "100%",
      height: moderateScale(200),
      position: "absolute",
      resizeMode: "stretch",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 0,
    },
    subContainer: {
      flex: 1,
      paddingTop: moderateScale(15),
      paddingHorizontal: moderateScale(25),
    },
    title: {
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.headingSmall,
    },
    buttonBox: {
      width: "100%",
      alignItems: "flex-end",
      marginBottom: moderateScale(20),
      zIndex: 999,
    },
    emptyContainer: {
      width: "100%",
      height: moderateScale(400),
      alignItems: "center",
      justifyContent: "center",
    },
    emptyText: {
      textAlign: "center",
      fontSize: Fonts.largeText,
    },
  });
};
