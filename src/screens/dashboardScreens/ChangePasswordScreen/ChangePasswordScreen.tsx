import { useRef, useState } from "react";
import { Alert, Image, TextInput, View } from "react-native";
import CommonHeader from "../../../components/common_header";
import Container from "../../../components/container";
import CommonText from "../../../components/common_text";
import { GradientHeader } from "../../../assets/png";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import CustomTextInput from "../../../components/custom_input";
import CommonButton from "../../../components/common_button";
import { Formik } from "formik";
import * as Yup from "yup";
import { getStyles } from "./ChangePasswordScreen.style";
import Loader from "../../../components/loader";
import { changePasswordApi } from "../../../api/settings/settingsAPI";
import Toast from "react-native-toast-message";

type NavigationProp = NativeStackNavigationProp<
  AllNavParamList,
  "ChangePasswordScreen"
>;

type Props = {
  navigation: NavigationProp;
};

interface ChangePasswordFormValues {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

const ChangePasswordScreen = ({ navigation }: Props) => {
  const styles = getStyles();
  const newPasswordRef = useRef<TextInput>(null);
  const confirmNewPasswordRef = useRef<TextInput>(null);
  const [isLoading, setIsLoading] = useState(false);

  const ChangePasswordValidationSchema = Yup.object().shape({
    currentPassword: Yup.string().required("Please enter current password."),
    newPassword: Yup.string()
      .min(6, "Password is too Short!")
      .max(50, "Password is too Long!")
      .nope([Yup.ref("currentPassword")], "New password can not be same.")
      .required("Please enter new password."),
    confirmNewPassword: Yup.string()
      .oneOf([Yup.ref("newPassword")], "Passwords must match.")
      .required("Confirm Password is required."),
  });

  const _handleSubmit = async (values: ChangePasswordFormValues) => {
    setIsLoading(true);

    try {
      const data = await changePasswordApi(
        values.currentPassword,
        values.newPassword,
        values.confirmNewPassword
      );

      Toast.show({
        text2: "Your password is been updated successfully",
        type: "success",
        text1: "Success",
      });
      navigation.pop();
    } catch (e : any) {
      Toast.show({
        text2: e.message,
        type: "error",
        text1: "Something went wrong!!",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader
        onBackPress={() => navigation.goBack()}
        showBackIcon={true}
      />

      <Formik
        initialValues={{
          currentPassword: "",
          newPassword: "",
          confirmNewPassword: "",
        }}
        validationSchema={ChangePasswordValidationSchema}
        onSubmit={_handleSubmit}
        validateOnBlur={true}
        validateOnChange={true}
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          dirty,
          isValid,
          touched,
        }) => (
          <Container contentStyle={styles.subContainer}>
            <CommonText style={styles.title}>Change Password</CommonText>
            <CommonText style={styles.subTitle}>
              Set a strong password to secure your account.
            </CommonText>
            <CustomTextInput
              label="Current Password"
              value={values.currentPassword}
              onBlur={handleBlur("currentPassword")}
              onChangeText={handleChange("currentPassword")}
              iconName="lock-closed-outline"
              placeholder="Enter current password"
              secureTextEntry
              onSubmit={() => newPasswordRef.current?.focus()}
              error={
                touched.currentPassword && errors.currentPassword
                  ? errors.currentPassword
                  : undefined
              }
            />
            <CustomTextInput
              ref={newPasswordRef}
              label="New Password"
              value={values.newPassword}
              onBlur={handleBlur("newPassword")}
              onChangeText={handleChange("newPassword")}
              iconName="lock-closed-outline"
              placeholder="Enter new password"
              secureTextEntry
              onSubmit={() => confirmNewPasswordRef.current?.focus()}
              error={
                touched.newPassword && errors.newPassword
                  ? errors.newPassword
                  : undefined
              }
            />
            <CustomTextInput
              ref={confirmNewPasswordRef}
              label="New Confirm Password"
              value={values.confirmNewPassword}
              onBlur={handleBlur("confirmNewPassword")}
              onChangeText={handleChange("confirmNewPassword")}
              iconName="lock-closed-outline"
              placeholder="Confirm new password"
              secureTextEntry
              onSubmit={handleSubmit}
              error={
                touched.confirmNewPassword && errors.confirmNewPassword
                  ? errors.confirmNewPassword
                  : undefined
              }
            />
            <CommonButton
              disabled={!dirty || !isValid}
              label="Change Password"
              fullWidth={true}
              onPress={() => {
                handleSubmit();
                // navigation.pop();
              }}
            />
          </Container>
        )}
      </Formik>
      <Loader show={isLoading} />
    </View>
  );
};

export default ChangePasswordScreen;
