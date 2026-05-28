import React, { useRef, useState } from "react";
import {
  Image,
  Keyboard,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Container from "../../../components/container";
import { styles } from "./LoginScreen.styles";
import { LogoWithText } from "../../../assets/svg";
import CommonText from "../../../components/common_text";
import CustomTextInput from "../../../components/custom_input";
import CommonButton from "../../../components/common_button";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import { GradientHeader } from "../../../assets/png";
import { moderateScale } from "react-native-size-matters";
import { emailRegex } from "../../../constants/regex";
import { loginApi, resendOtp } from "../../../api/auth/authAPI";
import { useDispatch } from "react-redux";
import { setToken, setUser } from "../../../store/slices/authSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import { CommonActions } from "@react-navigation/native";
import Loader from "../../../components/loader";

type NavigationProp = NativeStackNavigationProp<AllNavParamList, "LoginScreen">;
type Props = {
  navigation: NavigationProp;
};

const LoginScreen = ({ navigation }: Props) => {
  const [email, setEmail] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [password, setPassword] = useState("");
  const [passErr, setPassErr] = useState("");
  const [showLoader, setShowLoader] = useState(false);

  const dispatch = useDispatch();

  const passwordRef = useRef<TextInput>(null);

  const handleLogin = async () => {
    Keyboard.dismiss();
    // navigation.navigate("Dashboard");
    let err = 0;
    if (email == "") {
      err = 1;
      setEmailErr("Required");
    } else if (!emailRegex.test(email)) {
      err = 1;
      setEmailErr("Enter valid Email");
    }
    if (password == "") {
      err = 1;
      setPassErr("Required");
    }

    if (err === 0) {
      setShowLoader(true);
      try {
        const data = await loginApi(email, password);
        dispatch(setUser(data.user));
        dispatch(setToken(data.token));
        await AsyncStorage.setItem("userData", JSON.stringify(data.user));
        await AsyncStorage.setItem("authToken", data.token);
        if (data.user.email_verified_at != null) {
          AsyncStorage.setItem("loggedIn", JSON.stringify(true));
          Toast.show({ text2: "Logged In", type: "success", text1: "Success" });
          clearFields();
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: "Dashboard" }],
            })
          );
        } else {
          try {
            const resp = await resendOtp(data.user.email);
            clearFields();
            Toast.show({
              text2: resp.message,
              type: "success",
              text1: "Success",
            });
            navigation.navigate("VerifyOTP", {
              from: "login",
              email: email,
            });
          } catch (error: any) {
            Toast.show({ text2: error.message, type: "error", text1: "Error" });
          }
        }
      } catch (err: any) {
        Toast.show({ text2: err.message, type: "error", text1: "Error" });
      } finally {
        setShowLoader(false);
      }
    }
  };

  const clearFields = () => {
    setEmail("");
    setPassword("");
    setEmailErr("");
    setPassErr("");
  };

  return (
    <Container contentStyle={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <LogoWithText style={styles.logo} />
      <CommonText style={styles.title}>WELCOME!</CommonText>
      <CommonText style={styles.subTitle}>Sign In to Continue</CommonText>
      <View style={styles.formContainer}>
        <CustomTextInput
          label="E-mail"
          placeholder="Enter your e-mail"
          value={email}
          iconName="mail-outline"
          onChangeText={(text) => {
            setEmailErr("");
            setEmail(text);
          }}
          keyboardType="email-address"
          returnKeyType="next"
          onSubmit={() => passwordRef.current?.focus()}
          error={emailErr}
        />
        <CustomTextInput
          ref={passwordRef}
          label="Password"
          placeholder="Enter your password"
          value={password}
          iconName="lock-closed-outline"
          secureTextEntry={true}
          onChangeText={(text) => {
            setPassErr("");
            setPassword(text);
          }}
          error={passErr}
          returnKeyType="done"
          onSubmit={() => handleLogin()}
        />
        <TouchableOpacity
          onPress={() => {
            clearFields();
            navigation.navigate("ForgotPassword");
          }}
          activeOpacity={0.8}
        >
          <CommonText style={styles.forgotPassword}>
            Forgot Password?
          </CommonText>
        </TouchableOpacity>
        <CommonButton
          fullWidth={true}
          label="Sign In"
          onPress={() => handleLogin()}
        />
      </View>
      <View style={styles.footer}>
        <CommonText style={styles.footerText}>
          Don't have an account?
        </CommonText>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            clearFields();
            navigation.navigate("SignUpScreen");
          }}
        >
          <CommonText style={styles.link}>Sign Up</CommonText>
        </TouchableOpacity>
      </View>
      <Loader show={showLoader} />
    </Container>
  );
};

export default LoginScreen;
