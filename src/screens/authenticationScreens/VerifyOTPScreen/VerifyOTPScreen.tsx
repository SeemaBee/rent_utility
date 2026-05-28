import { Image, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import Container from "../../../components/container";
import { GradientHeader } from "../../../assets/png";
import CommonHeader from "../../../components/common_header";
import CommonText from "../../../components/common_text";
import CommonButton from "../../../components/common_button";
import styles from "./VerifyOTPScreen.style";
import { RouteProp } from "@react-navigation/native";
import { OtpInput } from "react-native-otp-entry";
import COLORS from "../../../constants/colors";
import { useDispatch } from "react-redux";
import { resendOtp, verifyOtp } from "../../../api/auth/authAPI";
import { setToken, setUser } from "../../../store/slices/authSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import Loader from "../../../components/loader";

type NavigationProp = NativeStackNavigationProp<AllNavParamList, "VerifyOTP">;
type Props = {
  navigation: NavigationProp;
  route: RouteProp<AllNavParamList, "VerifyOTP">;
};

const RESEND_DURATION = 30;

const VerifyOTPScreen = ({ navigation, route }: Props) => {
  const [secondsLeft, setSecondsLeft] = useState(RESEND_DURATION);
  const [showLoader, setShowLoader] = useState(false);
  const [otp, setOtp] = useState("");

  const dispatch = useDispatch();

  const email = route.params.email;

  useEffect(() => {
    if (secondsLeft === 0) {
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleResend = () => {
    resend();
    setSecondsLeft(RESEND_DURATION);
  };

  const resend = async () => {
    try {
      const data = await resendOtp(email);
      Toast.show({ type: "success", text1: "Success", text2: data.message });
    } catch (error: any) {
      Toast.show({ type: "error", text1: "Error", text2: error.message });
    }
  };

  const handleSubmit = async () => {
    const from = route.params.from;
    setShowLoader(true);
    try {
      const data = await verifyOtp(email, otp);
      Toast.show({ type: "success", text1: "Success", text2: data.message });
      if (from == "SignUp" || from === "login") {
        dispatch(setUser(data.data));
        dispatch(setToken(data.token));
        AsyncStorage.setItem("userData", JSON.stringify(data.data));
        AsyncStorage.setItem("authToken", data.token);
        AsyncStorage.setItem("loggedIn", JSON.stringify(true));
        navigation.navigate("Dashboard");
      } else {
        navigation.navigate("CreatePassword", { email: email });
      }
    } catch (error: any) {
      Toast.show({ text2: error.message, type: "error", text1: "Error" });
    } finally {
      setShowLoader(false);
    }
  };

  return (
    <Container contentStyle={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader
        onBackPress={() => navigation.goBack()}
        showBackIcon={true}
      />
      <View style={styles.subContainer}>
        <CommonText style={styles.title}>Verify OTP</CommonText>
        <CommonText style={styles.subTitle}>
          Enter the 6-digit code sent to your email
        </CommonText>
        <OtpInput
          numberOfDigits={6}
          focusColor={COLORS.primary}
          autoFocus={false}
          hideStick={true}
          placeholder="******"
          blurOnFilled={true}
          disabled={false}
          type="numeric"
          secureTextEntry={false}
          focusStickBlinkingDuration={500}
          onFocus={() => console.log("Focused")}
          onBlur={() => console.log("Blurred")}
          onTextChange={(text) => setOtp(text)}
          onFilled={(text) => console.log(`OTP is ${text}`)}
          textInputProps={{
            accessibilityLabel: "One-Time Password",
          }}
          textProps={{
            accessibilityRole: "text",
            accessibilityLabel: "OTP digit",
            allowFontScaling: false,
          }}
          theme={{
            containerStyle: styles.otpInputContainer,
            pinCodeContainerStyle: styles.otpInputField,
            // pinCodeTextStyle: styles.pinCodeText,
            // focusStickStyle: styles.focusStick,
            focusedPinCodeContainerStyle: styles.activeOtpInputField,
            // placeholderTextStyle: styles.placeholderText,
            // filledPinCodeContainerStyle: styles.filledPinCodeContainer,
            // disabledPinCodeContainerStyle: styles.disabledPinCodeContainer,
          }}
        />
        <CommonText style={styles.emailText}>
          A code has been sent to your email {email}
        </CommonText>
        {secondsLeft === 0 ? (
          <TouchableOpacity activeOpacity={0.8} onPress={() => handleResend()}>
            <CommonText style={styles.link}>Resend Code</CommonText>
          </TouchableOpacity>
        ) : (
          <CommonText style={styles.resendCode}>
            Resend Code in {secondsLeft} sec
          </CommonText>
        )}
        <CommonButton
          label="Submit"
          fullWidth={true}
          onPress={() => handleSubmit()}
        />
      </View>
      <Loader show={showLoader} />
    </Container>
  );
};
export default VerifyOTPScreen;
