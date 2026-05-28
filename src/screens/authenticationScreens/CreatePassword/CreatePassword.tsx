import { useRef, useState } from "react";
import { Alert, Image, Keyboard, TextInput, View } from "react-native";
import CommonHeader from "../../../components/common_header";
import Container from "../../../components/container";
import { styles } from "./CreatePassword.styles";
import CommonText from "../../../components/common_text";
import { GradientHeader } from "../../../assets/png";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import CustomTextInput from "../../../components/custom_input";
import CommonButton from "../../../components/common_button";
import Loader from "../../../components/loader";
import { passwordRegex } from "../../../constants/regex";
import { resetPasswordApi } from "../../../api/auth/authAPI";
import { CommonActions, RouteProp } from "@react-navigation/native";
import Toast from "react-native-toast-message";

type NavigationProp = NativeStackNavigationProp<
  AllNavParamList,
  "CreatePassword"
>;

type Props = {
  navigation: NavigationProp;
  route: RouteProp<AllNavParamList, "CreatePassword">;
};

const CreatePassword = ({ navigation, route }: Props) => {
  const [showLoader, setShowLoader] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [passErr, setPassErr] = useState("");
  const [confirmPassErr, setConfirmPassErr] = useState("");

  const confirmPasswordRef = useRef<TextInput>(null);

  const email = route.params.email;

  const handleSubmit = async () => {
    Keyboard.dismiss();
    let err = 0;
    if (password == "") {
      err = 1;
      setPassErr("Required");
    } else if (!passwordRegex.test(password)) {
      err = 1;
      setPassErr(
        "Password should contain 1 lowercase, 1 uppercase, 1 number and 1 special character"
      );
    }

    if (confirmPass == "") {
      err = 1;
      setConfirmPassErr("Required");
    } else if (!passwordRegex.test(confirmPass)) {
      err = 1;
      setConfirmPassErr(
        "Password should contain 1 lowercase, 1 uppercase, 1 number and 1 special character"
      );
    }
    if (password != confirmPass) {
      err = 1;
      Alert.alert("Rent & Utility Management", "Passwords didn't match");
    }
    if (err === 0) {
      setShowLoader(true);
      try {
        const data = await resetPasswordApi(email, password);
        if (data) {
          Toast.show({
            text2: data.message,
            type: "success",
            text1: "Success",
          });
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: "Onboarding" }],
            })
          );
        }
      } catch (error: any) {
        Toast.show({ text2: error.message, type: "error", text1: "Error" });
      } finally {
        setShowLoader(false);
      }
    }
  };

  return (
    <Container contentStyle={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader
        onBackPress={() => navigation.popToTop()}
        showBackIcon={true}
      />
      <View style={styles.subContainer}>
        <CommonText style={styles.title}>Create Password</CommonText>
        <CommonText style={styles.subTitle}>
          Set a strong password to secure your account.
        </CommonText>
        <CustomTextInput
          label="New Password"
          value={password}
          iconName="lock-closed-outline"
          placeholder="Enter your password"
          secureTextEntry
          onChangeText={(text) => {
            setPassErr("");
            setPassword(text);
          }}
          error={passErr}
          onSubmit={() => confirmPasswordRef.current?.focus()}
        />
        <CustomTextInput
          ref={confirmPasswordRef}
          label="Confirm Password"
          value={confirmPass}
          iconName="lock-closed-outline"
          placeholder="Confirm your password"
          secureTextEntry
          onChangeText={(text) => {
            setConfirmPassErr("");
            setConfirmPass(text);
          }}
          error={confirmPassErr}
          onSubmit={() => handleSubmit()}
        />
        <CommonButton
          label="Create Password"
          fullWidth={true}
          onPress={() => handleSubmit()}
        />
      </View>
      <Loader show={showLoader} />
    </Container>
  );
};

export default CreatePassword;
