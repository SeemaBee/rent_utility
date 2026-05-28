import { Image, View } from "react-native";
import React, { useEffect } from "react";
import { styles } from "./SplashScreen.styles";
import { LogoLarge2, LogoSmall } from "../../assets/svg";
import CommonText from "../../components/common_text";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AllNavParamList } from "../../navigation/AllNavParamList";
import { GradientHeader } from "../../assets/png";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setUser } from "../../store/slices/authSlice";
import { useDispatch } from "react-redux";

// const {width} = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<
  AllNavParamList,
  "SplashScreen"
>;
type Props = {
  navigation: NavigationProp;
};

export default function SplashScreen({ navigation }: Props) {
  const dispatch = useDispatch();
  useEffect(() => {
    getData();
  }, [navigation]);

  const getData = async () => {
    const data = await AsyncStorage.getItem("loggedIn");
    const loggedIn = data ? JSON.parse(data) : null;
    console.log("loggedIn - ", loggedIn);

    if (loggedIn) {
      const userData = await AsyncStorage.getItem("userData");
      console.log("user data - ", userData);
      if (userData) {
        const user = JSON.parse(userData);
        console.log("loggedIn user - ", user);
        dispatch(setUser(user));
      }
      setTimeout(() => {
        navigation.replace("Dashboard");
      }, 3000);
    } else {
      setTimeout(() => {
        navigation.replace("Onboarding");
      }, 3000);
    }
  };

  return (
    <View style={styles.container}>
      {/* <View style={styles.container2}>
        <LinearGradient
          colors={['#FFDAB9', '#E6EEFF']} // peach to light blue gradient
          style={styles.gradient}>
          <Svg
            height="100%"
            width="100%"
            viewBox={`0 0 ${width} 150`}
            style={styles.curve}
          />
        </LinearGradient>
      </View> */}
      <Image source={GradientHeader} style={styles.headerGradient} />
      <View style={styles.subContainer}>
        <LogoSmall />
        <View style={styles.titleBox}>
          <CommonText style={styles.title}>Rent & Utility</CommonText>
          <CommonText style={styles.subTitle}>Management</CommonText>
        </View>
      </View>
      <LogoLarge2 width={"100%"} />
    </View>
  );
}
