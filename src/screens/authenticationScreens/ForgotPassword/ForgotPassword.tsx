import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useState } from "react";
import { View, Image, TouchableOpacity, Keyboard } from "react-native";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import Container from "../../../components/container";
import CommonHeader from "../../../components/common_header";
import { GradientHeader } from "../../../assets/png";
import { styles } from "./ForgotPassword.styles";
import CommonText from "../../../components/common_text";
import CustomTextInput from "../../../components/custom_input";
import CommonButton from "../../../components/common_button";
import { LogoGrey } from "../../../assets/svg";
import Loader from "../../../components/loader";
import { emailRegex } from "../../../constants/regex";
import Toast from "react-native-toast-message";
import { forgotPasswordApi } from "../../../api/auth/authAPI";

type NavigationProp = NativeStackNavigationProp<
  AllNavParamList,
  "ForgotPassword"
>;
type Props = {
  navigation: NavigationProp;
};

const ForgotPassword = ({ navigation }: Props) => {
  const [showLoader, setShowLoader] = useState(false);
  const [email, setEmail] = useState("");
  const [emailErr, setEmailErr] = useState("");

  const handleSubmit = async () => {
    Keyboard.dismiss();
    let err = 0;
    if (email === "") {
      err = 1;
      setEmailErr("Required.");
    } else if (!emailRegex.test(email)) {
      err = 1;
      setEmailErr("Please enter valid email.");
    }
    if (err === 0) {
      setShowLoader(true);
      try {
        let data = await forgotPasswordApi(email);
        if (data) {
          Toast.show({
            text2: data.message,
            type: "success",
            text1: "Success",
          });
          navigation.navigate("VerifyOTP", {
            from: "ForgotPassword",
            email: email,
          });
        }
      } catch (error: any) {
        Toast.show({ text2: error.message, type: "error", text1: "Error" });
        console.log("Forgot Password - ", error);
      } finally {
        setShowLoader(false);
      }
    }
  };

  return (
    <Container contentStyle={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader
        showBackIcon={true}
        onBackPress={() => navigation.goBack()}
      />
      <View style={styles.subContainer}>
        <CommonText style={styles.title}>Forgot Password</CommonText>
        <CommonText style={styles.subTitle}>
          If you need help resetting your password. We can help you by sending
          you a link to reset it.
        </CommonText>
        <CustomTextInput
          label="E-mail"
          value={email}
          iconName="mail-outline"
          placeholder="Enter your e-mail"
          onChangeText={(text) => {
            setEmailErr("");
            setEmail(text);
          }}
          keyboardType="email-address"
          error={emailErr}
          onSubmit={() => handleSubmit()}
        />
        <CommonButton
          label="Send"
          fullWidth={true}
          onPress={() => handleSubmit()}
        />
        {/* <View style={styles.footer}>
          <CommonText style={styles.footerText}>
            Received reset code on email?
          </CommonText>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('VerifyOTP', {email: 'test@test.com'})
            }>
            <CommonText style={styles.link}>Click here</CommonText>
          </TouchableOpacity>
        </View> */}
      </View>
      <View style={styles.footerLogoBox}>
        <LogoGrey />
      </View>
      <Loader show={showLoader} />
    </Container>
  );
};

export default ForgotPassword;
