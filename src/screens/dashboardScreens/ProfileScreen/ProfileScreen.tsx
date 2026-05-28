import { View, Image, TextInput } from "react-native";
import React, { useRef, useState } from "react";
import { getStyles } from "./ProfileScreen.styles";
import { GradientHeader } from "../../../assets/png";
import CommonHeader from "../../../components/common_header";
import CommonText from "../../../components/common_text";
import CustomTextInput from "../../../components/custom_input";
import { moderateScale } from "react-native-size-matters";
import CommonButton from "../../../components/common_button";
import Ionicons from "react-native-vector-icons/Ionicons";
import COLORS from "../../../constants/colors";
import LinearGradient from "react-native-linear-gradient";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import Container from "../../../components/container";
import { profilePic } from "../../../App";
import { Formik } from "formik";
import * as Yup from "yup";
import Loader from "../../../components/loader";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../store";
import { saveUser, setUser, UserItem } from "../../../store/slices/authSlice";
import { updateProfileApi } from "../../../api/settings/settingsAPI";

type NavigationProp = NativeStackNavigationProp<
  AllNavParamList,
  "ProfileScreen"
>;

type ProfileScreenProps = {
  navigation: NavigationProp;
  //   route: RouteProp<AllNavParamList, 'ProfileScreen'>;
};

interface EditProfileFormValues {
  fullName: string;
  address: string;
  email: string;
  phoneNumber: string;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const user = useSelector((state: RootState) => state.auth.user);

  console.log("Auth User :: ", user);

  const addressRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const phoneRef = useRef<TextInput>(null);

  const styles = getStyles();

  const EditProfileValidationSchema = Yup.object().shape({
    fullName: Yup.string()
      .trim()
      .min(3, "Full name must be at least 3 characters")
      .max(50, "Full name must be less than 50 characters")
      .matches(/^[a-zA-Z\s]+$/, "Full name can only contain letters and spaces")
      .required("Full name is required"),

    address: Yup.string()
      .trim()
      .min(5, "Address must be at least 5 characters")
      .max(100, "Address must be less than 100 characters")
      .required("Address is required"),

    phoneNumber: Yup.string()
      .trim()
      .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits")
      .required("Phone number is required"),

    email: Yup.string()
      .trim()
      .email("Invalid email format")
      .required("Email is required"),
  });

  const _handleSubmit = async (values: EditProfileFormValues) => {
    setIsLoading(true);

    try {
      const data = await updateProfileApi(
        values.fullName,
        values.email,
        values.phoneNumber,
        values.address
      );

      console.log("Updated user :: ", data);

      const updatedUser: UserItem = {
        ...user,
        name: values.fullName,
        email: values.email,
        phone: values.phoneNumber,
        address: values.address,
      };
      // dispatch(saveUser(updatedUser));
      Toast.show({
        text2: "Your profile is been updated successfully",
        type: "success",
        text1: "Success",
      });
      navigation.pop();
    } catch (e: any) {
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
        showBackIcon={true}
        onBackPress={() => {
          navigation.pop();
        }}
      />
      <Container contentStyle={styles.subContainer}>
        <CommonText style={styles.heading}>My Profile</CommonText>
        <LinearGradient
          colors={[COLORS.white, COLORS.primary25]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.card}
        >
          <Image source={{ uri: profilePic }} style={styles.profilePicture} />
          <View>
            <CommonText style={styles.cardTitle}>John Smith</CommonText>
            <View style={styles.row}>
              <Ionicons name="business" size={16} color={COLORS.primary} />
              <CommonText style={styles.cardSubTitle}>Maple Heights</CommonText>
            </View>
          </View>
        </LinearGradient>

        <Formik
          initialValues={{
            fullName: user.name,
            address: user.address,
            email: user.email,
            phoneNumber: user.phone,
          }}
          validationSchema={EditProfileValidationSchema}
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
            <>
              <CustomTextInput
                label="Full Name"
                placeholder="Enter your full name"
                value={values.fullName}
                iconName="person-outline"
                onBlur={handleBlur("fullName")}
                onChangeText={handleChange("fullName")}
                onSubmit={() => addressRef.current?.focus()}
                error={
                  touched.fullName && errors.fullName
                    ? errors.fullName
                    : undefined
                }
              />
              <CustomTextInput
                ref={addressRef}
                label="Address"
                placeholder="Enter your address"
                value={values.address}
                iconName="business-outline"
                onBlur={handleBlur("address")}
                onChangeText={handleChange("address")}
                onSubmit={() => emailRef.current?.focus()}
                error={
                  touched.address && errors.address ? errors.address : undefined
                }
              />
              <CustomTextInput
                ref={emailRef}
                label="Email"
                placeholder="Enter your email"
                value={values.email}
                iconName="mail-outline"
                onBlur={handleBlur("email")}
                onChangeText={handleChange("email")}
                onSubmit={() => phoneRef.current?.focus()}
                error={touched.email && errors.email ? errors.email : undefined}
              />
              <CustomTextInput
                ref={phoneRef}
                label="Phone"
                placeholder="Enter your phone number"
                value={values.phoneNumber}
                iconName="call-outline"
                onBlur={handleBlur("phoneNumber")}
                onChangeText={handleChange("phoneNumber")}
                onSubmit={handleSubmit}
                error={
                  touched.phoneNumber && errors.phoneNumber
                    ? errors.phoneNumber
                    : undefined
                }
              />
              <CommonButton
                disabled={!dirty || !isValid}
                label="Update Profile"
                onPress={() => {
                  handleSubmit();
                }}
                fullWidth={true}
              />
            </>
          )}
        </Formik>
      </Container>
      <Loader show={isLoading} />
    </View>
  );
};

export default ProfileScreen;
