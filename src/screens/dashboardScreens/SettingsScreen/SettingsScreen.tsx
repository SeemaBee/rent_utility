import { View, Image, ScrollView, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import { getStyles } from "./SettingsScreen.styles";
import { GradientHeader } from "../../../assets/png";
import CommonHeader from "../../../components/common_header";
import CommonText from "../../../components/common_text";
import { moderateScale } from "react-native-size-matters";
import Ionicons from "react-native-vector-icons/Ionicons";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import COLORS from "../../../constants/colors";
import { logoutApi } from "../../../api/auth/authAPI";
import { logout } from "../../../store/slices/authSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import Toast from "react-native-toast-message";
import { CommonActions } from "@react-navigation/native";
import Loader from "../../../components/loader";

type NavigationProp = NativeStackNavigationProp<
  AllNavParamList,
  "SettingsScreen"
>;

type SettingsScreenProps = {
  navigation: NavigationProp;
};

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const styles = getStyles();
  const [showLoader, setShowLoader] = useState(false);

  const dispatch = useDispatch();

  const onLogout = () => {
    Alert.alert(
      "Rent & Utility Management",
      "Are you sure you want to logout?",
      [
        {
          text: "No",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        { text: "Yes", onPress: () => handleLogout() },
      ]
    );
  };

  const handleLogout = async () => {
    setShowLoader(true);
    try {
      await logoutApi();
      dispatch(logout());
      await AsyncStorage.removeItem("loggedIn");
      Toast.show({ text2: "Logged out", type: "success", text1: "Success" });
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "Onboarding" }],
        })
      );
    } catch (error: any) {
      Toast.show({ text2: error.message, type: "error", text1: "Error" });
    } finally {
      setShowLoader(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.subContainer}
        showsVerticalScrollIndicator={false}
      >
        <CommonText style={styles.heading}>Settings</CommonText>
        <SettingTile
          onPress={() => {
            navigation.navigate("ProfileScreen");
          }}
          title="My Profile"
          icon="person-outline"
        />
        <View style={styles.divider} />
        <SettingTile
          onPress={() => {
            navigation.navigate("ChangePasswordScreen");
          }}
          title="Change Password"
          icon="refresh-outline"
        />
        <View style={styles.divider} />
        <SettingTile
          onPress={() => {}}
          title="Terms & Conditions"
          icon="document-outline"
        />
        <View style={styles.divider} />
        <SettingTile
          onPress={() => {}}
          title="Privacy Policy"
          icon="lock-closed"
        />
        <View style={styles.divider} />
        <SettingTile onPress={() => {}} title="Delete Account" icon="trash" />
        <View style={styles.divider} />
        <SettingTile
          onPress={() => onLogout()}
          title="Log Out"
          icon="exit-outline"
        />
      </ScrollView>
      <Loader show={showLoader} />
    </View>
  );
};

interface SettingTileProps {
  onPress: () => void;
  title: string;
  icon: string;
}

const SettingTile: React.FC<SettingTileProps> = ({ onPress, title, icon }) => {
  const styles = getStyles();
  return (
    <TouchableOpacity
      style={styles.detailRow}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <CommonText>{title}</CommonText>
      <Ionicons name={icon} size={moderateScale(15)} color={COLORS.black} />
    </TouchableOpacity>
  );
};

export default SettingsScreen;
