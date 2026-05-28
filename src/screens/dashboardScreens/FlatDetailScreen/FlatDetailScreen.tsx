import { View, Image, ScrollView, Text } from "react-native";
import React from "react";
import { getStyles } from "./FlatDetailScreen.styles";
import { GradientHeader } from "../../../assets/png";
import CommonHeader from "../../../components/common_header";
import CommonText from "../../../components/common_text";
import Ionicons from "react-native-vector-icons/Ionicons";
import COLORS from "../../../constants/colors";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import PaymentStatusChip from "../../../components/payment_status_chip";
import { profilePic } from "../../../App";
import { moderateScale } from "react-native-size-matters";

type NavigationProp = NativeStackNavigationProp<
  AllNavParamList,
  "FlatDetailScreen"
>;
type Props = {
  navigation: NavigationProp;
};

const FlatDetailScreen = ({ navigation }: Props) => {
  const styles = getStyles();
  return (
    <View style={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader
        showBackIcon={true}
        onBackPress={() => {
          navigation.pop();
        }}
      />
      <ScrollView
        style={styles.subContainer}
        showsVerticalScrollIndicator={false}
      >
        <CommonText style={styles.heading}>Maple Heights 1 Detail</CommonText>
        <View style={styles.profileCard}>
          <Image source={{ uri: profilePic }} style={styles.profilePicture} />
          <View>
            <CommonText style={styles.cardTitle}>John Smith</CommonText>
            <View style={styles.row}>
              <Ionicons
                name="business"
                size={moderateScale(16)}
                color={COLORS.primary}
              />
              <CommonText style={styles.cardSubTitle}>Maple Heights</CommonText>
            </View>
          </View>
        </View>
        <View style={styles.detailRow}>
          <CommonText style={styles.tileTitle}>Flat Number</CommonText>
          <CommonText style={styles.tileValue}>101</CommonText>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailRow}>
          <CommonText style={styles.tileTitle}>Floor</CommonText>
          <CommonText style={styles.tileValue}>First</CommonText>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailRow}>
          <CommonText style={styles.tileTitle}>Rent</CommonText>
          <CommonText style={styles.tileValue}>$200</CommonText>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailRow}>
          <CommonText style={styles.tileTitle}>No. of vehicles</CommonText>
          <CommonText style={styles.tileValue}>2</CommonText>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailRow}>
          <CommonText style={styles.tileTitle}>Billing Status</CommonText>
          <PaymentStatusChip status="Paid" style={styles.paymentStatusChip} />
        </View>
        <View style={styles.divider} />
        <View style={styles.detailRow}>
          <CommonText style={styles.tileTitle}>Email</CommonText>
          <CommonText style={styles.tileValue}>Johnwick@yopmail.com</CommonText>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailRow}>
          <CommonText style={styles.tileTitle}>Mobile Number</CommonText>
          <CommonText style={styles.tileValue}>+91 9898989898</CommonText>
        </View>
      </ScrollView>
    </View>
  );
};

export default FlatDetailScreen;
