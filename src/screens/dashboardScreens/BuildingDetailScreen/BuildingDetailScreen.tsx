import { View, Image, FlatList } from "react-native";
import React from "react";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { GradientHeader } from "../../../assets/png";
import CommonHeader from "../../../components/common_header";
import CommonText from "../../../components/common_text";
import Ionicons from "react-native-vector-icons/Ionicons";
import COLORS from "../../../constants/colors";
import { profilePic } from "../../../App";
import { getStyles } from "./BuildingDetailScreen.styles";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

type NavigationProp = NativeStackNavigationProp<
  AllNavParamList,
  "BuildingDetailScreen"
>;
type Props = {
  navigation: NavigationProp;
};

const BuildingDetailScreen = ({ navigation }: Props) => {
  const building = useSelector((state: RootState) => state.building.building);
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
      <View style={styles.subContainer}>
        <CommonText style={styles.heading}>{building.name} Detail</CommonText>
        <FlatList
          data={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
          style={styles.flx}
          contentContainerStyle={styles.flatList}
          keyExtractor={(item) => `${item}`}
          renderItem={({ item }) => {
            return (
              <View style={styles.card}>
                <Image
                  source={{ uri: profilePic }}
                  style={styles.profilePicture}
                />
                <View style={styles.subCard}>
                  <CommonText style={styles.cardTitle}>John Smith</CommonText>
                  <CommonText style={styles.cardSubTitle}>
                    Maple Heights
                  </CommonText>
                </View>
                <View style={styles.verticalDivider} />
                <View style={styles.subCard}>
                  <CommonText style={styles.cardTitle}>10{item}</CommonText>
                  <CommonText style={styles.cardSubTitle}>
                    Flat Number
                  </CommonText>
                </View>
                <Ionicons
                  name="chevron-forward-circle"
                  size={26}
                  color={COLORS.backgroundLight}
                />
              </View>
            );
          }}
        />
      </View>
    </View>
  );
};

export default BuildingDetailScreen;
