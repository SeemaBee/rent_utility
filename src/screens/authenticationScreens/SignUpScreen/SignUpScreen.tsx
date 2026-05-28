import {
  View,
  TextInput,
  Keyboard,
  Image,
  TouchableOpacity,
} from "react-native";
import React, { useRef, useState } from "react";
import Container from "../../../components/container";
import CommonText from "../../../components/common_text";
import CustomTextInput from "../../../components/custom_input";
import CommonButton from "../../../components/common_button";
import { styles } from "./SignUpScreen.styles";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import { GradientHeader } from "../../../assets/png";
import { LogoWithText } from "../../../assets/svg";
import Checkbox from "../../../components/checkbox";
import * as Yup from "yup";
import { emailRegex, nameRegex, passwordRegex } from "../../../constants/regex";
import { useDispatch } from "react-redux";
import { Formik } from "formik";
import { signUpApi } from "../../../api/auth/authAPI";
import { setUser } from "../../../store/slices/authSlice";
import Toast from "react-native-toast-message";
import Loader from "../../../components/loader";

type NavigationProp = NativeStackNavigationProp<
  AllNavParamList,
  "SignUpScreen"
>;
type Props = {
  navigation: NavigationProp;
};

const SignUpScreen = ({ navigation }: Props) => {
  const [isChecked, setIsChecked] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  const dispatch = useDispatch();

  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .matches(nameRegex, "Enter valid Name")
      .required("Required"),
    email: Yup.string()
      .matches(emailRegex, "Enter valid email")
      .required("Required"),
    password: Yup.string()
      .min(8, "Minimum 8 characters")
      .matches(
        passwordRegex,
        "Must include uppercase, lowercase, number, special character"
      )
      .required("Required"),
  });

  const handleFormSubmit = async (values: any, actions: any) => {
    if (!isChecked) {
      return;
    }
    Keyboard.dismiss();
    setShowLoader(true);
    try {
      const { datat, message } = await signUpApi(
        values.name,
        values.email,
        values.password
      );
      if (datat) {
        actions.resetForm();
        console.log("datat :: ", datat);
        dispatch(setUser(datat));
        Toast.show({ type: "success", text1: "Success", text2: message });
        navigation.navigate("VerifyOTP", {
          from: "SignUp",
          email: values.email,
        });
      }
    } catch (error: any) {
      Toast.show({ type: "error", text1: "Error", text2: error.message });
    } finally {
      setShowLoader(false);
    }
  };

  return (
    <Container contentStyle={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <LogoWithText style={styles.logo} />
      <CommonText style={styles.title}>WELCOME!</CommonText>
      <CommonText style={styles.subTitle}>Sign Up to Continue</CommonText>
      <Formik
        initialValues={{
          name: "",
          email: "",
          password: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, actions) => handleFormSubmit(values, actions)}
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
        }) => (
          <View style={styles.formContainer}>
            <CustomTextInput
              label="Full Name"
              placeholder="Enter your full name"
              value={values.name}
              iconName="mail-outline"
              onChangeText={handleChange("name")}
              error={touched.name && errors.name ? errors.name : undefined}
              onSubmit={() => emailRef.current?.focus()}
              returnKeyType="next"
              autoCapitalize="words"
            />
            <CustomTextInput
              ref={emailRef}
              label="E-mail"
              placeholder="Enter your e-mail"
              value={values.email}
              iconName="mail-outline"
              onChangeText={handleChange("email")}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next"
              error={touched.email && errors.email ? errors.email : undefined}
              onSubmit={() => passwordRef.current?.focus()}
            />
            <CustomTextInput
              ref={passwordRef}
              label="Password"
              placeholder="Enter your password"
              value={values.password}
              iconName="lock-closed-outline"
              secureTextEntry={true}
              onChangeText={handleChange("password")}
              onSubmit={() => handleSubmit()}
            />
            <View style={styles.checkboxContainer}>
              <Checkbox
                checked={isChecked}
                onToggle={() => setIsChecked(!isChecked)}
              />
              <CommonText style={styles.checkBoxText}>
                By selecting, I agree to Rent & Utility Policy.
              </CommonText>
            </View>
            <CommonButton
              disabled={!isChecked}
              fullWidth={true}
              label="Sign Up"
              onPress={() => handleSubmit()}
            />
          </View>
        )}
      </Formik>
      <View style={styles.footer}>
        <CommonText style={styles.footerText}>
          Don't have an account?
        </CommonText>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
        >
          <CommonText style={styles.link}>Sign In</CommonText>
        </TouchableOpacity>
      </View>
      <Loader show={showLoader} />
    </Container>
  );
};

export default SignUpScreen;
